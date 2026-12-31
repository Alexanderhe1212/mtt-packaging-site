#!/usr/bin/env bash
# Single source of truth for the checks in the "Deploy MTT Packaging" workflow.
# GitHub Actions calls this script with --ci; developers, agents and .githooks/pre-push
# call it without flags (`npm run ci:local`). Change checks here, never only in the workflow.
#
# Usage: scripts/ci-local.sh [--ci] [--force] [stage ...]
#   stages: build (install/lockfile, dependency audit, build, types, lint, release checks)
#           browser (interactive buyer-flow checks against dist/client)
#           lighthouse (Lighthouse CI SEO/accessibility assertions)
#   No stage = all three. --force ignores the local "already verified" cache.
set -euo pipefail
cd "$(dirname "$0")/.."

CI_MODE=0
FORCE=0
STAGES=()
for arg in "$@"; do
  case "$arg" in
    --ci) CI_MODE=1 ;;
    --force) FORCE=1 ;;
    build|browser|lighthouse) STAGES+=("$arg") ;;
    *) echo "Unknown argument: $arg" >&2; exit 2 ;;
  esac
done
[ ${#STAGES[@]} -eq 0 ] && STAGES=(build browser lighthouse)
ALL_STAGES=0
[ "${STAGES[*]}" = "build browser lighthouse" ] && ALL_STAGES=1

export MTT_STATIC_EXPORT=1
QA_PORT="${MTT_QA_PORT:-4217}"
export MTT_TEST_ORIGIN="http://127.0.0.1:${QA_PORT}"

step() {
  local started=$SECONDS
  echo ""
  echo "▶ $*"
  if ! "$@"; then
    echo ""
    echo "❌ ci-local: step failed: $*"
    exit 1
  fi
  echo "✔ $* ($((SECONDS - started))s)"
}

step_retry() {
  local max_attempts="$1"
  shift
  local attempt=1
  while [ "$attempt" -le "$max_attempts" ]; do
    local started=$SECONDS
    echo ""
    echo "▶ $* (attempt ${attempt}/${max_attempts})"
    if "$@"; then
      echo "✔ $* ($((SECONDS - started))s)"
      return 0
    fi
    if [ "$attempt" -lt "$max_attempts" ]; then
      echo "⚠️ transient failure in $* (attempt ${attempt}/${max_attempts}); retrying in 3s..."
      sleep 3
    fi
    attempt=$((attempt + 1))
  done
  echo ""
  echo "❌ ci-local: step failed after ${max_attempts} attempts: $*"
  exit 1
}

# Content hash of the working tree (tracked + untracked, honouring .gitignore).
working_tree_hash() {
  local idx
  idx=$(mktemp)
  cp "$(git rev-parse --git-path index)" "$idx"
  GIT_INDEX_FILE="$idx" git add -A >/dev/null 2>&1
  GIT_INDEX_FILE="$idx" git write-tree
  rm -f "$idx"
}

STAMP="$(git rev-parse --git-common-dir)/mtt-ci-local-verified"
CACHE_KEY=""
if [ "$CI_MODE" = 0 ] && [ "$ALL_STAGES" = 1 ]; then
  CACHE_KEY="$(working_tree_hash) node-$(node -p 'process.versions.node.split(".")[0]')"
  if [ "$FORCE" = 0 ] && [ -f "$STAMP" ] && [ "$(cat "$STAMP")" = "$CACHE_KEY" ]; then
    echo "✅ ci-local: this exact working tree already passed every CI step (cache ${CACHE_KEY%% *}). Use --force to re-run."
    exit 0
  fi
fi

# Same validation `npm ci` performs on GitHub, run as a dry run in a scratch
# directory so local node_modules and package-lock.json are never touched.
lockfile_in_sync() {
  local scratch status
  scratch=$(mktemp -d)
  cp package.json package-lock.json "$scratch/"
  (cd "$scratch" && npm ci --dry-run --ignore-scripts --no-audit --no-fund >"$scratch/npm-ci.log" 2>&1)
  status=$?
  if [ "$status" -ne 0 ]; then
    grep -E "npm error" "$scratch/npm-ci.log" | head -8
    echo "package.json and package-lock.json are out of sync; npm ci on GitHub would fail."
    echo "Run: npm install, then commit package-lock.json together with package.json."
  fi
  rm -rf "$scratch"
  return "$status"
}

# Verify the actual export. An entry in PAGE_LASTMOD alone does not put a page in the sitemap.
check_sitemap_coverage() {
  python3 - <<'PY'
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from xml.etree import ElementTree

class Head(HTMLParser):
    def __init__(self):
        super().__init__()
        self.canonical = None
        self.indexable = True

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "link" and "canonical" in a.get("rel", "").lower().split():
            self.canonical = a.get("href")
        if tag == "meta" and a.get("name", "").lower() == "robots":
            rules = a.get("content", "").lower().replace(",", " ").split()
            if "noindex" in rules or "none" in rules:
                self.indexable = False

root = Path("dist/client")
entries = Counter(node.text.strip().rstrip("/") for node in
                  ElementTree.parse(root / "sitemap.xml").findall("./{*}url/{*}loc"))
pages = set()
for file in root.rglob("*.html"):
    head = Head()
    head.feed(file.read_text(encoding="utf-8").partition("</head>")[0])
    # The exporter writes both route.html and route/index.html. Verification files have no canonical.
    if head.canonical and head.indexable:
        pages.add(head.canonical.rstrip("/"))

missing = sorted(pages - entries.keys())
extra = sorted(entries.keys() - pages)
duplicates = sorted(key for key, count in entries.items() if count > 1)
if not pages or missing or extra or duplicates:
    raise SystemExit(f"Sitemap coverage failed. Missing {missing[:10]}, unexpected {extra[:10]}, duplicates {duplicates[:10]}")
print(f"Sitemap coverage OK for {len(pages)} unique indexable canonical URLs.")
PY
}
stage_build() {
  if [ "$CI_MODE" = 1 ]; then
    step npm ci --no-audit --no-fund
  else
    step lockfile_in_sync
    node_major=$(node -p 'process.versions.node.split(".")[0]')
    [ "$node_major" = 22 ] || echo "note: local Node $node_major; GitHub uses Node 22."
  fi
  step npm run audit:dependencies
  step npm run build
  step node scripts/check-standard-links.mjs
  step node scripts/check-sample-fit.mjs
  step node --experimental-strip-types scripts/check-ppwr.mjs
  step node --experimental-strip-types scripts/check-insert-cost.mjs
  step node --experimental-strip-types --test scripts/check-acceptance-math.mjs scripts/check-acceptance-flow.mjs scripts/check-acceptance-selection.mjs scripts/check-acceptance-entries.mjs scripts/check-acceptance-visual.mjs scripts/check-acceptance-redirects.mjs
  step npm run check:types
  step npm run lint
  step npm run check:release
  step node --test scripts/check-rigid-evidence.mjs scripts/check-decision-guides.mjs \
    scripts/check-buyer-brief.mjs scripts/check-buyer-guides.mjs scripts/check-purchase-evidence.mjs \
    scripts/check-rfq-packet.mjs scripts/check-buyer-cost.mjs scripts/check-rfq-catalogue.mjs \
    scripts/check-responsive-sources.mjs
  step check_sitemap_coverage
}

QA_SERVER_PID=""
stop_qa_server() {
  if [ -n "$QA_SERVER_PID" ]; then
    kill "$QA_SERVER_PID" 2>/dev/null || true
    wait "$QA_SERVER_PID" 2>/dev/null || true
  fi
}
trap stop_qa_server EXIT

start_qa_server() {
  if curl --silent --max-time 2 "$MTT_TEST_ORIGIN/" >/dev/null 2>&1; then
    echo "Port $QA_PORT is already in use. Stop that server or set MTT_QA_PORT." >&2
    return 1
  fi
  python3 -m http.server "$QA_PORT" --bind 127.0.0.1 --directory dist/client >/tmp/mtt-qa-server.log 2>&1 &
  QA_SERVER_PID=$!
  for _ in $(seq 1 30); do
    curl --fail --silent "$MTT_TEST_ORIGIN/" >/dev/null && return 0
    sleep 1
  done
  echo "Static QA server did not start; see /tmp/mtt-qa-server.log" >&2
  return 1
}

stage_browser() {
  [ -f dist/client/index.html ] || { echo "dist/client is missing; run the build stage first." >&2; exit 1; }
  step start_qa_server
  step npm run audit:enquiry
  step node scripts/check-accessory-selection.mjs
  step node scripts/check-measurement-browser.mjs
  step node scripts/check-review-browser.mjs
  step node scripts/check-calculator-navigation.mjs
  step npm run audit:guides
  step npm run audit:optional-chunks
  step node scripts/check-layout-chunk-resilience.mjs
  step node scripts/check-product-chunk-resilience.mjs
  step node scripts/check-buying-path-browser.mjs
  step npm run audit:catalogue
  step_retry 2 npm run audit:studio
  stop_qa_server
  QA_SERVER_PID=""
}

stage_lighthouse() {
  [ -f dist/client/index.html ] || { echo "dist/client is missing; run the build stage first." >&2; exit 1; }
  step_retry 2 npm run audit:site
}

for stage in "${STAGES[@]}"; do
  echo ""
  echo "════ ci-local stage: $stage ════"
  "stage_$stage"
done

if [ -n "$CACHE_KEY" ]; then
  if [ "$(working_tree_hash) node-$(node -p 'process.versions.node.split(".")[0]')" = "$CACHE_KEY" ]; then
    echo "$CACHE_KEY" > "$STAMP"
  else
    echo "note: files changed while checks ran; result not cached."
  fi
fi
echo ""
echo "✅ ci-local: all requested CI stages passed (${STAGES[*]})."
