import { readdirSync, readFileSync, existsSync } from 'fs';
import path from 'path';
import type { AnswersArchiveItem, AnswersDiveDay } from './types';

export { previousUtcDate } from './format';

const DATA_DIR = path.join(process.cwd(), 'data', 'krillion-answers-seo');

function isDiveDayShape(value: unknown): value is AnswersDiveDay {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.date === 'string' &&
    typeof v.diveNumber === 'number' &&
    typeof v.updatedAt === 'string' &&
    Array.isArray(v.prompts) &&
    typeof v.totals === 'object' &&
    v.totals !== null
  );
}

export function loadAnswersDay(date: string): AnswersDiveDay | null {
  const filePath = path.join(DATA_DIR, `${date}.json`);
  if (!existsSync(filePath)) return null;
  try {
    const raw = JSON.parse(readFileSync(filePath, 'utf8')) as unknown;
    if (!isDiveDayShape(raw)) return null;
    return raw;
  } catch {
    return null;
  }
}

/** Newest date first from available JSON files. */
export function listAnswersDates(): string[] {
  if (!existsSync(DATA_DIR)) return [];
  return readdirSync(DATA_DIR)
    .filter((name) => /^\d{4}-\d{2}-\d{2}\.json$/.test(name))
    .map((name) => name.replace(/\.json$/, ''))
    .sort((a, b) => b.localeCompare(a));
}

export function loadLatestAnswersDay(): AnswersDiveDay | null {
  const dates = listAnswersDates();
  if (dates.length === 0) return null;
  return loadAnswersDay(dates[0]);
}

export function loadAnswersArchive(): AnswersArchiveItem[] {
  return listAnswersDates()
    .map((date) => loadAnswersDay(date))
    .filter((day): day is AnswersDiveDay => day !== null)
    .map((day) => ({
      date: day.date,
      diveNumber: day.diveNumber,
      promptCount: day.totals.promptCount,
      answersIndexed: day.totals.answersIndexed,
      gems: day.prompts.map((p) => p.gem.label),
    }));
}

export function findPromptBySlug(day: AnswersDiveDay, slug: string) {
  return day.prompts.find((p) => p.slug === slug) ?? null;
}
