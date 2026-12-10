/** Date / time formatters for SEO answers titles and freshness lines. */

const LONG_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

function parseUtcDateParts(date: string): { y: number; m: number; d: number } {
  const [y, m, d] = date.split('-').map(Number);
  return { y, m, d };
}

/** December 10, 2026 */
export function formatLongDate(date: string): string {
  const { y, m, d } = parseUtcDateParts(date);
  return `${LONG_MONTHS[m - 1]} ${d}, ${y}`;
}

/** Dec 10, 2026 */
export function formatShortDate(date: string): string {
  const { y, m, d } = parseUtcDateParts(date);
  return `${SHORT_MONTHS[m - 1]} ${d}, ${y}`;
}

/**
 * Updated Dec 10, 5:00 AM UTC
 * Uses the day's `updatedAt` ISO timestamp.
 */
export function formatUpdatedUtc(iso: string): string {
  const dt = new Date(iso);
  const month = SHORT_MONTHS[dt.getUTCMonth()];
  const day = dt.getUTCDate();
  let hours = dt.getUTCHours();
  const minutes = dt.getUTCMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  const mm = minutes.toString().padStart(2, '0');
  return `Updated ${month} ${day}, ${hours}:${mm} ${ampm} UTC`;
}

/** UTC calendar yesterday relative to a YYYY-MM-DD key. */
export function previousUtcDate(date: string): string {
  const { y, m, d } = parseUtcDateParts(date);
  const utc = new Date(Date.UTC(y, m - 1, d));
  utc.setUTCDate(utc.getUTCDate() - 1);
  return utc.toISOString().slice(0, 10);
}
