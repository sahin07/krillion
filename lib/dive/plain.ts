import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import plain1 from '@/data/dives/plain-1.json';

const PLN_PACKS: DivePack[] = [plain1 as DivePack];

export const PLN_PROMPT_COUNT = 7;
export const PLN_PROMPT_SECONDS = 30;

for (const pack of PLN_PACKS) {
  if (pack.prompts.length !== PLN_PROMPT_COUNT) {
    throw new Error(`Plain pack ${pack.id} must have ${PLN_PROMPT_COUNT} prompts`);
  }
}

export const PLAIN_CONFIG = {
  promptsPerDive: PLN_PROMPT_COUNT,
  promptSeconds: PLN_PROMPT_SECONDS,
  label: 'Plain Game',
} as const;

/** Classic ocean-style tiers — simple, no theme dressing */
export const PLN_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Plankton',
  too_clever: 'Too Clever',
  schooler: 'Schooler',
  rare: 'Rare',
  deep_cut: 'Deep Cut',
  one_in_a_krillion: 'One in a Krillion',
};

export function plnMeterFromTier(tier: TierId | null): number {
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

export function rareAnswerBonus(basePoints: number): number {
  if (basePoints >= 100) return 20;
  if (basePoints >= 80) return 15;
  if (basePoints >= 60) return 10;
  return 0;
}

export function streakBonus(streakLength: number): number {
  if (streakLength <= 1) return 0;
  if (streakLength === 2) return 5;
  if (streakLength === 3) return 10;
  if (streakLength === 4) return 15;
  return 20;
}

export type PlainRank = {
  id: string;
  title: string;
  blurb: string;
};

export function plainRankForRun(score: number, prompts = PLN_PROMPT_COUNT): PlainRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'One in a Krillion',
      blurb: 'Highest rank — plain prompts, elite discoveries.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'deep',
      title: 'Deep Diver',
      blurb: 'Excellent run — uncommon answers carried you.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'steady',
      title: 'Steady Player',
      blurb: 'Solid classic play — you pushed past the obvious picks.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'explorer',
      title: 'Shallow Explorer',
      blurb: 'Learning the format — keep hunting rarer valid answers.',
    };
  }
  return {
    id: 'rookie',
    title: 'Rookie',
    blurb: 'Beginner rank — skip the first obvious answer next time.',
  };
}

export function getPlainPack(id?: string): DivePack {
  if (id) return PLN_PACKS.find((p) => p.id === id) ?? PLN_PACKS[0];
  return PLN_PACKS[0];
}

export function getPlainPackById(id: string): DivePack | null {
  return PLN_PACKS.find((p) => p.id === id) ?? null;
}

export function toPlainPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: PLAIN_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
