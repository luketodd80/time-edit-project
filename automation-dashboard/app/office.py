"""Bot Office: roster, latest status, and the view the page draws.

Statuses live in SQLite. The demo view is computed from the clock and is never
written. Edit the roster in office_roster.json, or drop a replacement at
DATA_DIR/office_roster.json.
"""
import datetime
import json
import re
from pathlib import Path
from urllib.parse import urlparse

from app.clock import now

ROOT = Path(__file__).resolve().parent.parent
ROSTER_NAME = "office_roster.json"
STALE_AFTER = 10 * 60
QUIET_AFTER = 24 * 3600
ACTIVITY_LIMIT = 15
STATUSES = ("working", "idle", "waiting_on_luke", "error")
STATUS_LABELS = {
    "working": "Working",
    "idle": "Idle",
    "waiting_on_luke": "Needs Luke",
    "error": "Error",
    "none": "No reports yet",
}
_STATUS_ALIASES = {
    "working": "working",
    "work": "working",
    "busy": "working",
    "idle": "idle",
    "waiting_on_luke": "waiting_on_luke",
    "waiting": "waiting_on_luke",
    "waiting on luke": "waiting_on_luke",
    "needs_luke": "waiting_on_luke",
    "needs luke": "waiting_on_luke",
    "error": "error",
    "errored": "error",
    "failed": "error",
    "stuck": "error",
}


class OfficeError(ValueError):
    def __init__(self, message, status=400):
        super().__init__(message)
        self.status = status


def roster_path(data_dir=None):
    if data_dir:
        override = Path(data_dir) / ROSTER_NAME
        if override.is_file():
            return override
    return ROOT / ROSTER_NAME


def _norm(value):
    return " ".join(str(value or "").replace("·", " ").replace("-", " ").split()).casefold()


def load_roster(path=None):
    path = Path(path or roster_path())
    data = json.loads(path.read_text(encoding="utf-8"))
    departments = []
    seen = {}
    for dept in data.get("departments") or []:
        bots = []
        for raw in dept.get("bots") or []:
            bot = {
                "id": str(raw.get("id") or "").strip(),
                "name": " ".join(str(raw.get("name") or "").split()),
                "short": " ".join(str(raw.get("short") or raw.get("name") or "").split()),
                "role": " ".join(str(raw.get("role") or "").split()),
                "agentId": _agent_id(raw.get("agentId")),
                "aliases": [str(a).strip() for a in (raw.get("aliases") or []) if str(a).strip()],
                "look": raw.get("look") if isinstance(raw.get("look"), dict) else {},
                "department": dept.get("name") or "",
                "department_id": dept.get("id") or "",
            }
            if not bot["id"] or not bot["name"]:
                raise OfficeError("each bot needs an id and a name")
            keys = [bot["id"], bot["name"], bot["short"], *bot["aliases"]]
            for key in keys:
                norm = _norm(key)
                if not norm:
                    continue
                if norm in seen and seen[norm] != bot["id"]:
                    raise OfficeError(f"roster name {key!r} is used more than once")
                seen[norm] = bot["id"]
            bots.append(bot)
        departments.append({"id": dept.get("id") or "", "name": dept.get("name") or "", "bots": bots})
    return {"departments": departments, "index": seen}


def resolve_bot(roster, raw):
    norm = _norm(raw)
    if not norm:
        raise OfficeError("bot is required")
    bot_id = roster["index"].get(norm)
    if not bot_id:
        raise OfficeError(f"unknown bot {raw!r}. Use the name from office_roster.json", 404)
    for dept in roster["departments"]:
        for bot in dept["bots"]:
            if bot["id"] == bot_id:
                return bot
    raise OfficeError(f"unknown bot {raw!r}", 404)


def parse_status(raw):
    text = " ".join(str(raw or "").split()).casefold()
    status = _STATUS_ALIASES.get(text)
    if not status:
        raise OfficeError("status must be working, idle, waiting_on_luke, or error")
    return status


def _text(raw, field, limit, required):
    if raw is None or (isinstance(raw, str) and not raw.strip()):
        if required:
            raise OfficeError(f"{field} is required")
        return ""
    if not isinstance(raw, str):
        raise OfficeError(f"{field} must be a string")
    text = " ".join(raw.split())
    if len(text) > limit:
        raise OfficeError(f"{field} is too long")
    return text


def parse_link(raw):
    if raw is None or raw == "":
        return ""
    if not isinstance(raw, str):
        raise OfficeError("link must be an http or https URL")
    text = raw.strip()
    if len(text) > 500:
        raise OfficeError("link is too long")
    parsed = urlparse(text)
    if parsed.scheme not in ("http", "https") or not parsed.netloc or any(c.isspace() for c in text):
        raise OfficeError("link must be an http or https URL")
    return text


def _agent_id(raw):
    text = str(raw or "").strip()
    if re.fullmatch(r"[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}", text):
        return text
    return ""


def _hex(value, default):
    text = str(value or "")
    if re.fullmatch(r"#[0-9A-Fa-f]{6}", text):
        return text
    return default


def _parse_at(raw):
    if not raw:
        return None
    text = str(raw).strip()
    if text.endswith("Z"):
        text = text[:-1] + "+00:00"
    try:
        moment = datetime.datetime.fromisoformat(text)
    except ValueError:
        return None
    if moment.tzinfo is None:
        from app.clock import ET
        moment = moment.replace(tzinfo=ET)
    return moment


def rel_label(updated_at, moment):
    then = _parse_at(updated_at)
    if then is None:
        return "no report yet"
    age = (moment - then).total_seconds()
    if age < 45:
        rel = "just now"
    elif age < 3600:
        rel = f"{max(1, int(age // 60))}m ago"
    elif age < QUIET_AFTER:
        rel = f"{max(1, int(age // 3600))}h ago"
    else:
        rel = f"{max(1, int(age // 86400))}d ago"
    local = then.astimezone(moment.tzinfo) if moment.tzinfo else then
    clock = local.strftime("%-I:%M %p ET")
    return f"{rel} · {clock}"


def _place(status):
    if status == "waiting_on_luke":
        return "waiting"
    if status in ("working", "error"):
        return "desk"
    return "lounge"


def annotate(bot, row, moment):
    row = row or {}
    status = row.get("status") or "none"
    if status not in STATUSES:
        status = "none"
    updated = row.get("updated_at") or ""
    then = _parse_at(updated)
    age = None if then is None else (moment - then).total_seconds()
    quiet = age is not None and age >= QUIET_AFTER
    stale = status == "working" and age is not None and age >= STALE_AFTER
    marker = ""
    if status == "error":
        marker = "error"
    elif status == "waiting_on_luke":
        marker = "wait"
    return {
        "id": bot["id"],
        "name": bot["name"],
        "short": bot["short"],
        "role": bot["role"],
        "agentId": bot.get("agentId") or "",
        "department": bot["department"],
        "department_id": bot["department_id"],
        "look": {
            "shirt": _hex(bot["look"].get("shirt"), "#00458C"),
            "hair": _hex(bot["look"].get("hair"), "#222222"),
            "skin": _hex(bot["look"].get("skin"), "#e0ac69"),
            "extra": bot["look"].get("extra") if bot["look"].get("extra") in ("hat", "glasses", "headset") else "",
        },
        "status": status,
        "status_label": STATUS_LABELS.get(status, "No reports yet"),
        "task": row.get("task") or "",
        "detail": row.get("detail") or "",
        "link": row.get("link") or "",
        "updated_at": updated or None,
        "updated_label": rel_label(updated, moment),
        "stale": stale,
        "quiet": quiet,
        "place": _place(status),
        "marker": marker,
    }


def _needs_rank(bot):
    if bot["status"] == "waiting_on_luke":
        return 0
    if bot["status"] == "error":
        return 1
    if bot["quiet"]:
        return 2
    if bot["stale"]:
        return 3
    return None


def _counts(bots):
    return {
        "needs_luke": sum(1 for b in bots if b["status"] == "waiting_on_luke"),
        "errors": sum(1 for b in bots if b["status"] == "error"),
        "working": sum(1 for b in bots if b["status"] == "working"),
        "idle": sum(1 for b in bots if b["status"] in ("idle", "none")),
        "stale": sum(1 for b in bots if b["stale"]),
        "quiet": sum(1 for b in bots if b["quiet"]),
    }


def _activity_view(roster, rows, moment):
    by_id = {}
    for dept in roster["departments"]:
        for bot in dept["bots"]:
            by_id[bot["id"]] = bot
    out = []
    for row in rows:
        bot = by_id.get(row.get("bot_id"))
        if not bot:
            continue
        status = row.get("status") or "none"
        out.append({
            "bot_id": bot["id"],
            "name": bot["name"],
            "short": bot["short"],
            "status": status,
            "status_label": STATUS_LABELS.get(status, status),
            "task": row.get("task") or "",
            "at": row.get("at") or "",
            "at_label": rel_label(row.get("at"), moment),
        })
    return out


def view(roster, status_rows, activity_rows, moment, demo=False):
    by_id = {row["bot_id"]: row for row in status_rows}
    departments = []
    bots = []
    for dept in roster["departments"]:
        group = []
        for bot in dept["bots"]:
            item = annotate(bot, by_id.get(bot["id"]), moment)
            group.append(item)
            bots.append(item)
        departments.append({"id": dept["id"], "name": dept["name"], "bots": group})
    needs = [b for b in bots if _needs_rank(b) is not None]
    needs.sort(key=lambda b: (_needs_rank(b), b["name"]))
    return {
        "ok": True,
        "demo": bool(demo),
        "now": moment.isoformat(timespec="seconds"),
        "counts": _counts(bots),
        "needs_you": [
            {
                "id": b["id"],
                "name": b["name"],
                "status": b["status"],
                "status_label": "Quiet" if b["quiet"] and b["status"] not in ("waiting_on_luke", "error") else (
                    "Stale" if b["stale"] and b["status"] == "working" else b["status_label"]
                ),
                "task": b["task"],
                "updated_label": b["updated_label"],
            }
            for b in needs
        ],
        "activity": _activity_view(roster, activity_rows, moment),
        "departments": departments,
        "bots": bots,
    }


# Fixed sample so ?demo=1 always shows every state. Nothing is stored.
_DEMO_FIXED = {
    "grok-bot": ("working", 12, "Routing a sample queue"),
    "ceo": ("working", 2, "Working a sample task"),
    "eos": ("working", 4, "Working a sample task"),
    "month-end": ("working", 1, "Working a sample task"),
    "chris": ("working", 3, "Working a sample task"),
    "nathan": ("working", 5, "Working a sample task"),
    "flo": ("working", 6, "Working a sample task"),
    "don": ("error", 8, "Sample error, not a real failure"),
    "amber": ("waiting_on_luke", 3, "Needs a yes to continue"),
    "lunch": ("waiting_on_luke", 4, "Needs a yes to continue"),
    "heavi": ("idle", 25 * 60, "Last sample check-in"),
}


def _demo_rows(roster, moment):
    """Fake statuses for ?demo=1. Nothing here is stored."""
    bots = [bot for dept in roster["departments"] for bot in dept["bots"]]
    status_rows = []
    activity = []
    for index, bot in enumerate(bots):
        if bot["id"] in _DEMO_FIXED:
            status, minutes, task = _DEMO_FIXED[bot["id"]]
            updated = moment - datetime.timedelta(minutes=minutes)
        else:
            status = "idle"
            task = "Nothing running"
            updated = moment - datetime.timedelta(minutes=20 + index)
        stamp = updated.isoformat(timespec="seconds")
        status_rows.append({
            "bot_id": bot["id"],
            "status": status,
            "task": task,
            "detail": "Demo only. Not saved.",
            "link": "",
            "updated_at": stamp,
        })
        if bot["id"] in ("flo", "amber", "don", "heavi", "grok-bot"):
            activity.append({
                "bot_id": bot["id"],
                "status": status,
                "task": task,
                "at": stamp,
            })
    activity.sort(key=lambda row: row["at"], reverse=True)
    return status_rows, activity


def snapshot(db, data_dir=None, demo=False, moment=None):
    moment = moment or now()
    roster = load_roster(roster_path(data_dir))
    if demo:
        statuses, activity = _demo_rows(roster, moment)
        return view(roster, statuses, activity, moment, demo=True)
    return view(roster, db.bot_statuses(), db.bot_activity(ACTIVITY_LIMIT), moment, demo=False)


def record(db, body, data_dir=None, moment=None):
    if not isinstance(body, dict):
        raise OfficeError("send a JSON object")
    moment = moment or now()
    roster = load_roster(roster_path(data_dir))
    bot = resolve_bot(roster, body.get("bot"))
    status = parse_status(body.get("status"))
    task = _text(body.get("task"), "task", 140, required=True)
    detail = _text(body.get("detail"), "detail", 400, required=False) if "detail" in body else ""
    link = parse_link(body.get("link")) if "link" in body else ""
    stamp = moment.isoformat(timespec="seconds")
    db.set_bot_status(bot["id"], status, task, detail, link, stamp)
    row = {"status": status, "task": task, "detail": detail, "link": link, "updated_at": stamp}
    return annotate(bot, row, moment)
