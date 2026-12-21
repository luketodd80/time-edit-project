"""SQLite store under DATA_DIR. Notes for month-end also live in the registry JSON."""
import json
import sqlite3
import threading
from pathlib import Path

from app.clock import now


def _iso(dt=None):
    return (dt or now()).isoformat(timespec="seconds")


class DB:
    def __init__(self, path):
        self.path = Path(path)
        self.path.parent.mkdir(parents=True, exist_ok=True)
        self._lock = threading.Lock()
        self.conn = sqlite3.connect(self.path, check_same_thread=False, isolation_level=None)
        self.conn.row_factory = sqlite3.Row
        self.conn.execute("PRAGMA journal_mode=WAL")
        self.conn.execute("PRAGMA busy_timeout=5000")
        self._init()

    def _init(self):
        self.conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS automation_overrides (
              id TEXT PRIMARY KEY,
              status TEXT NOT NULL,
              next_run TEXT,
              updated_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS command_log (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              at TEXT NOT NULL,
              automation_id TEXT,
              name TEXT,
              action TEXT,
              result TEXT
            );
            CREATE TABLE IF NOT EXISTS runs (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              automation_id TEXT NOT NULL,
              bot TEXT,
              ts TEXT NOT NULL,
              day TEXT NOT NULL,
              status TEXT NOT NULL,
              summary TEXT,
              slot TEXT,
              source TEXT,
              created_at TEXT NOT NULL
            );
            CREATE INDEX IF NOT EXISTS runs_day ON runs(day);
            CREATE INDEX IF NOT EXISTS runs_auto ON runs(automation_id, ts);
            CREATE TABLE IF NOT EXISTS run_requests (
              id TEXT PRIMARY KEY,
              task_key TEXT NOT NULL,
              task_name TEXT,
              row_num INTEGER,
              bot TEXT,
              qbo INTEGER NOT NULL DEFAULT 0,
              log_month TEXT,
              run_note TEXT,
              standing_note TEXT,
              files_json TEXT,
              status TEXT NOT NULL,
              result TEXT,
              done_date TEXT,
              done_text TEXT,
              completion_notes TEXT,
              day TEXT NOT NULL,
              created_at TEXT NOT NULL,
              updated_at TEXT NOT NULL,
              approved_at TEXT,
              completed_at TEXT,
              approved_in TEXT,
              stage TEXT,
              stage_waiting_on TEXT,
              stage_detail TEXT,
              stage_link TEXT,
              stage_since TEXT
            );
            CREATE TABLE IF NOT EXISTS run_log (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              at TEXT NOT NULL,
              request_id TEXT,
              name TEXT,
              step TEXT,
              detail TEXT
            );
            CREATE TABLE IF NOT EXISTS run_request_stage_history (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              request_id TEXT NOT NULL,
              stage TEXT NOT NULL,
              waiting_on TEXT,
              detail TEXT,
              link TEXT,
              at TEXT NOT NULL
            );
            CREATE INDEX IF NOT EXISTS run_request_stage_history_req
              ON run_request_stage_history(request_id, id);
            CREATE TABLE IF NOT EXISTS bot_office_status (
              bot_id TEXT PRIMARY KEY,
              status TEXT NOT NULL,
              task TEXT NOT NULL,
              detail TEXT,
              link TEXT,
              updated_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS bot_office_activity (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              bot_id TEXT NOT NULL,
              status TEXT NOT NULL,
              task TEXT NOT NULL,
              detail TEXT,
              link TEXT,
              at TEXT NOT NULL
            );
            CREATE INDEX IF NOT EXISTS bot_office_activity_bot
              ON bot_office_activity(bot_id, id);
            """
        )
        cols = {row[1] for row in self.conn.execute("PRAGMA table_info(run_requests)")}
        for name, ddl in (
            ("approved_in", "ALTER TABLE run_requests ADD COLUMN approved_in TEXT"),
            ("stage", "ALTER TABLE run_requests ADD COLUMN stage TEXT"),
            ("stage_waiting_on", "ALTER TABLE run_requests ADD COLUMN stage_waiting_on TEXT"),
            ("stage_detail", "ALTER TABLE run_requests ADD COLUMN stage_detail TEXT"),
            ("stage_link", "ALTER TABLE run_requests ADD COLUMN stage_link TEXT"),
            ("stage_since", "ALTER TABLE run_requests ADD COLUMN stage_since TEXT"),
        ):
            if name not in cols:
                self.conn.execute(ddl)

    def overrides(self):
        with self._lock:
            rows = self.conn.execute("SELECT * FROM automation_overrides").fetchall()
        return {r["id"]: {"status": r["status"], "next_run": r["next_run"]} for r in rows}

    def set_status(self, automation_id, status, next_run):
        with self._lock:
            self.conn.execute(
                """
                INSERT INTO automation_overrides (id, status, next_run, updated_at)
                VALUES (?, ?, ?, ?)
                ON CONFLICT(id) DO UPDATE SET status=excluded.status, next_run=excluded.next_run, updated_at=excluded.updated_at
                """,
                (automation_id, status, next_run, _iso()),
            )

    def add_command(self, automation_id, name, action, result):
        at = now().strftime("%b %d, %-I:%M %p ET")
        with self._lock:
            self.conn.execute(
                "INSERT INTO command_log (at, automation_id, name, action, result) VALUES (?, ?, ?, ?, ?)",
                (at, automation_id, name, action, result),
            )
        return {"at": at, "id": automation_id, "name": name, "action": action, "result": result}

    def command_log(self, limit=200):
        with self._lock:
            rows = self.conn.execute(
                "SELECT at, automation_id, name, action, result FROM command_log ORDER BY id DESC LIMIT ?",
                (limit,),
            ).fetchall()
        return [
            {"at": r["at"], "id": r["automation_id"], "name": r["name"], "action": r["action"], "result": r["result"]}
            for r in rows
        ]

    def add_run(self, automation_id, bot, ts, day, status, summary, slot, source="ingest"):
        created = _iso()
        with self._lock:
            cur = self.conn.execute(
                """
                INSERT INTO runs (automation_id, bot, ts, day, status, summary, slot, source, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (automation_id, bot, ts, day, status, summary, slot, source, created),
            )
            rid = cur.lastrowid
        return self.get_run(rid)

    def get_run(self, rid):
        with self._lock:
            row = self.conn.execute("SELECT * FROM runs WHERE id=?", (rid,)).fetchone()
        return dict(row) if row else None

    def runs_on(self, day):
        with self._lock:
            rows = self.conn.execute("SELECT * FROM runs WHERE day=? ORDER BY ts, id", (day,)).fetchall()
        return [dict(r) for r in rows]

    def latest_run(self, automation_id):
        with self._lock:
            row = self.conn.execute(
                "SELECT * FROM runs WHERE automation_id=? ORDER BY ts DESC, id DESC LIMIT 1",
                (automation_id,),
            ).fetchone()
        return dict(row) if row else None

    def add_request(self, rec):
        files = json.dumps(rec.get("files") or [])
        with self._lock:
            self.conn.execute(
                """
                INSERT INTO run_requests (
                  id, task_key, task_name, row_num, bot, qbo, log_month, run_note, standing_note,
                  files_json, status, result, done_date, done_text, completion_notes, day,
                  created_at, updated_at, approved_at, completed_at, approved_in
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    rec["id"], rec["task_key"], rec.get("task_name"), rec.get("row_num"), rec.get("bot"),
                    1 if rec.get("qbo") else 0, rec.get("log_month"), rec.get("run_note") or "",
                    rec.get("standing_note") or "", files, rec["status"], rec.get("result") or "",
                    rec.get("done_date"), rec.get("done_text"), rec.get("completion_notes"),
                    rec["day"], rec["created_at"], rec["updated_at"], rec.get("approved_at"), rec.get("completed_at"),
                    rec.get("approved_in") or "",
                ),
            )
        return self.get_request(rec["id"])

    def get_request(self, rid):
        with self._lock:
            row = self.conn.execute("SELECT * FROM run_requests WHERE id=?", (rid,)).fetchone()
        return self._request(row) if row else None

    def _request(self, row):
        if not row:
            return None
        d = dict(row)
        d["files"] = json.loads(d.pop("files_json") or "[]")
        d["qbo"] = bool(d["qbo"])
        return d

    def all_requests(self):
        with self._lock:
            rows = self.conn.execute("SELECT * FROM run_requests ORDER BY created_at, id").fetchall()
        return [self._request(r) for r in rows]

    def retarget_task(self, old_key, new_key):
        if not old_key or old_key == new_key:
            return 0
        with self._lock:
            cur = self.conn.execute(
                "UPDATE run_requests SET task_key=? WHERE task_key=?",
                (new_key, old_key),
            )
            return cur.rowcount

    def open_request_for(self, task_key):
        open_states = ("queued", "awaiting_approval", "approved")
        for rec in reversed(self.all_requests()):
            if rec["task_key"] == task_key and rec["status"] in open_states:
                return rec
        return None

    def update_request(self, rid, **fields):
        allowed = {
            "status", "result", "done_date", "done_text", "completion_notes",
            "approved_at", "completed_at", "approved_in",
        }
        sets = {k: v for k, v in fields.items() if k in allowed}
        sets["updated_at"] = _iso()
        cols = list(sets)
        sql = "UPDATE run_requests SET " + ", ".join(f"{c}=?" for c in cols) + " WHERE id=?"
        with self._lock:
            self.conn.execute(sql, [sets[c] for c in cols] + [rid])
        return self.get_request(rid)

    def stage_history(self, rid):
        with self._lock:
            rows = self.conn.execute(
                """
                SELECT stage, waiting_on, detail, link, at
                FROM run_request_stage_history
                WHERE request_id=?
                ORDER BY id
                """,
                (rid,),
            ).fetchall()
        return [dict(r) for r in rows]

    def all_stage_history(self):
        with self._lock:
            rows = self.conn.execute(
                """
                SELECT request_id, stage, waiting_on, detail, link, at
                FROM run_request_stage_history
                ORDER BY id
                """
            ).fetchall()
        grouped = {}
        for row in rows:
            grouped.setdefault(row["request_id"], []).append({
                "stage": row["stage"],
                "waiting_on": row["waiting_on"] or "",
                "detail": row["detail"] or "",
                "link": row["link"] or "",
                "at": row["at"],
            })
        return grouped

    def set_stage(self, rid, stage, waiting_on, detail, link, limit=20):
        """Record a stage without changing the request's queued/approved/finished status.

        Repeating the same stage keeps `stage_since` so the age does not reset.
        A different stage starts the clock again. `updated_at` moves either way.
        """
        moment = _iso()
        with self._lock:
            row = self.conn.execute("SELECT stage, stage_since FROM run_requests WHERE id=?", (rid,)).fetchone()
            if not row:
                return None
            since = row["stage_since"] if row["stage"] == stage and row["stage_since"] else moment
            self.conn.execute(
                """
                UPDATE run_requests
                SET stage=?, stage_waiting_on=?, stage_detail=?, stage_link=?, stage_since=?, updated_at=?
                WHERE id=?
                """,
                (stage, waiting_on, detail, link, since, moment, rid),
            )
            self.conn.execute(
                """
                INSERT INTO run_request_stage_history (request_id, stage, waiting_on, detail, link, at)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                (rid, stage, waiting_on, detail, link, moment),
            )
            self.conn.execute(
                """
                DELETE FROM run_request_stage_history
                WHERE request_id=? AND id NOT IN (
                  SELECT id FROM run_request_stage_history WHERE request_id=? ORDER BY id DESC LIMIT ?
                )
                """,
                (rid, rid, limit),
            )
        return self.get_request(rid)

    def add_run_log(self, request_id, name, step, detail):
        at = now().strftime("%b %d, %-I:%M %p ET")
        with self._lock:
            self.conn.execute(
                "INSERT INTO run_log (at, request_id, name, step, detail) VALUES (?, ?, ?, ?, ?)",
                (at, request_id, name, step, detail),
            )

    def set_bot_status(self, bot_id, status, task, detail, link, updated_at, keep=40):
        with self._lock:
            self.conn.execute(
                """
                INSERT INTO bot_office_status (bot_id, status, task, detail, link, updated_at)
                VALUES (?, ?, ?, ?, ?, ?)
                ON CONFLICT(bot_id) DO UPDATE SET
                  status=excluded.status, task=excluded.task, detail=excluded.detail,
                  link=excluded.link, updated_at=excluded.updated_at
                """,
                (bot_id, status, task, detail or "", link or "", updated_at),
            )
            self.conn.execute(
                """
                INSERT INTO bot_office_activity (bot_id, status, task, detail, link, at)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                (bot_id, status, task, detail or "", link or "", updated_at),
            )
            self.conn.execute(
                """
                DELETE FROM bot_office_activity
                WHERE bot_id=? AND id NOT IN (
                  SELECT id FROM bot_office_activity WHERE bot_id=? ORDER BY id DESC LIMIT ?
                )
                """,
                (bot_id, bot_id, keep),
            )

    def bot_statuses(self):
        with self._lock:
            rows = self.conn.execute("SELECT * FROM bot_office_status").fetchall()
        return [dict(r) for r in rows]

    def bot_activity(self, limit=15):
        with self._lock:
            rows = self.conn.execute(
                "SELECT * FROM bot_office_activity ORDER BY id DESC LIMIT ?",
                (limit,),
            ).fetchall()
        return [dict(r) for r in rows]

    def clear_bot_status(self, bot_id):
        with self._lock:
            self.conn.execute("DELETE FROM bot_office_status WHERE bot_id=?", (bot_id,))
            self.conn.execute("DELETE FROM bot_office_activity WHERE bot_id=?", (bot_id,))

    def run_log(self, limit=200):
        with self._lock:
            rows = self.conn.execute(
                "SELECT at, request_id, name, step, detail FROM run_log ORDER BY id DESC LIMIT ?",
                (limit,),
            ).fetchall()
        return [
            {"at": r["at"], "request_id": r["request_id"], "name": r["name"], "step": r["step"], "detail": r["detail"]}
            for r in rows
        ]
