import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import curryillion1 from '@/data/dives/curryillion-1.json';

const CURRY_PACKS: DivePack[] = [curryillion1 as DivePack];

export const CURRYILLION_PROMPT_COUNT = 7;
export const CURRYILLION_PROMPT_SECONDS = 45;

for (const pack of CURRY_PACKS) {
  if (pack.prompts.length !== CURRYILLION_PROMPT_COUNT) {
    throw new Error(`Curryillion pack ${pack.id} must have ${CURRYILLION_PROMPT_COUNT} prompts`);
  }
}

export const CURRYILLION_CONFIG = {
  promptsPerDive: CURRYILLION_PROMPT_COUNT,
  promptSeconds: CURRYILLION_PROMPT_SECONDS,
  label: 'Curryillion',
  lastVerified: '2026-12',
} as const;

/** Original scoring labels — rarity tiers for curry answers */
export const CURRYILLION_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Curry',
  too_clever: 'Unusual Dish',
  schooler: 'Rare Curry',
  rare: 'Very Rare Recipe',
  deep_cut: 'Ultra Rare Discovery',
  one_in_a_krillion: 'Curryillion Legend',
};

export function curryMeterFromTier(tier: TierId | null): number {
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

export type CurryillionRank = {
  id: string;
  title: string;
  blurb: string;
};

/** Final ranks by total score (7 rounds). */
export function curryillionRankForRun(score: number): CurryillionRank {
  if (score >= 400) {
    return {
      id: 'legend',
      title: 'Curryillion Legend',
      blurb: 'Top-shelf rarity — you found curries almost nobody else typed.',
    };
  }
  if (score >= 300) {
    return {
      id: 'chef',
      title: 'Master Chef',
      blurb: 'Excellent rarity — you looked past the butter-chicken default.',
    };
  }
  if (score >= 200) {
    return {
      id: 'hunter',
      title: 'Curry Hunter',
      blurb: 'Strong curry knowledge with uncommon valid picks.',
    };
  }
  if (score >= 100) {
    return {
      id: 'explorer',
      title: 'Spice Explorer',
      blurb: 'Getting familiar — keep hunting quieter regional dishes.',
    };
  }
  return {
    id: 'rookie',
    title: 'Curry Rookie',
    blurb: 'Beginner rank — skip the first obvious curry next time.',
  };
}

export function getCurryillionPack(id?: string): DivePack {
  if (id) return CURRY_PACKS.find((p) => p.id === id) ?? CURRY_PACKS[0];
  return CURRY_PACKS[0];
}

export function getCurryillionPackById(id: string): DivePack | null {
  return CURRY_PACKS.find((p) => p.id === id) ?? null;
}

export function toCurryillionPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: CURRYILLION_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
