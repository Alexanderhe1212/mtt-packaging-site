"""Submit only published MTT product and guide URLs, retaining per-URL receipts."""
import http.client
import json
import os
import re
import socket
import subprocess
import sys
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import urlopen

SITE = "https://mttpackaging.com"
HOST = "data.zz.baidu.com"
LEDGER = Path("/tmp/baidu-ledger/urls.json")
FIRST = SITE + "/zh/products/cased-harmonica-hinged-presentation-box"


def save(rows):
    LEDGER.write_text(json.dumps(rows, sort_keys=True, indent=1) + "\n")
    def git(*args):
        return subprocess.run(["git", *args], cwd=LEDGER.parent, check=True)
    git("add", "urls.json")
    if subprocess.run(["git", "diff", "--cached", "--quiet"], cwd=LEDGER.parent).returncode:
        git("commit", "-qm", "Record Baidu submission state")
        git("push", "origin", "HEAD:refs/heads/baidu-receipts")


def main():
    token = (os.environ.get("BAIDU_PUSH_TOKEN") or "").strip()
    if not token:
        raise RuntimeError("Missing repository secret BAIDU_PUSH_TOKEN")
    print("Baidu credential available", flush=True)
    with urlopen(SITE + "/indexnow-content-manifest.json", timeout=30) as response:
        manifest = json.load(response)
    assert manifest["origin"] == SITE and manifest["pages"]
    live = {url for url in manifest["pages"] if re.fullmatch(
        re.escape(SITE) + r"/(?:zh/)?(?:products|insights)/[a-z0-9-]+", url)}
    rows = json.loads(LEDGER.read_text())
    dirty = False
    for url in live:
        if url not in rows:
            rows[url] = "pending"
            dirty = True
    queue = sorted((u for u in live if rows.get(u) in ("pending", "outcome unknown")),
                   key=lambda u: (u != FIRST, u))
    if not queue:
        if dirty:
            save(rows)
        print("No pending URLs for Baidu submission.", flush=True)
        return

    try:
        for url in queue:
            # Baidu Search Resource URL push endpoint expects literal https:// in site= query param
            # (percent-encoding :// triggers HTTP 400 'site init fail') and runs over plain HTTP.
            conn = http.client.HTTPConnection(HOST, timeout=30)
            try:
                conn.connect()
                path = "/urls?" + urlencode({"site": SITE, "token": token}, safe=":/")
                conn.request("POST", path, body=(url + "\n").encode("utf-8"),
                             headers={"Content-Type": "text/plain; charset=utf-8"})
                response = conn.getresponse()
                raw_body = response.read().decode("utf-8", errors="replace")
                body = json.loads(raw_body)
            except (OSError, socket.error, ValueError) as error:
                print(f"Baidu transient connection/parse warning on {url}: {error}", flush=True)
                break
            finally:
                conn.close()

            if response.status == 200 and body.get("success", 0) >= 1:
                rows[url] = {"accepted": True, "remain": body.get("remain"),
                             "run": os.environ.get("GITHUB_RUN_ID")}
                dirty = True
                print(f"Accepted {url} (remain={body.get('remain')})", flush=True)
                if body.get("remain") == 0:
                    print("Baidu daily quota exhausted for today; remaining URLs stay pending.", flush=True)
                    break
            elif body.get("error"):
                rows[url] = "pending"
                dirty = True
                msg = str(body.get("message") or "")
                if msg in ("over quota", "site init fail"):
                    warn(f"Baidu deferred ({msg}); remaining URLs stay pending for the next run.")
                    break
                raise RuntimeError("Baidu rejected the request. HTTP %s, API code %s (%s)" %
                                   (response.status, body["error"], msg))
            else:
                not_valid = body.get("not_valid") or body.get("not_same_site")
                if not_valid:
                    rows[url] = {"rejected": not_valid}
                    dirty = True
                    print(f"Skipped non-eligible URL {url}: {not_valid}", flush=True)
                else:
                    print(f"Unexpected Baidu receipt for {url}: {body}", flush=True)
                    break
    finally:
        if dirty:
            save(rows)


def warn(message):
    """Baidu is an external, best-effort channel: report problems without failing CI."""
    print(f"::warning title=Baidu URL submission::{message}", flush=True)
    summary = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary:
        with open(summary, "a", encoding="utf-8") as handle:
            handle.write(f"- ⚠️ Baidu URL submission skipped/deferred: {message}\n")


if __name__ == "__main__":
    try:
        main()
    except Exception as error:  # quota, site init, network, ledger push, missing secret
        warn(f"{type(error).__name__}: {error}")
    sys.exit(0)
