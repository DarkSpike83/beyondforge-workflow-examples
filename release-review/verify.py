"""Verify the downloaded training kit using only Python 3."""
import hashlib
import json
from pathlib import Path
import sys
root = Path(__file__).resolve().parent

def require(test, label):
    if not test:
        raise SystemExit("Check failed: " + label)

def digest(file):
    return hashlib.sha256(file.read_bytes()).hexdigest()

def load(file):
    return json.loads(file.read_bytes())

lines = (root / "SHA256SUMS").read_text(encoding="utf-8-sig").splitlines()
paths = set()
for line in lines:
    checksum, name = line.split("  ", 1)
    file = (root / name).resolve()
    require(root in file.parents and name not in paths and file.is_file(), name)
    require(checksum == digest(file), name)
    paths.add(name)
for name, rows, results, useful in [("quotes",36,12,12),("pricing",32,16,16),("print",30,5,5),("schedule",30,12,6)]:
    folder = root / "samples" / name
    receipt = load(folder / "receipt.json")
    report = load(folder / "report.json")
    require(receipt["example"] == name and receipt["inputSha256"] == report["inputSha256"], name)
    require(receipt["sha256"] == digest(folder / "report.json"), name)
    require(receipt["reviewSha256"] == digest(folder / "review.html"), name)
    require(rows == report["summary"]["rows"] == receipt["rows"], name)
    require(results == len(report["results"]) == receipt["resultCount"], name)
    require(useful == report["summary"]["useful"] == receipt["useful"], name)
    for filename, hash_value in receipt["inputs"].items():
        require(Path(filename).name == filename and hash_value == digest(folder / filename), filename)
    print(name, rows, "rows,", results, "results")
require(len(paths) >= 27 and {"Prepare.html","README.md","verify.py"} <= paths, "package")
print("OK", len(paths), "files verified")
