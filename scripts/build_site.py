#!/usr/bin/env python3
import hashlib
import json
import shutil
from pathlib import Path

root = Path(__file__).resolve().parents[1]
target = root / "_site"
manifest = json.loads((root / "deployment-manifest.json").read_text(encoding="utf-8"))

def verify(data, item):
    digest = hashlib.sha1(b"blob " + str(len(data)).encode() + b"\0" + data).hexdigest()
    if len(data) != item["size"] or digest != item["sha"]:
        raise RuntimeError(f"Integrity check failed: {item['path']}")

if target.exists():
    shutil.rmtree(target)
target.mkdir()

for item in manifest["files"]:
    dest = target / item["path"]
    dest.parent.mkdir(parents=True, exist_ok=True)
    if item["parts"]:
        segments = []
        for part in item["parts"]:
            segment = (root / part["path"]).read_bytes()
            verify(segment, part)
            segments.append(segment)
        data = b"".join(segments)
    else:
        data = (root / item["path"]).read_bytes()
    verify(data, item)
    dest.write_bytes(data)
    print(f"Verified {item['path']} ({len(data)} bytes)")

(target / ".nojekyll").touch()
print(f"Successfully restored and verified {len(manifest['files'])} site files.")
