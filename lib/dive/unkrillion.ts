import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import unkrillion1 from '@/data/dives/unkrillion-1.json';

const UNK_PACKS: DivePack[] = [unkrillion1 as DivePack];

export const UNK_PROMPT_COUNT = 7;
export const UNK_PROMPT_SECONDS = 45;

for (const pack of UNK_PACKS) {
  if (pack.prompts.length !== UNK_PROMPT_COUNT) {
    throw new Error(`Unkrillion pack ${pack.id} must have ${UNK_PROMPT_COUNT} prompts`);
  }
}

export const UNK_CONFIG = {
  promptsPerDive: UNK_PROMPT_COUNT,
  promptSeconds: UNK_PROMPT_SECONDS,
  label: 'Unkrillion',
} as const;

/** Unusual-answer tiers — curated banks (not live crowd counts) */
export const UNK_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Ordinary',
  too_clever: 'Unusual',
  schooler: 'Rare',
  rare: 'Very Rare',
  deep_cut: 'Extremely Rare',
  one_in_a_krillion: 'Unkrillion',
};

export function unkMeterFromTier(tier: TierId | null): number {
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

export type UnkRank = {
  id: string;
  title: string;
  blurb: string;
};

export function unkRankForRun(score: number, prompts = UNK_PROMPT_COUNT): UnkRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'Unkrillion Legend',
      blurb: 'Exceptional rarity champion — valid answers almost nobody reaches first.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'genius',
      title: 'Unusual Genius',
      blurb: 'Excellent rarity performance — you left the ordinary answers behind.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'finder',
      title: 'Rare Finder',
      blurb: 'You find unusual valid answers instead of the first obvious hit.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'curious',
      title: 'Curious Explorer',
      blurb: 'Developing creativity — keep balancing surprise with correctness.',
    };
  }
  return {
    id: 'ordinary',
    title: 'Ordinary Thinker',
    blurb: 'Beginner rank — skip the first ordinary answer next time.',
  };
}

export function getUnkrillionPack(id?: string): DivePack {
  if (id) return UNK_PACKS.find((p) => p.id === id) ?? UNK_PACKS[0];
  return UNK_PACKS[0];
}

export function getUnkrillionPackById(id: string): DivePack | null {
  return UNK_PACKS.find((p) => p.id === id) ?? null;
}

export function toUnkrillionPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: UNK_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
