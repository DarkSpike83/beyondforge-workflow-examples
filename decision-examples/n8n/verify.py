"""Check the seven original examples and optionally compare downloaded files.
Run with Python 3.11 or newer. Uses only the standard library and local files.
"""
from pathlib import Path
import argparse, csv, hashlib, io, json, re
HERE = Path(__file__).resolve().parent

def require(test, message):
    if not test:
        raise ValueError(message)

def normalized(raw):
    return raw.replace(b"\r\n", b"\n")

def digest(raw):
    return hashlib.sha256(normalized(raw)).hexdigest()

def verify(root):
    entries = json.loads((root / "expected.json").read_bytes())
    require(len(entries) == 7, "Expected seven samples.")
    for folder, expected in entries.items():
        require(re.fullmatch("[a-z-]+", folder), "Invalid example name.")
        p = root / folder
        for name in ("workflow.json", "report.json", "review.csv"):
            require(digest((p / name).read_bytes()) == expected["sha256LF"][name],
                    f"{folder} has a different {name}. Restore the trusted original.")
        raw = (p / "workflow.json").read_bytes()
        doc = json.loads(raw)
        require(not re.search(rb"https?://|credentials[\"']\s*:|webhook|pinData|actorId|runId|staticData|token=|Bearer ", raw, re.I),
                f"{folder} contains unexpected connection fields.")
        require(doc["active"] is False and "id" not in doc and "versionId" not in doc,
                f"{folder} must be an inactive export.")
        ops = [n for n in doc["nodes"] if n["type"] != "n8n-nodes-base.stickyNote"]
        require([n["type"] for n in ops] == ["n8n-nodes-base.manualTrigger"] + ["n8n-nodes-base.code"] * 3,
                f"{folder} has unexpected steps.")
        require([n["typeVersion"] for n in ops] == [1,2,2,2], "Unexpected node version.")
        require(all("credentials" not in n and "webhookId" not in n for n in doc["nodes"]),
                "Remove instance references.")
        require(doc["connections"] == {
            a["name"]: {"main": [[{"node": b["name"], "type": "main", "index": 0}]]}
            for a,b in zip(ops,ops[1:])
        }, "The steps must form one manual path.")
        code = ops[1]["parameters"]["jsCode"]
        example = json.loads(code.removeprefix("return [{json:").removesuffix("}];"))
        report = json.loads((p / "report.json").read_bytes())
        require(report == example and report["origin"] == "offline sample", "Mismatched sample.")
        rows = list(csv.reader(io.StringIO((p / "review.csv").read_bytes().decode("utf-8"))))
        require(len(rows) == expected["rows"] + 1 and len(set(map(len,rows))) == 1, "Unexpected CSV dimensions.")
        require(report["summary"]["issues"] == expected["issues"] == len(report["issues"]), "Issue count changed.")
        print(f"{folder} passed with {len(rows)-1} CSV rows and {expected['issues']} issue rows.")
    return entries

if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--example", help="Example folder name")
    cli.add_argument("--downloads", type=Path, help="Folder containing the two downloaded files")
    args = cli.parse_args()
    try:
        entries = verify(HERE)
        if args.example or args.downloads:
            require(args.example in entries and args.downloads, "Supply both --example and --downloads.")
            for name in ("review.csv", "report.json"):
                require(digest((args.downloads / name).read_bytes()) == entries[args.example]["sha256LF"][name],
                        f"Downloaded {name} differs from the original sample.")
            print("Both downloaded files match. CRLF and LF are treated as equivalent.")
    except (ValueError, KeyError, OSError, TypeError) as error:
        cli.error(str(error))
