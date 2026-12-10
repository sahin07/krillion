import type { DivePack, DivePrompt, PublicDivePack, TierId } from '@/lib/dive/types';
import { utcDateKey, utcDayIndex } from '@/lib/dive/daily';
import bankJson from '@/data/dives/variant-daily-bank.json';

export { utcDateKey, utcDayIndex };

export const VDG_PROMPT_SECONDS = 45;
export const VDG_PROMPTS_PER_DAY = 1;
export const VDG_ARCHIVE_DAYS = 45;

type BankPrompt = {
  id: string;
  category: string;
  prompt: string;
  answers: DivePrompt['answers'];
};

type BankFile = {
  title: string;
  prompts: BankPrompt[];
};

const BANK = bankJson as BankFile;

if (!BANK.prompts.length) {
  throw new Error('Variant Daily bank must include at least one prompt');
}

export const VARIANT_DAILY_CONFIG = {
  promptsPerDive: VDG_PROMPTS_PER_DAY,
  promptSeconds: VDG_PROMPT_SECONDS,
  label: 'Variant Daily Game',
  lastVerified: '2026-12',
} as const;

/** Brief rarity tiers — mapped onto shared TierId */
export const VDG_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Answer',
  too_clever: 'Unusual Answer',
  schooler: 'Rare Answer',
  rare: 'Very Rare Answer',
  deep_cut: 'Ultra Rare Answer',
  one_in_a_krillion: 'Variant Legend',
};

export function vdgMeterFromTier(tier: TierId | null): number {
  if (!tier) return 0;
  const order: TierId[] = [
    'plankton',
    'too_clever',
    'schooler',
    'rare',
    'deep_cut',
    'one_in_a_krillion',
  ];
  return (order.indexOf(tier) + 1) / order.length;
}

export type VariantDailyRank = {
  id: string;
  title: string;
  blurb: string;
};

/** Single-prompt ranks from brief */
export function variantDailyRankForScore(score: number): VariantDailyRank {
  if (score >= 100) {
    return {
      id: 'legend',
      title: 'Variant Legend',
      blurb: 'Top-level rarity — almost nobody else landed this.',
    };
  }
  if (score >= 60) {
    return {
      id: 'master',
      title: 'Variant Master',
      blurb: 'High-scoring day — uncommon and valid.',
    };
  }
  if (score >= 40) {
    return {
      id: 'finder',
      title: 'Rare Finder',
      blurb: 'Finding uncommon answers — keep thinking sideways.',
    };
  }
  if (score >= 20) {
    return {
      id: 'curious',
      title: 'Curious Thinker',
      blurb: 'Exploring unusual answers — skip the first obvious pick next time.',
    };
  }
  return {
    id: 'beginner',
    title: 'Daily Beginner',
    blurb: 'Starting player — a valid rare answer is waiting tomorrow.',
  };
}

function packIdForIndex(idx: number): string {
  return `variant-daily-${idx + 1}`;
}

function buildPack(idx: number): DivePack & { category: string } {
  const entry = BANK.prompts[idx];
  return {
    id: packIdForIndex(idx),
    title: `${BANK.title} · ${entry.category}`,
    diveNumber: idx + 1,
    category: entry.category,
    prompts: [
      {
        id: entry.id,
        prompt: entry.prompt,
        answers: entry.answers,
      },
    ],
  };
}

const PACKS: Array<DivePack & { category: string }> = BANK.prompts.map((_, i) => buildPack(i));

for (const pack of PACKS) {
  if (pack.prompts.length !== VDG_PROMPTS_PER_DAY) {
    throw new Error(`Variant Daily pack ${pack.id} must have ${VDG_PROMPTS_PER_DAY} prompt`);
  }
}

export function getVariantDailyIndexForDate(d = new Date()): number {
  return ((utcDayIndex(d) % PACKS.length) + PACKS.length) % PACKS.length;
}

export function getVariantDailyPackForDate(d = new Date()): DivePack & { category: string } {
  return PACKS[getVariantDailyIndexForDate(d)];
}

export function getVariantDailyPackById(id: string): DivePack | null {
  return PACKS.find((p) => p.id === id) ?? null;
}

export function listVariantDailyPacks(): Array<DivePack & { category: string }> {
  return PACKS;
}

export function toVariantDailyPublicPack(
  pack: DivePack & { category?: string },
  extras?: { date?: string }
): PublicDivePack & { category?: string } {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    date: extras?.date,
    promptSeconds: VARIANT_DAILY_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
    category: pack.category,
  };
}

/** Milliseconds until next UTC midnight */
export function msUntilNextUtcMidnight(from = new Date()): number {
  const next = Date.UTC(
    from.getUTCFullYear(),
    from.getUTCMonth(),
    from.getUTCDate() + 1,
    0,
    0,
    0,
    0
  );
  return Math.max(0, next - from.getTime());
}

export function formatCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export type VariantDailyArchiveItem = {
  date: string;
  diveNumber: number;
  title: string;
  category: string;
  packId: string;
  isToday: boolean;
};

/**
 * Recent archive metadata only — no prompts or answers.
 */
export function listVariantDailyArchiveItems(
  days = VDG_ARCHIVE_DAYS,
  from = new Date()
): { today: string; items: VariantDailyArchiveItem[] } {
  const todayKey = utcDateKey(from);
  const items: VariantDailyArchiveItem[] = [];

  for (let i = 0; i < days; i++) {
    const d = new Date(from);
    d.setUTCDate(d.getUTCDate() - i);
    const date = utcDateKey(d);
    const pack = getVariantDailyPackForDate(d);
    items.push({
      date,
      diveNumber: pack.diveNumber,
      title: pack.title,
      category: pack.category,
      packId: pack.id,
      isToday: date === todayKey,
    });
  }

  return { today: todayKey, items };
}
