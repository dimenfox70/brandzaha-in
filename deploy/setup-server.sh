#!/usr/bin/env bash
# One-time setup of brandzaha.in with automatic deploys (run as root on the VPS).
# Expects this repo cloned at $BASE/repo (default /var/www/brandzaha-in/repo). Example:
#   PORT=3020 bash /var/www/brandzaha-in/repo/deploy/setup-server.sh
#   PORT  port nginx forwards brandzaha.in to (required, must be free)
#   HOST  address to listen on (default 127.0.0.1: only nginx can reach it)
set -euo pipefail

main() {
  local base="${BASE:-/var/www/brandzaha-in}"
  local port="${PORT:?Set PORT to a free port, e.g. PORT=3020}"
  local host="${HOST:-127.0.0.1}"
  local node_bin units
  node_bin="$(dirname "$(command -v node)")"
  units="$base/repo/deploy"

  if ss -ltn "( sport = :$port )" | grep -q LISTEN; then
    echo "PROBLEM: port $port is already in use. Pick another, e.g. PORT=3021." >&2
    return 1
  fi

  mkdir -p "$base/releases" "$base/shared"
  touch "$base/shared/.env"
  chmod 600 "$base/shared/.env"

  for u in brandzaha-in.service brandzaha-in-deploy.service brandzaha-in-deploy.timer; do
    sed -e "s#__BASE__#$base#g" -e "s#__PORT__#$port#g" -e "s#__HOST__#$host#g" -e "s#__NODE_BIN__#$node_bin#g" "$units/$u" > "/etc/systemd/system/$u"
  done
  systemctl daemon-reload

  echo "== Building brandzaha.in =="
  BASE="$base" NO_RESTART=1 bash "$units/deploy.sh" --force
  [[ -e "$base/current/.next/BUILD_ID" ]] || { echo "PROBLEM: the build failed." >&2; return 1; }

  systemctl enable --now brandzaha-in.service brandzaha-in-deploy.timer
  local code=000
  for _ in $(seq 1 30); do
    code="$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:$port/" || true)"
    [[ "$code" == 200 ]] && break
    sleep 1
  done
  if [[ "$code" == 200 ]]; then
    echo "DONE: brandzaha.in app is running on port $port and updates itself from GitHub (branch main)."
  else
    echo "PROBLEM: the app did not answer (HTTP $code). See: journalctl -u brandzaha-in -n 50" >&2
    return 1
  fi
}

main "$@"
