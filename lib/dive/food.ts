import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import food1 from '@/data/dives/food-1.json';

const FOOD_PACKS: DivePack[] = [food1 as DivePack];

export const FOOD_PROMPT_COUNT = 7;
export const FOOD_PROMPT_SECONDS = 45;

for (const pack of FOOD_PACKS) {
  if (pack.prompts.length !== FOOD_PROMPT_COUNT) {
    throw new Error(`Food pack ${pack.id} must have ${FOOD_PROMPT_COUNT} prompts`);
  }
}

export const FOOD_CONFIG = {
  promptsPerDive: FOOD_PROMPT_COUNT,
  promptSeconds: FOOD_PROMPT_SECONDS,
  label: 'Food Krillion',
} as const;

export const FOOD_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Bite',
  too_clever: 'Known Flavor',
  schooler: 'Uncommon Bite',
  rare: 'Rare Plate',
  deep_cut: 'Obscure Taste',
  one_in_a_krillion: 'Food Legend',
};

export function foodMeterFromTier(tier: TierId | null): number {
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

export type FoodRank = {
  id: string;
  title: string;
  blurb: string;
};

export function foodRankForRun(score: number, prompts = FOOD_PROMPT_COUNT): FoodRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'Food Legend',
      blurb: 'Highest rank — obscure tastes owned every round.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'chef',
      title: 'Head Chef',
      blurb: 'Expert run — uncommon plates and techniques carried you.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'sous',
      title: 'Sous Explorer',
      blurb: 'Advanced — you pushed past the menu’s first answers.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'prep',
      title: 'Curious Prep Cook',
      blurb: 'Intermediate — keep hunting more specific flavors.',
    };
  }
  return {
    id: 'rookie',
    title: 'Food Rookie',
    blurb: 'Beginner rank — try again and skip the first obvious bite.',
  };
}

export function getFoodPack(id?: string): DivePack {
  if (id) return FOOD_PACKS.find((p) => p.id === id) ?? FOOD_PACKS[0];
  return FOOD_PACKS[0];
}

export function getFoodPackById(id: string): DivePack | null {
  return FOOD_PACKS.find((p) => p.id === id) ?? null;
}

export function toFoodPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: FOOD_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
