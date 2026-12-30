"""Dify Code node. Read two metadata snapshots. No external calls."""
import json
import re

def pairs(raw):
    obj = {}
    for key, value in raw:
        if key in obj:
            raise ValueError("Duplicate JSON field")
        obj[key] = value
    return obj

def parse(raw):
    if type(raw) is not str or len(raw.encode("utf8")) > 50000:
        raise ValueError("Use JSON text up to 50,000 bytes")
    batch = json.loads(raw, object_pairs_hook=pairs)
    if type(batch) is not dict or set(batch) != {"source","complete","documents"}:
        raise ValueError("Supply source, complete and documents")
    if type(batch["source"]) is not str or not re.fullmatch(r"[a-zA-Z0-9._-]{1,64}",batch["source"]):
        raise ValueError("Use a stable source key")
    if type(batch["complete"]) is not bool or not isinstance(batch["documents"],list) or len(batch["documents"]) > 200:
        raise ValueError("Use a boolean completeness flag and at most 200 rows")
    by_id = {}
    for row in batch["documents"]:
        if type(row) is not dict or set(row) != {"id","sha256"}:
            raise ValueError("Supply id and sha256 only")
        key = row["id"]
        if type(key) is not str or not re.fullmatch(r"[a-zA-Z0-9_-][a-zA-Z0-9._-]{0,62}",key) or key in by_id:
            raise ValueError("Use distinct document identifiers")
        if type(row["sha256"]) is not str or not re.fullmatch(r"[a-f0-9]{64}",row["sha256"]):
            raise ValueError("Expected a lowercase SHA-256")
        by_id[key] = row["sha256"]
    return batch["source"],batch["complete"],by_id

def main(previous: str, current: str) -> dict:
    src, before, a = parse(previous)
    new_src, after, b = parse(current)
    if src != new_src:
        raise ValueError("Keep the same source and normalization policy")
    add = sorted(b.keys() - a.keys())
    update = sorted(k for k in a.keys() & b.keys() if a[k] != b[k])
    missing = sorted(a.keys() - b.keys())
    review = bool(missing or not before or not after or not b)
    plan = {"source":src, "new":add, "changed":update,"absent_review_only":missing,
            "unchanged":len(b)-len(add)-len(update)}
    return {"decision":"REVIEW" if review else "READY_TO_COMPARE",
            "candidate_count":len(add)+len(update),"plan_json":json.dumps(plan,separators=(",",":"))}
