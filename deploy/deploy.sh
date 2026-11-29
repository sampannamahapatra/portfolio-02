#!/usr/bin/env bash
#
# Installs a release from a source tarball and switches to it. Run as samapp:
#   deploy.sh /path/to/portfolio-<sha>.tgz
# Builds in a new releases/<stamp> folder, swaps `current`, reloads PM2 and
# rolls back by itself if the health check fails.
set -euo pipefail

ROOT=/var/www/sam
PORT=3210
TARBALL="${1:?usage: deploy.sh <source tarball>}"
STAMP="$(date -u +%Y%m%d%H%M%S)"
RELEASE="$ROOT/releases/$STAMP"
log() { echo "[$(date -u +%FT%TZ)] $*" | tee -a "$ROOT/shared/deploy.log"; }

log "start $STAMP from $(basename "$TARBALL")"
mkdir -p "$RELEASE"
tar xzf "$TARBALL" -C "$RELEASE"

cd "$RELEASE"
# Low priority and a memory cap, so the other sites on this server stay responsive while it builds.
nice -n 15 npm ci --no-audit --no-fund
NEXT_TELEMETRY_DISABLED=1 NODE_OPTIONS=--max-old-space-size=1280 nice -n 15 npx next build

ln -sfn "$RELEASE" "$ROOT/current.tmp"
mv -Tf "$ROOT/current.tmp" "$ROOT/current"
pm2 startOrReload "$ROOT/shared/ecosystem.config.cjs" --update-env
pm2 save

for _ in $(seq 1 30); do
  if curl -fsS -o /dev/null "http://127.0.0.1:$PORT/"; then
    log "healthy: $STAMP is live"
    ls -1dt "$ROOT"/releases/* | tail -n +4 | xargs -r rm -rf
    exit 0
  fi
  sleep 2
done
log "health check failed for $STAMP, rolling back"
"$ROOT/shared/rollback.sh"
exit 1
