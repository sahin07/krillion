import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import tooClever1 from '@/data/dives/too-clever-1.json';

const TCK_PACKS: DivePack[] = [tooClever1 as DivePack];

export const TCK_PROMPT_COUNT = 7;
export const TCK_PROMPT_SECONDS = 45;

for (const pack of TCK_PACKS) {
  if (pack.prompts.length !== TCK_PROMPT_COUNT) {
    throw new Error(`Too Clever pack ${pack.id} must have ${TCK_PROMPT_COUNT} prompts`);
  }
}

export const TCK_CONFIG = {
  promptsPerDive: TCK_PROMPT_COUNT,
  promptSeconds: TCK_PROMPT_SECONDS,
  label: 'Too Clever Krillion',
} as const;

/** Clever-thinking tiers — curated banks (not live crowd counts) */
export const TCK_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Thinker',
  too_clever: 'Clever Answer',
  schooler: 'Unusual Insight',
  rare: 'Rare Genius',
  deep_cut: 'Brilliant Discovery',
  one_in_a_krillion: 'Too Clever',
};

export function tckMeterFromTier(tier: TierId | null): number {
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

/** Cleverness streak — consecutive valid hits */
export function streakBonus(streakLength: number): number {
  if (streakLength <= 1) return 0;
  if (streakLength === 2) return 5;
  if (streakLength === 3) return 10;
  if (streakLength === 4) return 15;
  return 20;
}

export type TckRank = {
  id: string;
  title: string;
  blurb: string;
};

/** Final rank from total score (brief bands). */
export function tckRankForRun(score: number): TckRank {
  if (score >= 400) {
    return {
      id: 'legend',
      title: 'Too Clever Legend',
      blurb: 'Lateral thinking owned the dive — uncommon valid answers at the top of the bank.',
    };
  }
  if (score >= 300) {
    return {
      id: 'genius',
      title: 'Genius Mind',
      blurb: 'Sharp creative solves across the seven rounds — keep digging past the first clever hit.',
    };
  }
  if (score >= 200) {
    return {
      id: 'strategist',
      title: 'Sharp Strategist',
      blurb: 'Solid lateral thinking — you found valid angles others often miss.',
    };
  }
  if (score >= 100) {
    return {
      id: 'clever',
      title: 'Clever Thinker',
      blurb: 'You are thinking sideways — push for rarer valid interpretations next run.',
    };
  }
  return {
    id: 'curious',
    title: 'Curious Mind',
    blurb: 'Beginner rank — skip the first obvious solve and hunt a second valid angle.',
  };
}

export function getTckPack(id?: string): DivePack {
  if (id) return TCK_PACKS.find((p) => p.id === id) ?? TCK_PACKS[0];
  return TCK_PACKS[0];
}

export function getTckPackById(id: string): DivePack | null {
  return TCK_PACKS.find((p) => p.id === id) ?? null;
}

export function toTckPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: TCK_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
