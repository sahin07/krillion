import type { AnswersArchiveItem, AnswersDiveDay } from './types';
import {
  answersArchivePath,
  answersDayPath,
  answersTodayPath,
  answersYesterdayPath,
} from './urls';
import { formatShortDate, previousUtcDate } from './format';

export type AnswersProductPill = {
  id: string;
  label: string;
  href: string;
  active?: boolean;
};

/** Horizontal product pills in the site header on answers pages. */
export const ANSWERS_PRODUCT_PILLS: AnswersProductPill[] = [
  { id: 'dive', label: "Today's Dive", href: '/daily-challenge' },
  { id: 'hints', label: 'Daily Hints', href: '/guides/answers-today' },
  { id: 'gems', label: 'One in a Krillion', href: '/one-in-a-krillion' },
  { id: 'unlimited', label: 'Unlimited', href: '/unlimited-krillion' },
  { id: 'packs', label: 'Themed Packs', href: '/krillion-categories' },
  { id: 'prompts', label: 'Prompt Index', href: '/krillion-archive' },
  { id: 'wiki', label: 'Wiki', href: '/how-to-play-krillion' },
];

export type AnswersDateRailItem = {
  id: string;
  label: string;
  href: string;
  active?: boolean;
  sublabel?: string;
};

export type AnswersDateRailActive =
  | 'today'
  | 'yesterday'
  | 'archive'
  | { day: string };

/**
 * Date rail from the latest dive + **only dates that have JSON**
 * (avoids linking to 404 dated pages).
 */
export function buildAnswersDateRail(
  latest: AnswersDiveDay,
  active: AnswersDateRailActive = 'today',
  archive: AnswersArchiveItem[] = []
): AnswersDateRailItem[] {
  const byDate = new Map(archive.map((item) => [item.date, item]));
  const yesterday = previousUtcDate(latest.date);
  const yesterdayItem = byDate.get(yesterday);
  const activeDay = typeof active === 'object' ? active.day : null;

  const items: AnswersDateRailItem[] = [
    {
      id: 'today',
      label: 'Today',
      href: answersTodayPath(),
      active: active === 'today',
      sublabel: `#${latest.diveNumber}`,
    },
    {
      id: 'hints',
      label: 'Hints',
      href: '/guides/answers-today',
    },
  ];

  if (yesterdayItem) {
    items.push({
      id: 'yesterday',
      label: 'Yesterday',
      href: answersYesterdayPath(),
      active: active === 'yesterday' || activeDay === yesterday,
      sublabel: `#${yesterdayItem.diveNumber}`,
    });
  }

  // Older available days (skip latest + yesterday already shown), newest first
  const older = archive
    .filter((item) => item.date !== latest.date && item.date !== yesterday)
    .slice(0, 3);

  for (const item of older) {
    items.push({
      id: item.date,
      label: formatShortDate(item.date),
      href: answersDayPath(item.date),
      active: activeDay === item.date,
      sublabel: `#${item.diveNumber}`,
    });
  }

  items.push({
    id: 'archive',
    label: 'Archive',
    href: answersArchivePath(),
    active: active === 'archive',
  });

  return items;
}

export const ANSWERS_DISCOVER_LINKS = [
  { label: 'Play Daily Dive', href: '/daily-challenge' },
  { label: 'Unlimited practice', href: '/unlimited-krillion' },
  { label: 'Anti-spoiler hub', href: '/krillion-answers' },
] as const;
