"""Token-authenticated endpoints for Luke's bots. Nothing here writes to Sheets or QuickBooks."""
import datetime
import json
from urllib.parse import urlparse

from flask import current_app, jsonify, request, send_file

from app import clock
from app.attachments import add_attachment, list_attachments, parse_month, read_image, upload_too_big
from app.run_stage import HISTORY_LIMIT, STAGES, history_item, stage_view
from app.uploads import resolve_request_file
from app.vehicle_lease import UnitExists
from app.catalog import by_id
from app.office import OfficeError, record as record_office, snapshot as office_snapshot
from app.month_end import MONTHS, decorate, done_text, parse_automation_badge, parse_completion_request, task_key_from
from app.schedule import assign_slot, fmt_actual

RUN_STATUS = {
    "ok": "ok", "success": "ok", "succeeded": "ok", "done": "ok",
    "issue": "issue", "warning": "issue",
    "failed": "failed", "failure": "failed", "error": "failed",
    "missed": "missed",
}
COMPLETE_STATUS = {
    "succeeded": "succeeded", "success": "succeeded", "ok": "succeeded", "done": "succeeded",
    "failed": "failed", "failure": "failed", "error": "failed",
    "awaiting_approval": "awaiting_approval", "awaiting": "awaiting_approval",
}
PENDING = ("queued", "awaiting_approval", "approved")


def _json():
    if request.is_json:
        data = request.get_json(silent=True)
        return data if isinstance(data, dict) else {}
    return {}


def _optional_text(body, key, limit):
    """Return a trimmed string, None when the key was omitted, or raise ValueError."""
    if key not in body or body.get(key) is None:
        return None
    if not isinstance(body.get(key), str):
        raise ValueError(f"{key} must be a string")
    return " ".join(body.get(key).split())[:limit]


def _stage_link(raw):
    if raw is None:
        return ""
    if not isinstance(raw, str):
        raise ValueError("link must be an http or https URL")
    text = raw.strip()
    if not text:
        return ""
    if len(text) > 500:
        raise ValueError("link is too long")
    parsed = urlparse(text)
    if parsed.scheme not in ("http", "https") or not parsed.netloc or any(c.isspace() for c in text):
        raise ValueError("link must be an http or https URL")
    return text


def stage_payload(rec, history):
    return {
        "ok": True,
        "request": dict(public_pending(rec), stage=stage_view(rec), history=[history_item(item) for item in history]),
    }


def _db():
    return current_app.extensions["db"]


def _me():
    return current_app.extensions["month_end"]


def parse_ts(raw):
    text = str(raw or "").strip()
    if not text:
        raise ValueError("timestamp is required")
    if text.endswith("Z"):
        text = text[:-1] + "+00:00"
    dt = datetime.datetime.fromisoformat(text)
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=clock.ET)
    return dt.astimezone(clock.ET)


def normalize_hm(raw):
    text = str(raw).strip()
    upper = text.upper()
    if upper.endswith("AM") or upper.endswith("PM"):
        hm, ap = upper.split()
        h, m = map(int, hm.split(":"))
        h = h % 12 + (12 if ap == "PM" else 0)
        return f"{h:02d}:{m:02d}"
    h, m = text.split(":")[:2]
    return f"{int(h):02d}:{int(m):02d}"


def resolve_slot(auto, ts, raw):
    sch = auto.get("schedule") or {}
    if sch.get("kind") not in ("daily", "weekdays", "dow", "month_days"):
        return None
    times = sch.get("times") or []
    if raw:
        try:
            norm = normalize_hm(raw)
        except (ValueError, IndexError):
            norm = None
        if norm in times:
            return norm
    return assign_slot(auto, ts)


def public_pending(rec):
    files = []
    for i, f in enumerate(rec.get("files") or []):
        files.append({
            "id": i,
            "name": f.get("name"),
            "need": f.get("need"),
            "file_note": f.get("file_note") or "",
            "size": f.get("size"),
            "type": f.get("type") or "",
            "download_path": f"/api/ingest/run-requests/{rec['id']}/files/{i}",
        })
    return {
        "id": rec["id"],
        "task_key": rec["task_key"],
        "task": rec.get("task_name"),
        "row": rec.get("row_num"),
        "bot": rec.get("bot"),
        "qbo_write": bool(rec.get("qbo")),
        "log_month": rec.get("log_month"),
        "run_note": rec.get("run_note") or "",
        "standing_note": rec.get("standing_note") or "",
        "status": rec["status"],
        "approved": rec["status"] == "approved" or bool(rec.get("approved_at")),
        "files": files,
        "created_at": rec["created_at"],
        "result": rec.get("result") or "",
        "approved_in": rec.get("approved_in") or "",
    }


def register(app):
    @app.post("/api/ingest/runs")
    def ingest_run():
        body = _json()
        automation_id = body.get("automation_id") or body.get("id")
        auto = by_id().get(automation_id)
        if not auto:
            return jsonify(error="unknown automation id"), 400
        try:
            ts = parse_ts(body.get("timestamp") or body.get("ts"))
        except (ValueError, TypeError) as exc:
            return jsonify(error=str(exc)), 400
        status = RUN_STATUS.get(str(body.get("status") or "").strip().lower())
        if not status:
            return jsonify(error="status must be ok, issue, failed, or missed"), 400
        summary = str(body.get("summary") if body.get("summary") is not None else "")
        slot = resolve_slot(auto, ts, body.get("slot"))
        bot = str(body.get("bot") or auto["owner"])
        rec = _db().add_run(
            automation_id, bot, ts.isoformat(timespec="seconds"), ts.date().isoformat(),
            status, summary, slot, source="ingest",
        )
        app.logger.info("ingest run %s %s %s", automation_id, status, rec["day"])
        return jsonify(ok=True, run={
            "id": rec["id"],
            "automation_id": rec["automation_id"],
            "bot": rec["bot"],
            "timestamp": rec["ts"],
            "date": rec["day"],
            "status": rec["status"],
            "summary": rec["summary"],
            "slot": rec["slot"],
            "actual": fmt_actual(rec["ts"]),
        })

    @app.get("/api/ingest/run-requests")
    def list_requests():
        pending = [public_pending(r) for r in _db().all_requests() if r["status"] in PENDING]
        return jsonify(requests=pending)

    @app.get("/api/ingest/run-requests/<rid>")
    def get_request(rid):
        rec = _db().get_request(rid)
        if not rec:
            return jsonify(error="unknown request"), 404
        body = stage_payload(rec, _db().stage_history(rid))
        return jsonify(request=body["request"])

    @app.route("/api/ingest/run-requests/<rid>/status", methods=["GET", "POST"])
    def request_stage(rid):
        """Read or set who an open run is waiting on. This does not finish the request."""
        db = _db()
        rec = db.get_request(rid)
        if not rec:
            return jsonify(error="unknown request"), 404
        if request.method == "GET":
            return jsonify(stage_payload(rec, db.stage_history(rid)))
        if rec["status"] in ("succeeded", "failed"):
            return jsonify(error="request is already finished"), 409
        body = _json()
        raw = body.get("stage")
        if not isinstance(raw, str) or not raw.strip():
            return jsonify(error="stage is required"), 400
        stage = raw.strip().lower().replace(" ", "_")
        if stage not in STAGES:
            allowed = ", ".join(STAGES)
            return jsonify(error=f"stage must be {allowed}"), 400
        try:
            waiting_on = rec.get("stage_waiting_on") or ""
            detail = rec.get("stage_detail") or ""
            link = rec.get("stage_link") or ""
            if "waiting_on" in body:
                waiting_on = _optional_text(body, "waiting_on", 200) or ""
            if "detail" in body:
                detail = _optional_text(body, "detail", 2000) or ""
            if "link" in body:
                link = _stage_link(body.get("link"))
        except ValueError as exc:
            return jsonify(error=str(exc)), 400
        updated = db.set_stage(rid, stage, waiting_on, detail, link, limit=HISTORY_LIMIT)
        return jsonify(stage_payload(updated, db.stage_history(rid)))

    @app.get("/api/ingest/run-requests/<rid>/files/<int:file_id>")
    def download_file(rid, file_id):
        rec = _db().get_request(rid)
        if not rec:
            return jsonify(error="unknown request"), 404
        try:
            path, name = resolve_request_file(current_app.config["DATA_DIR_PATH"], rec, file_id)
        except KeyError as exc:
            return jsonify(error=str(exc)), 404
        return send_file(path, as_attachment=True, download_name=name)

    @app.post("/api/ingest/run-requests/<rid>/complete")
    def complete(rid):
        rec = _db().get_request(rid)
        if not rec:
            return jsonify(error="unknown request"), 404
        if rec["status"] in ("succeeded", "failed"):
            return jsonify(error="request is already finished"), 409
        body = _json()
        status = COMPLETE_STATUS.get(str(body.get("status") or "").strip().lower())
        if not status:
            return jsonify(error="status must be succeeded, failed, or awaiting_approval"), 400
        notes = str(body.get("notes") if body.get("notes") is not None else body.get("summary") or "").strip()
        done = str(body.get("done_date") or rec.get("done_date") or "").strip()
        if done:
            try:
                datetime.date.fromisoformat(done)
            except ValueError:
                return jsonify(error="done_date must be YYYY-MM-DD"), 400
        if status == "succeeded" and not done:
            done = clock.now().date().isoformat()
        text = done_text(done) if done else None
        db = _db()
        name = f"Row {rec.get('row_num')}: {rec.get('task_name')}"

        if status == "failed":
            result = notes or "Failed. Nothing was written to the sheet or QuickBooks."
            updated = db.update_request(
                rid, status="failed", result=result, completion_notes=notes,
                done_date=done or None, done_text=text, completed_at=clock.now().isoformat(timespec="seconds"),
            )
            db.add_run_log(rid, name, "Failed", result)
            return jsonify(ok=True, request=public_pending(updated))

        if status == "awaiting_approval":
            result = "Awaiting your approval before the QuickBooks write."
            if notes:
                result = result + " " + notes
            updated = db.update_request(
                rid, status="awaiting_approval", result=result, completion_notes=notes,
                done_date=done or None, done_text=text,
            )
            db.add_run_log(rid, name, "Awaiting your approval", result)
            return jsonify(ok=True, request=public_pending(updated), held_for_approval=True)

        approved_in = ""
        explicit_result = None
        if rec.get("qbo"):
            try:
                approved_in = _optional_text(body, "approved_in", 120) or ""
                explicit_result = _optional_text(body, "result", 4000)
            except ValueError as exc:
                return jsonify(error=str(exc)), 400
        if explicit_result:
            result = explicit_result
            if not notes:
                notes = explicit_result
        else:
            result = notes or f"Completed. Done date {text} logged under {rec.get('log_month') or 'the run month'}."
        fields = {
            "status": "succeeded",
            "result": result,
            "completion_notes": notes,
            "done_date": done,
            "done_text": text,
            "completed_at": clock.now().isoformat(timespec="seconds"),
        }
        if approved_in:
            fields["approved_in"] = approved_in
        updated = db.update_request(rid, **fields)
        detail = f"Approved in {approved_in}. {result}" if approved_in else result
        db.add_run_log(rid, name, "Succeeded", detail)
        return jsonify(ok=True, request=public_pending(updated))

    @app.post("/api/ingest/month-end")
    def ingest_month_end():
        me = _me()
        try:
            if request.content_type and "text/csv" in request.content_type:
                csv_text = request.get_data(as_text=True)
            else:
                body = request.get_json(silent=True)
                if isinstance(body, dict) and isinstance(body.get("csv"), str):
                    csv_text = body["csv"]
                elif isinstance(body, dict) and isinstance(body.get("rows"), list):
                    from app.month_end import rows_to_csv
                    csv_text = rows_to_csv(body["rows"])
                else:
                    return jsonify(error="send text/csv, {csv}, or {rows}"), 400
            if not csv_text.strip():
                return jsonify(error="empty snapshot"), 400
            force = (request.args.get("force") or "").strip().lower() in {"1", "true", "yes"}
            payload = me.save_snapshot(csv_text, force=force)
        except ValueError as exc:
            return jsonify(error=str(exc)), 400
        changes = payload["changes"]
        return jsonify(
            ok=True,
            changes=changes,
            tasks=len(payload["tasks"]),
            removed=len(payload["removed"]),
            last_synced=payload["last_synced"],
        )

    @app.post("/api/ingest/month-end/status")
    def ingest_month_end_status():
        """Mark a checklist task done (or another status) by task name and due. Does not write the sheet."""
        body = _json()
        moment = clock.now()
        me = _me()
        try:
            task_key, month, status, date, note = parse_completion_request(
                body, MONTHS[moment.month - 1], moment.date().isoformat(), me.registry(),
            )
            me.set_completion(task_key, month, status, date=date, note=note, source="bot")
        except KeyError:
            return jsonify(error="unknown task"), 404
        except ValueError as exc:
            return jsonify(error=str(exc)), 400
        payload = decorate(me.load_and_sync(), _db().all_requests(), _db().all_stage_history())
        task = next((t for t in payload["tasks"] if t["key"] == task_key), None)
        completion = (task or {}).get("completion", {}).get(month)
        return jsonify(
            ok=True,
            id=task.get("me_id") if task else None,
            task=task["task"] if task else body.get("task"),
            due=task["due"] if task else body.get("due"),
            month=month,
            completion=completion,
        )

    @app.post("/api/ingest/month-end/automation")
    def ingest_month_end_automation():
        """Set a task's automation badge by task name and due. Does not write the sheet."""
        body = _json()
        me = _me()
        try:
            task_key = task_key_from(body, me.registry())
            badge = parse_automation_badge(body.get("automation") or body.get("badge"))
            me.set_automation(task_key, badge)
        except KeyError:
            return jsonify(error="unknown task"), 404
        except ValueError as exc:
            return jsonify(error=str(exc)), 400
        payload = decorate(me.load_and_sync(), _db().all_requests(), _db().all_stage_history())
        task = next((t for t in payload["tasks"] if t["key"] == task_key), None)
        return jsonify(
            ok=True,
            id=task.get("me_id") if task else None,
            task=task["task"] if task else body.get("task"),
            due=task["due"] if task else body.get("due"),
            automation=task["automation"] if task else badge,
            ladder=task["ladder"] if task else None,
        )

    def _task_brief(task, month):
        completion = (task.get("completion") or {}).get(month) or {}
        note = task.get("note") or {}
        return {
            "id": task.get("me_id"),
            "task": task.get("task"),
            "due": task.get("due"),
            "badge": task.get("automation"),
            "status": completion.get("status") or "not_started",
            "notes": note.get("text") or "",
        }

    @app.get("/api/ingest/month-end/tasks")
    def ingest_month_end_tasks():
        """List month-end tasks by permanent id. Includes lines removed from the sheet."""
        moment = clock.now()
        month = MONTHS[moment.month - 1]
        payload = decorate(_me().load_and_sync(), _db().all_requests(), _db().all_stage_history())
        return jsonify(
            ok=True,
            month=month,
            tasks=[_task_brief(t, month) for t in payload["tasks"]],
            removed=[_task_brief(t, month) for t in payload["removed"]],
        )

    @app.post("/api/ingest/month-end/link")
    def ingest_month_end_link():
        """Give a new sheet line the permanent id of a task that just left the sheet."""
        body = _json()
        me = _me()
        try:
            task_key = task_key_from(body, me.registry())
            linked = me.link_line(task_key, body.get("link_to"))
            _db().retarget_task(linked["old_key"], linked["new_key"])
        except KeyError:
            return jsonify(error="unknown task"), 404
        except ValueError as exc:
            return jsonify(error=str(exc)), 400
        payload = decorate(me.load_and_sync(), _db().all_requests(), _db().all_stage_history())
        task = next((t for t in payload["tasks"] if t["key"] == linked["new_key"]), None)
        return jsonify(
            ok=True,
            id=task.get("me_id") if task else linked["id"],
            task=task["task"] if task else None,
            due=task["due"] if task else None,
            badge=task.get("automation") if task else None,
        )

    @app.post("/api/ingest/month-end/link/dismiss")
    def ingest_month_end_link_dismiss():
        """Hide the link suggestion for a new line until its task name or due changes."""
        body = _json()
        me = _me()
        try:
            task_key = task_key_from(body, me.registry())
            saved = me.dismiss_link(task_key)
        except KeyError:
            return jsonify(error="unknown task"), 404
        except ValueError as exc:
            return jsonify(error=str(exc)), 400
        return jsonify(ok=True, id=saved["id"], task=saved["task"], due=saved["due"], dismissed=True)

    def _attachment_target():
        """Resolve id (or task + due) and YYYY-MM from a multipart form or query string."""
        body = {
            "id": request.form.get("id") or request.args.get("id"),
            "me_id": request.form.get("me_id") or request.args.get("me_id"),
            "task": request.form.get("task") or request.args.get("task"),
            "due": request.form.get("due") if "due" in request.form else request.args.get("due"),
            "key": request.form.get("key") or request.args.get("key"),
        }
        me = _me()
        task_key = task_key_from(body, me.registry())
        month = parse_month(request.form.get("month") or request.args.get("month"))
        return me, task_key, month

    @app.post("/api/ingest/month-end/attachment")
    def ingest_month_end_attachment():
        """Store a PNG, JPEG, or PDF on a task's history for one month. Several are allowed."""
        me = _me()
        if upload_too_big(request.content_length):
            return jsonify(error="file is over 10 MB"), 400
        try:
            me, task_key, month = _attachment_target()
            raw, content_type, ext, name = read_image(request.files.get("file"))
            saved = add_attachment(
                me, task_key, month, raw, content_type, ext, name, request.form.get("caption"),
            )
        except KeyError:
            return jsonify(error="unknown task"), 404
        except ValueError as exc:
            return jsonify(error=str(exc)), 400
        payload = decorate(me.load_and_sync(), _db().all_requests(), _db().all_stage_history())
        task = next((t for t in payload["tasks"] + payload["removed"] if t["key"] == task_key), None)
        return jsonify(
            ok=True,
            id=task.get("me_id") if task else None,
            task=task.get("task") if task else None,
            due=task.get("due") if task else None,
            month=month,
            attachment=saved,
        )

    @app.get("/api/ingest/month-end/attachments")
    def ingest_month_end_attachments():
        """List files stored for one task and month. The files themselves need a logged-in session."""
        try:
            me, task_key, month = _attachment_target()
            items = list_attachments(me, task_key, month)
        except KeyError:
            return jsonify(error="unknown task"), 404
        except ValueError as exc:
            return jsonify(error=str(exc)), 400
        payload = decorate(me.load_and_sync(), _db().all_requests(), _db().all_stage_history())
        task = next((t for t in payload["tasks"] + payload["removed"] if t["key"] == task_key), None)
        listed = [{k: v for k, v in item.items() if k != "url"} for item in items]
        return jsonify(
            ok=True,
            id=task.get("me_id") if task else None,
            task=task.get("task") if task else None,
            due=task.get("due") if task else None,
            month=month,
            attachments=listed,
        )

    @app.route("/api/ingest/month-end/description", methods=["GET", "POST"])
    def ingest_month_end_description():
        """GET ?id=ME-030 reads a task's description. POST {id, description} replaces it; empty text restores the default."""
        from app.month_end import canonical_me_id
        body = _json() if request.method == "POST" else {}
        raw = body.get("id") or body.get("me_id") or request.args.get("id") or request.args.get("me_id")
        me_id = canonical_me_id(raw) if raw else None
        if not me_id:
            return jsonify(error="id is required (e.g. ME-030)"), 400
        me = _me()
        if request.method == "GET":
            reg = me.registry()
            if not any(e.get("me_id") == me_id for e in reg["tasks"].values()):
                return jsonify(error="unknown task"), 404
            return jsonify(ok=True, id=me_id, description=me.description_for(reg, me_id))
        text = body.get("description", body.get("text"))
        if not isinstance(text, str):
            return jsonify(error="description (string) is required; send \"\" to restore the default"), 400
        try:
            saved = me.set_description(me_id, text)
        except KeyError:
            return jsonify(error="unknown task"), 404
        return jsonify(ok=True, id=me_id, description=saved)

    @app.route("/api/ingest/month-end/run-detail", methods=["GET", "POST", "DELETE"])
    def ingest_month_end_run_detail():
        """Run detail records shown when a run is clicked. POST {id, month YYYY-MM, run_id?, when, status,
        summary, details, facts:[{label,value}], files:[str], links:[{label,url}], attachment_ids:[str]} upserts by run_id
        (default <id>-<month>). GET ?id= lists. DELETE ?id=&run_id= removes one."""
        from app.month_end import canonical_me_id
        body = _json() if request.method == "POST" else {}
        me_id = canonical_me_id(body.get("id") or request.args.get("id"))
        if not me_id:
            return jsonify(error="id is required (e.g. ME-030)"), 400
        me = _me()
        try:
            if request.method == "GET":
                reg = me.registry()
                if not any(e.get("me_id") == me_id for e in reg["tasks"].values()):
                    raise KeyError(me_id)
                return jsonify(ok=True, id=me_id, runs=me.run_details_for(reg, me_id))
            if request.method == "DELETE":
                me.delete_run_detail(me_id, request.args.get("run_id") or "")
                return jsonify(ok=True, id=me_id, deleted=True)
            saved = me.save_run_detail(me_id, body)
        except KeyError:
            return jsonify(error="unknown task or run"), 404
        except ValueError as exc:
            return jsonify(error=str(exc)), 400
        return jsonify(ok=True, id=me_id, run=saved)

    @app.get("/api/ingest/month-end/writebacks")
    def ingest_month_end_writebacks():
        """List sheet write-backs queued when someone marks Done on the dashboard."""
        status = " ".join(str(request.args.get("status") or "pending").split()).lower()
        allowed = {"pending", "written", "skipped", "flagged", "cancelled", "all"}
        if status not in allowed:
            return jsonify(error="status must be pending, written, skipped, flagged, cancelled, or all"), 400
        return jsonify(ok=True, writebacks=_me().list_writebacks(status))

    @app.post("/api/ingest/month-end/writebacks/<writeback_id>/result")
    def ingest_month_end_writeback_result(writeback_id):
        """Record that the sheet routine wrote, skipped, or flagged a queued Done."""
        body = _json()
        try:
            saved = _me().finish_writeback(writeback_id, body.get("status"), body.get("note"))
        except KeyError:
            return jsonify(error="unknown write-back"), 404
        except ValueError as exc:
            return jsonify(error=str(exc)), 400
        return jsonify(ok=True, writeback=saved)

    def _vl():
        return current_app.extensions["vehicle_lease"]

    def _lease_upload(name):
        upload = request.files.get(name)
        if upload is None:
            raise ValueError(f"{name} file is required")
        payload = upload.read(15 * 1024 * 1024 + 1)
        if not payload:
            raise ValueError(f"{name} file is empty")
        if len(payload) > 15 * 1024 * 1024:
            raise ValueError(f"{name} is over 15 MB")
        return payload

    def _lease_fields():
        raw = request.form.get("payload")
        if raw:
            try:
                data = json.loads(raw)
            except json.JSONDecodeError:
                raise ValueError("payload must be JSON")
            if not isinstance(data, dict):
                raise ValueError("payload must be a JSON object")
            return data
        branches = request.form.get("branches")
        if branches:
            try:
                branches = json.loads(branches)
            except json.JSONDecodeError:
                raise ValueError("branches must be JSON")
        return {
            "total": request.form.get("total"),
            "active_units": request.form.get("active_units"),
            "branches": branches or {},
            "fleet_check": request.form.get("fleet_check"),
            "fleet_status": request.form.get("fleet_status"),
            "qbo_je": request.form.get("qbo_je"),
        }

    @app.get("/api/ingest/vehicle-lease/registry")
    def ingest_vehicle_lease_registry():
        state = _vl().state()
        return jsonify(ok=True, vehicles=state["vehicles"], settings=state["settings"])

    @app.get("/api/ingest/vehicle-lease/ignored")
    def ingest_vehicle_lease_ignored():
        return jsonify(ok=True, ignored=_vl().state()["ignored"])

    def _ignored_units(raw):
        if isinstance(raw, list):
            return raw
        if isinstance(raw, str):
            return [raw]
        if not isinstance(raw, dict):
            raise ValueError("unit is required")
        if "units" in raw:
            value = raw["units"]
        elif "unit" in raw:
            value = raw["unit"]
        elif "ignored" in raw:
            value = raw["ignored"]
        else:
            raise ValueError("unit is required")
        if isinstance(value, list):
            return value
        return [value]

    @app.post("/api/ingest/vehicle-lease/registry")
    def ingest_vehicle_lease_add():
        try:
            saved = _vl().save_vehicle(_json())
        except UnitExists as exc:
            return jsonify(error=str(exc)), 409
        except ValueError as exc:
            return jsonify(error=str(exc)), 400
        return jsonify(ok=True, vehicle=saved)

    @app.patch("/api/ingest/vehicle-lease/registry/<unit>")
    def ingest_vehicle_lease_edit(unit):
        try:
            saved = _vl().update_by_unit(unit, _json())
        except UnitExists as exc:
            return jsonify(error=str(exc)), 409
        except KeyError:
            return jsonify(error="unknown unit"), 404
        except ValueError as exc:
            return jsonify(error=str(exc)), 400
        return jsonify(ok=True, vehicle=saved)

    @app.delete("/api/ingest/vehicle-lease/registry/<unit>")
    def ingest_vehicle_lease_remove(unit):
        try:
            removed = _vl().delete_by_unit(unit)
        except KeyError:
            return jsonify(error="unknown unit"), 404
        return jsonify(ok=True, unit=removed)

    @app.post("/api/ingest/vehicle-lease/ignored")
    def ingest_vehicle_lease_ignore():
        raw = request.get_json(silent=True) if request.is_json else None
        try:
            added, ignored = _vl().add_ignored(_ignored_units(raw))
        except ValueError as exc:
            return jsonify(error=str(exc)), 400
        return jsonify(ok=True, added=added, ignored=ignored)

    @app.delete("/api/ingest/vehicle-lease/ignored/<unit>")
    def ingest_vehicle_lease_unignore(unit):
        try:
            removed, ignored = _vl().remove_ignored(unit)
        except KeyError:
            return jsonify(error="unknown unit"), 404
        return jsonify(ok=True, unit=removed, ignored=ignored)

    @app.post("/api/ingest/vehicle-lease/runs")
    def ingest_vehicle_lease_run():
        try:
            fields = _lease_fields()
            saved = _vl().store_upload(
                request.form.get("month") or fields.get("month"),
                fields,
                _lease_upload("je"),
                _lease_upload("pdf"),
                _lease_upload("detail"),
            )
        except ValueError as exc:
            return jsonify(error=str(exc)), 400
        return jsonify(ok=True, run=saved)

    @app.patch("/api/ingest/vehicle-lease/runs/<month>")
    def ingest_vehicle_lease_qbo(month):
        body = _json()
        try:
            saved = _vl().set_qbo(month, body.get("qbo_je"))
        except KeyError:
            return jsonify(error="unknown run"), 404
        except ValueError as exc:
            return jsonify(error=str(exc)), 400
        return jsonify(ok=True, run=saved)

    @app.post("/api/ingest/office/status")
    def ingest_office_status():
        try:
            bot = record_office(_db(), _json(), current_app.config.get("DATA_DIR"))
        except OfficeError as exc:
            return jsonify(error=str(exc)), exc.status
        return jsonify(ok=True, bot=bot)

    @app.get("/api/ingest/office/status")
    def ingest_office_state():
        return jsonify(office_snapshot(_db(), current_app.config.get("DATA_DIR")))
