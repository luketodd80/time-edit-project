"""Files stored with a Run Now request, under DATA_DIR/uploads."""
from pathlib import Path


def resolve_request_file(data_dir, rec, file_id):
    files = (rec or {}).get("files") or []
    if not isinstance(file_id, int) or file_id < 0 or file_id >= len(files):
        raise KeyError("unknown file")
    item = files[file_id]
    if not isinstance(item, dict):
        raise KeyError("unknown file")
    rel = str(item.get("path") or "")
    root = (Path(data_dir) / "uploads").resolve()
    path = (Path(data_dir) / rel).resolve()
    try:
        path.relative_to(root)
    except ValueError as exc:
        raise KeyError("unknown file") from exc
    if not path.is_file():
        raise KeyError("file missing")
    return path, item.get("name") or "file"
