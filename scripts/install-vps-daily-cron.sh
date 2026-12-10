#!/usr/bin/env bash
# Install the daily Answers SEO cron job on this VPS.
# Run once:
#   chmod +x scripts/install-vps-daily-cron.sh
#   ./scripts/install-vps-daily-cron.sh
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
JOB_SCRIPT="${ROOT}/scripts/vps-daily-answers.sh"
LOG_FILE="${LOG_FILE:-/var/log/krillion-answers-daily.log}"
# 06:15 UTC daily
CRON_EXPR="${CRON_EXPR:-15 6 * * *}"
CRON_LINE="${CRON_EXPR} ${JOB_SCRIPT} >> ${LOG_FILE} 2>&1"

if [[ ! -f "$JOB_SCRIPT" ]]; then
  echo "Missing ${JOB_SCRIPT}"
  exit 1
fi

chmod +x "$JOB_SCRIPT" "${ROOT}/scripts/install-vps-daily-cron.sh"

touch "$LOG_FILE" 2>/dev/null || {
  echo "Cannot write ${LOG_FILE}. Run as root or set LOG_FILE to a writable path."
  exit 1
}

EXISTING="$(crontab -l 2>/dev/null || true)"
FILTERED="$(printf '%s\n' "$EXISTING" | grep -v 'scripts/vps-daily-answers.sh' || true)"
{
  printf '%s\n' "$FILTERED"
  printf '%s\n' "$CRON_LINE"
} | sed '/^$/d' | crontab -

echo "Installed cron:"
echo "  ${CRON_LINE}"
echo
echo "Current crontab:"
crontab -l
echo
echo "Note: cron still needs data/krillion-answers-seo/YYYY-MM-DD.json each day."
