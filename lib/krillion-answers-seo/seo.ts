import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-data';
import type { AnswersDiveDay, AnswersPrompt } from './types';
import {
  answersDayPath,
  answersPromptPath,
  answersTodayPath,
} from './urls';
import { formatLongDate } from './format';

export type AnswersSeoPageKind = 'today' | 'day';

export function buildAnswersSeoTitle(day: AnswersDiveDay): string {
  return `Krillion Answers Today (${formatLongDate(day.date)}) – Dive #${day.diveNumber} | ${SITE_CONFIG.name}`;
}

/** OG/Twitter title can omit the site suffix. */
export function buildAnswersSeoSocialTitle(day: AnswersDiveDay): string {
  return `Krillion Answers Today (${formatLongDate(day.date)}) – Dive #${day.diveNumber}`;
}

export function buildAnswersSeoDescription(day: AnswersDiveDay): string {
  const gems = day.prompts
    .slice(0, 3)
    .map((p) => p.gem.label)
    .filter(Boolean);
  const gemBit =
    gems.length > 0
      ? ` Featured 100-pt picks include ${gems.map((g) => `“${g}”`).join(', ')}.`
      : '';

  return `Krillion answers for ${formatLongDate(day.date)} — Dive #${day.diveNumber} with ${day.totals.promptCount} prompts, ${day.totals.answersIndexed.toLocaleString('en-US')} ranked answers across ${day.totals.tiersInPlay} rarity tiers, plus spoiler-style hints and a 100-pt cheat sheet.${gemBit}`;
}

export function buildAnswersSeoKeywords(day: AnswersDiveDay): string[] {
  const promptBits = day.prompts.flatMap((p) => {
    const base = p.prompt.toLowerCase();
    return [
      base,
      `${base} krillion`,
      `krillion ${base}`,
      p.gem?.label ? `${p.gem.label.toLowerCase()} krillion` : '',
    ].filter(Boolean);
  });

  const gemLabels = day.prompts
    .map((p) => p.gem?.label?.toLowerCase())
    .filter((label): label is string => Boolean(label));

  return [
    'krillion answers today',
    'krillion answers',
    `krillion dive ${day.diveNumber}`,
    'one in a krillion answers',
    'krillion 100 point answers',
    'daily krillion answers',
    'east asian food or drink krillion',
    'east asian food or drink',
    'east asian foods',
    'niche action movies',
    'action movies krillion',
    'types of suits krillion',
    'what is too clever in krillion',
    'krillion too clever',
    formatLongDate(day.date).toLowerCase(),
    ...gemLabels,
    ...promptBits,
  ];
}

/**
 * Next.js Metadata for the SEO answers product.
 * `today` keeps evergreen canonical; `day` uses the dated URL.
 */
export function buildAnswersSeoMetadata(
  day: AnswersDiveDay,
  kind: AnswersSeoPageKind = 'today'
): Metadata {
  const path = kind === 'today' ? answersTodayPath() : answersDayPath(day.date);
  const title = buildAnswersSeoTitle(day);
  const socialTitle = buildAnswersSeoSocialTitle(day);
  const description = buildAnswersSeoDescription(day);
  const absoluteUrl = `${SITE_CONFIG.url}${path}`;

  return {
    title,
    description,
    keywords: buildAnswersSeoKeywords(day),
    robots: { index: true, follow: true },
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: absoluteUrl,
      siteName: SITE_CONFIG.name,
      title: socialTitle,
      description,
      locale: 'en_US',
      publishedTime: day.updatedAt,
      modifiedTime: day.updatedAt,
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
    },
  };
}

export function buildAnswersPromptSeoMetadata(
  day: AnswersDiveDay,
  prompt: AnswersPrompt
): Metadata {
  const path = answersPromptPath(day.date, prompt.slug);
  const longDate = formatLongDate(day.date);
  const title = `${prompt.prompt} – Krillion Answers (${longDate}) | ${SITE_CONFIG.name}`;
  const socialTitle = `${prompt.prompt} – Krillion Answers (${longDate})`;
  const description = `All ${prompt.acceptedCount.toLocaleString('en-US')} accepted answers for “${prompt.prompt}” from Dive #${day.diveNumber} on ${longDate}, ranked across ${day.totals.tiersInPlay} rarity tiers with exact points. Featured 100-pt gem: “${prompt.gem.label}”.`;

  return {
    title,
    description,
    keywords: [
      prompt.prompt.toLowerCase(),
      'krillion answers',
      `dive ${day.diveNumber}`,
      prompt.gem.label.toLowerCase(),
      longDate.toLowerCase(),
    ],
    robots: { index: true, follow: true },
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: `${SITE_CONFIG.url}${path}`,
      siteName: SITE_CONFIG.name,
      title: socialTitle,
      description,
      locale: 'en_US',
      publishedTime: day.updatedAt,
      modifiedTime: day.updatedAt,
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
    },
  };
}
