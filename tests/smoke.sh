#!/usr/bin/env bash
# Post-deployment smoke tests. Run against any deployed environment:
#   BASE_URL=https://staging.example.com ./tests/smoke.sh
set -euo pipefail

BASE_URL="${BASE_URL:-http://localhost:3000}"

check() {
  if curl -fsS --max-time 10 "$1" >/dev/null; then
    echo "ok   $1"
  else
    echo "FAIL $1"
    exit 1
  fi
}

check "$BASE_URL/health"

if ! curl -fsS --max-time 10 "$BASE_URL/api/events" | grep -q '"count"'; then
  echo "FAIL $BASE_URL/api/events (unexpected payload)"
  exit 1
fi
echo "ok   $BASE_URL/api/events"

check "$BASE_URL/api/events/1"

echo "Smoke tests passed for $BASE_URL"
