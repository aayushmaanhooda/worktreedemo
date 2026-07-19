#!/usr/bin/env bash
#
# start.sh — run the Random Fortune app.
#
#   bash start.sh dev     Start backend (:8000) and frontend (:5173) together.
#
# Press Ctrl+C once to stop both.

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND="$ROOT/backend"
FRONTEND="$ROOT/frontend"

CMD="${1:-dev}"

if [[ "$CMD" != "dev" ]]; then
  echo "Usage: bash start.sh dev"
  exit 1
fi

# --- backend setup ---------------------------------------------------------
if [[ ! -d "$BACKEND/.venv" ]]; then
  echo "==> Creating Python virtualenv..."
  python3 -m venv "$BACKEND/.venv"
fi
echo "==> Installing backend deps..."
"$BACKEND/.venv/bin/pip" install -q -r "$BACKEND/requirements.txt"

# --- frontend setup --------------------------------------------------------
if [[ ! -d "$FRONTEND/node_modules" ]]; then
  echo "==> Installing frontend deps..."
  (cd "$FRONTEND" && npm install)
fi

# --- run both, clean up on exit -------------------------------------------
pids=()
cleanup() {
  echo ""
  echo "==> Shutting down..."
  for pid in "${pids[@]}"; do
    kill "$pid" 2>/dev/null || true
  done
  wait 2>/dev/null || true
}
trap cleanup EXIT INT TERM

echo "==> Starting backend on http://localhost:8000"
(cd "$BACKEND" && exec .venv/bin/uvicorn main:app --reload --port 8000) &
pids+=($!)

echo "==> Starting frontend on http://localhost:5173"
(cd "$FRONTEND" && exec npm run dev) &
pids+=($!)

echo ""
echo "==> Both servers running. Press Ctrl+C to stop."

# Block until Ctrl+C (or both servers exit); then cleanup runs via trap.
wait
