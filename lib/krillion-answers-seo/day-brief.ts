import { formatLongDate } from '@/lib/krillion-answers-seo/format';
import type {
  AnswersDayBrief,
  AnswersDiveDay,
  AnswersPrompt,
} from '@/lib/krillion-answers-seo/types';

/** Resolve hand-written brief or synthesize a unique one from dive data. */
export function resolveDayBrief(day: AnswersDiveDay): AnswersDayBrief {
  if (
    day.dayBrief?.headline?.trim() &&
    Array.isArray(day.dayBrief.paragraphs) &&
    day.dayBrief.paragraphs.some((p) => p.trim())
  ) {
    return day.dayBrief;
  }
  return buildDayBriefFromPrompts(day);
}

/**
 * Deterministic unique board intro from prompts, gems, and traps.
 * Used when day JSON has no hand-written dayBrief.
 */
export function buildDayBriefFromPrompts(day: AnswersDiveDay): AnswersDayBrief {
  const longDate = formatLongDate(day.date);
  const topics = day.prompts.map((p) => summarizeTopic(p.prompt));
  const gemLabels = day.prompts.map((p) => p.gem.label).filter(Boolean);
  const traps = day.prompts
    .map((p) => p.commonTrap?.label)
    .filter((label): label is string => Boolean(label));

  const topicList =
    topics.length <= 3
      ? topics.join(', ')
      : `${topics.slice(0, 3).join(', ')}, and ${topics.length - 3} more`;

  const gemSample = gemLabels.slice(0, 3).map((g) => `“${g}”`).join(', ');
  const trapSample = traps.slice(0, 3).map((t) => `“${t}”`).join(', ');

  const paragraphs = [
    `Dive #${day.diveNumber} on ${longDate} spans ${day.totals.promptCount} prompts covering ${topicList}. The sheet indexes ${day.totals.answersIndexed.toLocaleString('en-US')} accepted labels across ${day.totals.tiersInPlay} rarity tiers, with ${day.totals.gems} featured One in a Krillion gems.`,
    gemSample
      ? `The 100-pt line includes ${gemSample}${gemLabels.length > 3 ? ', among others' : ''}. Those picks sit far from first-reflex answers — use progressive hints if you want a nudge before opening the full tier lists.`
      : `Each prompt carries a 100-pt One in a Krillion gem. Open the cheat sheet after you have exhausted your own ideas.`,
    trapSample
      ? `Shallow traps to watch on this board include ${trapSample}. Those labels still land, but they keep your diver near the surface while rarer tiers dig depth.`
      : `Skip the first household answer on every prompt — Plankton and Too Clever sit shallow even when they feel clever.`,
  ];

  return {
    headline: `What makes Dive #${day.diveNumber} unique`,
    paragraphs,
  };
}

/** Short unique “About this prompt” editorial for prompt child pages. */
export function buildPromptEditorial(
  day: AnswersDiveDay,
  prompt: AnswersPrompt
): {
  headline: string;
  paragraphs: string[];
} {
  const longDate = formatLongDate(day.date);
  const siblings = day.prompts
    .filter((p) => p.index !== prompt.index)
    .map((p) => summarizeTopic(p.prompt))
    .slice(0, 3);

  const hintSteer = prompt.hints
    .map((h, i) => `Hint ${i + 1} (${h.title.toLowerCase()}): ${trimSentence(h.body)}`)
    .join(' ');

  const paragraphs: string[] = [
    `On ${longDate} (Dive #${day.diveNumber}), prompt ${prompt.index} asks: “${prompt.prompt}.” This page lists all ${prompt.acceptedCount.toLocaleString('en-US')} accepted answers across the rarity ladder, with “${prompt.gem.label}” as the featured 100-pt gem.`,
  ];

  if (prompt.gem.note) {
    paragraphs.push(
      `Why “${prompt.gem.label}” sits at One in a Krillion: ${prompt.gem.note}`
    );
  } else {
    paragraphs.push(
      `“${prompt.gem.label}” is the featured 100-pt pick for this prompt — almost no player finds it on the first pass.`
    );
  }

  if (prompt.commonTrap) {
    paragraphs.push(
      `The common shallow trap is “${prompt.commonTrap.label}” (${prompt.commonTrap.points} pts, ${formatTierWord(prompt.commonTrap.tier)}). Valid, but it will not push depth the way Rare through One in a Krillion picks do.`
    );
  }

  paragraphs.push(
    `How the progressive hints steer you — ${hintSteer}`
  );

  if (siblings.length > 0) {
    paragraphs.push(
      `Elsewhere on Dive #${day.diveNumber} you’ll also see prompts about ${siblings.join(', ')}. Each has its own gem and trap profile on the full day sheet.`
    );
  }

  return {
    headline: 'About this prompt',
    paragraphs,
  };
}

function summarizeTopic(prompt: string): string {
  return prompt
    .replace(/^name\s+(an?|the|some|one)\s+/i, '')
    .replace(/^name\s+/i, '')
    .replace(/\s*\([^)]*\)\s*/g, ' ')
    .replace(/\?+$/, '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .slice(0, 72);
}

function trimSentence(body: string): string {
  const cleaned = body.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= 140) return cleaned;
  return `${cleaned.slice(0, 137).trim()}…`;
}

function formatTierWord(tier: string): string {
  return tier.replace(/_/g, ' ');
}
