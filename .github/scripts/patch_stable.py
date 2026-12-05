#!/usr/bin/env python3
"""Point both legacy stable manifests at Gitee, with Pages as the mirror.

The old GitHub Release workflow can still be triggered manually. Keep it from
rolling the public stable channel back: refuse to write a versionCode lower
than either existing manifest, and never replace a versionCode with a
different versionName.
"""
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

version, code_raw, sha, tag, apk_name = sys.argv[1:6]
source_commit = sys.argv[6] if len(sys.argv) > 6 else ""
notes = sys.argv[7] if len(sys.argv) > 7 else ""
code = int(code_raw)
base = "https://youyoudezhuzhu.github.io/PushMi-Release"
patch = {
    "schema_version": 1,
    "channel": "stable",
    "published": True,
    "source_commit": source_commit,
    "version_name": version,
    "version_code": code,
    "sha256": sha,
    # Old clients discover updates on GitHub, but the primary download is the
    # Gitee stable asset. Pages keeps the same APK as a fallback.
    "apk_url": (
        "https://gitee.com/youyoudezhuzhu/pushmi-release/releases/download/"
        f"{tag}/PushMi-{version}-release-signed.apk"
    ),
    "apk_url_alt": f"{base}/dl/latest.apk?v={code}",
    "published_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
}
if notes:
    patch["release_notes"] = notes
    patch["notes"] = notes

paths = [Path("updates/stable.json"), Path("docs/dl/stable.json")]
existing = []
for path in paths:
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except FileNotFoundError:
        data = {"schema_version": 1, "channel": "stable", "published": True}
    old_code = data.get("version_code")
    if isinstance(old_code, int) and old_code > code:
        raise SystemExit(
            f"refusing to downgrade {path}: existing versionCode {old_code} > {code}"
        )
    if (
        isinstance(old_code, int)
        and old_code == code
        and data.get("version_name") not in (None, version)
    ):
        raise SystemExit(
            f"refusing to replace {path}: versionCode {code} is "
            f"{data.get('version_name')}, not {version}"
        )
    existing.append((path, data))

for path, data in existing:
    data.update(patch)
    path.write_text(
        json.dumps(data, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print("updated", path, patch["apk_url"])
