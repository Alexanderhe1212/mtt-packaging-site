#!/usr/bin/env bash
# Run a best-effort external-service step (search-engine pings, receipts) without
# failing the workflow. A failure becomes a GitHub warning and a job-summary line.
# Usage: scripts/ci-soft-fail.sh "<label>" <command> [args...]
set -uo pipefail
label="$1"
shift
"$@"
status=$?
if [ "$status" -ne 0 ]; then
  echo "::warning title=${label}::${label} failed with exit code ${status}; deploy kept green (external service, best effort). See the step log."
  if [ -n "${GITHUB_STEP_SUMMARY:-}" ]; then
    echo "- ⚠️ ${label}: failed with exit code ${status} (non-blocking external service). Check the step log and retry manually if needed." >> "$GITHUB_STEP_SUMMARY"
  fi
fi
exit 0
