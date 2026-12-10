/**
 * URL helpers for the SEO answers product.
 * Reference shape from minutecryptic.today — our base is /krillion-answers-today
 * so it never collides with the anti-spoiler hub at /krillion-answers.
 */

export const ANSWERS_SEO_BASE = '/krillion-answers-today';

export function answersTodayPath(): string {
  return ANSWERS_SEO_BASE;
}

export function answersArchivePath(): string {
  return `${ANSWERS_SEO_BASE}/archive`;
}

export function answersYesterdayPath(): string {
  return `${ANSWERS_SEO_BASE}/yesterday`;
}

/** /krillion-answers-today/YYYY-MM-DD */
export function answersDayPath(date: string): string {
  return `${ANSWERS_SEO_BASE}/${date}`;
}

/** /krillion-answers-today/YYYY-MM-DD-{prompt-slug} */
export function answersPromptPath(date: string, promptSlug: string): string {
  return `${ANSWERS_SEO_BASE}/${date}-${promptSlug}`;
}

export function answersPromptAnchorId(index: number): string {
  return `krillion-prompt-${index}`;
}

export function answersBestPicksAnchorId(): string {
  return 'best-picks';
}

export function answersPromptNavAnchorId(): string {
  return 'prompt-navigation';
}

/** Slugify prompt text the same way child URLs need: lowercase, hyphenated. */
export function slugifyPrompt(prompt: string): string {
  return prompt
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

/**
 * Parse a path segment after /krillion-answers-today/
 * - "" | undefined → today
 * - "archive" → archive
 * - "yesterday" → yesterday
 * - "YYYY-MM-DD" → day
 * - "YYYY-MM-DD-slug..." → prompt child
 */
export function parseAnswersSeoSegment(segment?: string): {
  kind: 'today' | 'archive' | 'yesterday' | 'day' | 'prompt';
  date?: string;
  promptSlug?: string;
} {
  if (!segment) return { kind: 'today' };
  if (segment === 'archive') return { kind: 'archive' };
  if (segment === 'yesterday') return { kind: 'yesterday' };

  const dayOnly = /^\d{4}-\d{2}-\d{2}$/;
  if (dayOnly.test(segment)) return { kind: 'day', date: segment };

  const promptMatch = segment.match(/^(\d{4}-\d{2}-\d{2})-(.+)$/);
  if (promptMatch) {
    return { kind: 'prompt', date: promptMatch[1], promptSlug: promptMatch[2] };
  }

  return { kind: 'today' };
}
