#!/usr/bin/env bash
# Runs any Astro command with a usable Node binary.
#
#   ./scripts/dev.sh          -> dev server (http://localhost:4321)
#   ./scripts/dev.sh build    -> production build into dist/
#   ./scripts/dev.sh preview  -> preview the build
#   ./scripts/dev.sh check    -> type-check
set -euo pipefail
cd "$(dirname "$0")/.."

if [[ -z "${NODE_BIN:-}" ]]; then
  if [[ -x "./.tools/bin/node" ]]; then
    NODE_BIN="./.tools/bin/node"
  elif command -v node >/dev/null 2>&1; then
    NODE_BIN="node"
  else
    echo "Node.js bulunamadı. Node 22+ kurun veya NODE_BIN ortam değişkeniyle yol verin." >&2
    exit 1
  fi
fi

export ASTRO_TELEMETRY_DISABLED=1

cmd="${1:-dev}"
shift || true
exec "$NODE_BIN" node_modules/astro/bin/astro.mjs "$cmd" "$@"
