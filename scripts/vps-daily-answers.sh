#!/usr/bin/env bash
# Daily Krillion Answers SEO job for a VPS.
#
# 1) Requires data/krillion-answers-seo/YYYY-MM-DD.json already present
# 2) Runs Gemini enrich (hints + FAQ only)
# 3) Rebuilds/restarts Docker so the new day is live
#
# Setup:
#   chmod +x scripts/vps-daily-answers.sh
#   # put GEMINI_API_KEY in .env.local (or .env.production)
#   crontab -e
#   15 6 * * * /var/www/krillionpro/scripts/vps-daily-answers.sh >> /var/log/krillion-answers-daily.log 2>&1
#
# Optional env:
#   DATE=2026-12-11           # override UTC date
#   SKIP_REBUILD=1           # enrich only
#   APP_DIR=/path/to/repo    # override repo root
#   COMPOSE_CMD="docker compose"
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP_DIR="${APP_DIR:-$ROOT}"
cd "$APP_DIR"

DATE="${DATE:-$(date -u +%Y-%m-%d)}"
DAY_FILE="data/krillion-answers-seo/${DATE}.json"
COMPOSE_CMD="${COMPOSE_CMD:-docker compose}"
LOG_PREFIX="[vps-daily-answers ${DATE}]"

log() { echo "${LOG_PREFIX} $*"; }

if [[ ! -f "$DAY_FILE" ]]; then
  log "SKIP — missing ${DAY_FILE}. Add the day pack first, then re-run."
  exit 0
fi

# Load secrets for the enrich script (does not export into docker build unless compose env_file is set)
if [[ -f .env.local ]]; then
  set -a
  # shellcheck disable=SC1091
  source .env.local
  set +a
elif [[ -f .env.production ]]; then
  set -a
  # shellcheck disable=SC1091
  source .env.production
  set +a
fi

if [[ -z "${GEMINI_API_KEY:-}" || "${GEMINI_API_KEY}" == "MY_GEMINI_API_KEY" ]]; then
  log "ERROR — GEMINI_API_KEY missing. Put it in .env.local on the VPS."
  exit 1
fi

if ! command -v node >/dev/null 2>&1; then
  log "ERROR — node not found on host. Install Node 20+ or run enrich inside a Node container."
  exit 1
fi

log "Enriching ${DAY_FILE}"
node scripts/enrich-answers-seo-day.mjs "$DATE"

if [[ "${SKIP_REBUILD:-0}" == "1" ]]; then
  log "SKIP_REBUILD=1 — enrich done, not rebuilding Docker."
  exit 0
fi

if ! command -v docker >/dev/null 2>&1; then
  log "ERROR — docker not found; enrich finished but app was not rebuilt."
  exit 1
fi

log "Rebuilding and restarting container"
$COMPOSE_CMD build
$COMPOSE_CMD up -d

log "DONE — /krillion-answers-today should show ${DATE} after reload"
