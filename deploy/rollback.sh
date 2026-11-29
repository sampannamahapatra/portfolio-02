#!/usr/bin/env bash
#
# Points `current` at the previous release and reloads PM2. Run by deploy.sh when
# the health check fails, or by hand after a bad release (as samapp).
set -euo pipefail

ROOT=/var/www/sam
CURRENT="$(readlink -f "$ROOT/current")"
PREVIOUS="$(ls -1dt "$ROOT"/releases/* | grep -v "^$CURRENT$" | head -n 1 || true)"
[ -n "$PREVIOUS" ] || { echo "No previous release to roll back to." >&2; exit 1; }

echo "==> Rolling back to $(basename "$PREVIOUS")"
ln -sfn "$PREVIOUS" "$ROOT/current.tmp"
mv -Tf "$ROOT/current.tmp" "$ROOT/current"
pm2 reload "$ROOT/shared/ecosystem.config.cjs" --update-env
echo "Rolled back."
