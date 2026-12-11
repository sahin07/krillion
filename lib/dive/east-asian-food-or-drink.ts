import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import eastAsianFoodOrDrink1 from '@/data/dives/east-asian-food-or-drink-1.json';

const EAFD_PACKS: DivePack[] = [eastAsianFoodOrDrink1 as DivePack];

export const EAFD_PROMPT_COUNT = 7;
export const EAFD_PROMPT_SECONDS = 45;

for (const pack of EAFD_PACKS) {
  if (pack.prompts.length !== EAFD_PROMPT_COUNT) {
    throw new Error(
      `East Asian Food or Drink pack ${pack.id} must have ${EAFD_PROMPT_COUNT} prompts`
    );
  }
}

export const EAFD_CONFIG = {
  promptsPerDive: EAFD_PROMPT_COUNT,
  promptSeconds: EAFD_PROMPT_SECONDS,
  label: 'East Asian Food or Drink Krillion',
} as const;

/** Guide tiers: Common → Legendary (curated bank points; aliases validated server-side). */
export const EAFD_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common',
  too_clever: 'Unusual',
  schooler: 'Rare',
  rare: 'Very Rare',
  deep_cut: 'Ultra Rare',
  one_in_a_krillion: 'Legendary',
};

export function eafdMeterFromTier(tier: TierId | null): number {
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

export type EafdRank = {
  id: string;
  title: string;
  blurb: string;
};

/** Total-score ranks from the page guide (tested against typical 7-round runs). */
export function eafdRankForRun(score: number, _prompts = EAFD_PROMPT_COUNT): EafdRank {
  if (score >= 400) {
    return {
      id: 'legend',
      title: 'East Asian Food Legend',
      blurb: 'Top rank — uncommon foods and drinks owned the whole dive.',
    };
  }
  if (score >= 300) {
    return {
      id: 'master',
      title: 'East Asian Food Master',
      blurb: 'Expert run — country-specific and quieter menu picks carried you.',
    };
  }
  if (score >= 200) {
    return {
      id: 'hunter',
      title: 'Rare Taste Hunter',
      blurb: 'Strong rarity — you skipped many of the first obvious answers.',
    };
  }
  if (score >= 100) {
    return {
      id: 'adventurer',
      title: 'Culinary Adventurer',
      blurb: 'Solid food-or-drink knowledge with room to hunt rarer picks.',
    };
  }
  return {
    id: 'explorer',
    title: 'Food Explorer',
    blurb: 'Beginner rank — think beyond the first dish or drink everyone names.',
  };
}

export function getEastAsianFoodOrDrinkPack(id?: string): DivePack {
  if (id) return EAFD_PACKS.find((p) => p.id === id) ?? EAFD_PACKS[0];
  return EAFD_PACKS[0];
}

export function getEastAsianFoodOrDrinkPackById(id: string): DivePack | null {
  return EAFD_PACKS.find((p) => p.id === id) ?? null;
}

export function toEastAsianFoodOrDrinkPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: EAFD_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
