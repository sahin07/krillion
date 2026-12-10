#!/usr/bin/env bash
# Daily Krillion Answers SEO job for a VPS.
#
# 1) If today's JSON is missing → Gemini creates a fallback day pack
# 2) Gemini enriches hints + FAQ (safe no-op if already good)
# 3) Rebuilds/restarts Docker so the new day is live
#
# You can replace any gemini-fallback JSON later with real Dive data.
#
# Setup:
#   chmod +x scripts/vps-daily-answers.sh scripts/install-vps-daily-cron.sh
#   ./scripts/install-vps-daily-cron.sh
#
# Optional env:
#   DATE=2026-12-11
#   SKIP_REBUILD=1
#   SKIP_GENERATE=1
#   APP_DIR=/opt/krillionpro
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

# Load secrets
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
  log "ERROR — node not found on host. Install Node 20+."
  exit 1
fi

# Ensure Gemini SDK is available on the host for scripts
if [[ ! -d node_modules/@google/genai ]]; then
  log "Installing npm dependencies for host scripts…"
  npm ci --omit=dev
fi

if [[ ! -f "$DAY_FILE" ]]; then
  if [[ "${SKIP_GENERATE:-0}" == "1" ]]; then
    log "SKIP — missing ${DAY_FILE} and SKIP_GENERATE=1"
    exit 0
  fi
  log "No day file — generating Gemini fallback pack"
  node scripts/generate-answers-seo-day.mjs "$DATE"
else
  log "Day file exists — ${DAY_FILE}"
fi

if [[ ! -f "$DAY_FILE" ]]; then
  log "ERROR — day file still missing after generate"
  exit 1
fi

log "Enriching hints/FAQ"
node scripts/enrich-answers-seo-day.mjs "$DATE"

if [[ "${SKIP_REBUILD:-0}" == "1" ]]; then
  log "SKIP_REBUILD=1 — generate/enrich done, not rebuilding Docker."
  exit 0
fi

if ! command -v docker >/dev/null 2>&1; then
  log "ERROR — docker not found; content ready but app was not rebuilt."
  exit 1
fi

log "Rebuilding and restarting container"
$COMPOSE_CMD build
$COMPOSE_CMD up -d

log "DONE — /krillion-answers-today should show ${DATE} after reload"
