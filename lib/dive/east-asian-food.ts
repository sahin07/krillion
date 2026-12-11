import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import eastAsianFood1 from '@/data/dives/east-asian-food-1.json';

const EAF_PACKS: DivePack[] = [eastAsianFood1 as DivePack];

export const EAF_PROMPT_COUNT = 7;
export const EAF_PROMPT_SECONDS = 45;

for (const pack of EAF_PACKS) {
  if (pack.prompts.length !== EAF_PROMPT_COUNT) {
    throw new Error(`East Asian Food pack ${pack.id} must have ${EAF_PROMPT_COUNT} prompts`);
  }
}

export const EAF_CONFIG = {
  promptsPerDive: EAF_PROMPT_COUNT,
  promptSeconds: EAF_PROMPT_SECONDS,
  label: 'East Asian Food Krillion',
} as const;

export const EAF_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Bite',
  too_clever: 'Known Flavor',
  schooler: 'Uncommon Bite',
  rare: 'Rare Plate',
  deep_cut: 'Obscure Taste',
  one_in_a_krillion: 'Kitchen Legend',
};

export function eafMeterFromTier(tier: TierId | null): number {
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

export type EafRank = {
  id: string;
  title: string;
  blurb: string;
};

export function eafRankForRun(score: number, prompts = EAF_PROMPT_COUNT): EafRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'Kitchen Legend',
      blurb: 'Highest rank — obscure East Asian plates owned every round.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'chef',
      title: 'Regional Chef',
      blurb: 'Expert run — uncommon Japanese, Korean, Chinese, and Taiwanese bites carried you.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'sous',
      title: 'Market Explorer',
      blurb: 'Advanced — you pushed past the first obvious dish names.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'prep',
      title: 'Curious Eater',
      blurb: 'Intermediate — keep hunting more specific regional flavors.',
    };
  }
  return {
    id: 'rookie',
    title: 'Food Rookie',
    blurb: 'Beginner rank — try again and skip the first obvious bite.',
  };
}

export function getEastAsianFoodPack(id?: string): DivePack {
  if (id) return EAF_PACKS.find((p) => p.id === id) ?? EAF_PACKS[0];
  return EAF_PACKS[0];
}

export function getEastAsianFoodPackById(id: string): DivePack | null {
  return EAF_PACKS.find((p) => p.id === id) ?? null;
}

export function toEastAsianFoodPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: EAF_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
