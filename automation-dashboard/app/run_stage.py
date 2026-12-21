"""Stage on an open Run Now request: who it is waiting on, and for how long.

A stage does not finish the request. The dashboard colors it from the time the
current stage started: amber after 24 hours, red after 3 days, and red
immediately when the stage is blocked.
"""
from datetime import datetime

from app.clock import ET, now

STAGES = {
    "waiting_on_luke": "Waiting on Luke",
    "waiting_on_bot": "Waiting on bot",
    "in_progress": "In progress",
    "blocked": "Blocked",
}
STALL_AFTER = 24 * 3600
RED_AFTER = 3 * 24 * 3600
HISTORY_LIMIT = 20


def _parse(raw):
    text = str(raw or "").strip()
    if text.endswith("Z"):
        text = text[:-1] + "+00:00"
    moment = datetime.fromisoformat(text)
    if moment.tzinfo is None:
        moment = moment.replace(tzinfo=ET)
    return moment


def age_seconds(since, moment=None):
    if not since:
        return 0
    try:
        start = _parse(since)
    except ValueError:
        return 0
    current = moment or now()
    return max(0, int((current - start).total_seconds()))


def age_label(seconds):
    if seconds < 60:
        return "just now"
    minutes = seconds // 60
    if minutes < 60:
        return f"{minutes} min"
    hours = seconds // 3600
    if hours < 24:
        return "1 hour" if hours == 1 else f"{hours} hours"
    days = seconds // 86400
    return "1 day" if days == 1 else f"{days} days"


def tone_for(stage, seconds):
    if stage == "blocked" or seconds >= RED_AFTER:
        return "red"
    if seconds >= STALL_AFTER:
        return "amber"
    return "fresh"


def stalled(stage, seconds):
    """An open request with a stage is stalled when that stage is blocked or at least 24 hours old."""
    return bool(stage) and (stage == "blocked" or seconds >= STALL_AFTER)


def history_item(row):
    stage = row.get("stage") or ""
    return {
        "stage": stage,
        "label": STAGES.get(stage, stage),
        "waiting_on": row.get("waiting_on") or "",
        "detail": row.get("detail") or "",
        "link": row.get("link") or "",
        "at": row.get("at") or "",
    }


def stage_view(rec, moment=None):
    stage = (rec or {}).get("stage") or ""
    if not stage:
        return None
    current = moment or now()
    seconds = age_seconds(rec.get("stage_since"), current)
    return {
        "stage": stage,
        "label": STAGES.get(stage, stage),
        "waiting_on": rec.get("stage_waiting_on") or "",
        "detail": rec.get("stage_detail") or "",
        "link": rec.get("stage_link") or "",
        "since": rec.get("stage_since") or "",
        "updated_at": rec.get("updated_at") or "",
        "age_seconds": seconds,
        "age_label": age_label(seconds),
        "tone": tone_for(stage, seconds),
        "stalled": stalled(stage, seconds),
    }
