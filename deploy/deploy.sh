#!/usr/bin/env bash
# brandzaha.in auto-deploy. Builds the newest commit of the main branch into its own
# release folder and only then switches the live site to it, so a failed build
# never takes the site down. Run every 2 minutes by brandzaha-in-deploy.timer;
# safe to run by hand: `bash deploy.sh --force` rebuilds even if nothing changed.
#
# Layout under BASE (default /var/www/brandzaha-in):
#   repo/            git clone, used to fetch from GitHub
#   releases/<sha>/  one folder per deployed commit (newest 3 kept)
#   current ->       symlink to the live release (brandzaha-in.service runs here)
#   shared/.env      production env vars (none needed yet)
set -euo pipefail

main() {
  local base="${BASE:-/var/www/brandzaha-in}"
  local branch="${BRANCH:-main}"
  local service="${SERVICE:-brandzaha-in}"
  local force="${1:-}"

  exec 9>"$base/.deploy.lock"
  flock -n 9 || { echo "Another deploy is already running."; return 0; }

  git -C "$base/repo" fetch --quiet origin "$branch"
  git -C "$base/repo" reset --quiet --hard "origin/$branch"
  local sha live
  sha="$(git -C "$base/repo" rev-parse HEAD)"
  live="$(basename "$(readlink -f "$base/current" 2>/dev/null || echo none)")"

  if [[ "$force" != "--force" ]]; then
    [[ "$sha" == "$live" ]] && return 0
    [[ -e "$base/releases/$sha.failed" ]] && return 0   # don't retry a broken commit every 2 minutes
  fi

  echo "Deploying ${sha:0:7} (live: ${live:0:7})"
  local rel="$base/releases/$sha"
  rm -rf "$rel" "$rel.failed"
  mkdir -p "$rel"
  git -C "$base/repo" archive "$sha" | tar -x -C "$rel"
  [[ -f "$base/shared/.env" ]] && ln -sf "$base/shared/.env" "$rel/.env.production.local"

  # Reuse the live node_modules (hard links, no extra disk) when dependencies are unchanged.
  if [[ -d "$base/current/node_modules" ]] && cmp -s "$base/current/package-lock.json" "$rel/package-lock.json"; then
    cp -al "$base/current/node_modules" "$rel/node_modules"
  else
    (cd "$rel" && npm ci --no-audit --no-fund)
  fi

  if ! (cd "$rel" && npm run build); then
    echo "Build of ${sha:0:7} failed. The live site was not changed." >&2
    rm -rf "$rel"
    touch "$rel.failed"
    return 1
  fi

  ln -sfn "$rel" "$base/current.new"
  mv -Tf "$base/current.new" "$base/current"
  [[ "${NO_RESTART:-}" == 1 ]] || systemctl restart "$service"
  echo "Live: ${sha:0:7}"

  # Keep the three newest releases.
  ls -1dt "$base"/releases/*/ | tail -n +4 | xargs -r rm -rf
}

main "$@"
