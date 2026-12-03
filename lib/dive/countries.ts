import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import countries1 from '@/data/dives/countries-1.json';

const CTY_PACKS: DivePack[] = [countries1 as DivePack];

export const CTY_PROMPT_COUNT = 7;
export const CTY_PROMPT_SECONDS = 45;

for (const pack of CTY_PACKS) {
  if (pack.prompts.length !== CTY_PROMPT_COUNT) {
    throw new Error(`Countries pack ${pack.id} must have ${CTY_PROMPT_COUNT} prompts`);
  }
}

export const COUNTRIES_CONFIG = {
  promptsPerDive: CTY_PROMPT_COUNT,
  promptSeconds: CTY_PROMPT_SECONDS,
  label: 'Countries Krillion',
} as const;

export const CTY_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Country',
  too_clever: 'Known Nation',
  schooler: 'Uncommon Country',
  rare: 'Rare Nation',
  deep_cut: 'Obscure Country',
  one_in_a_krillion: 'Countries Legend',
};

export function ctyMeterFromTier(tier: TierId | null): number {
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

export type CountriesRank = {
  id: string;
  title: string;
  blurb: string;
};

export function countriesRankForRun(score: number, prompts = CTY_PROMPT_COUNT): CountriesRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'Countries Legend',
      blurb: 'Highest rank — obscure nations owned every round.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'diplomat',
      title: 'World Diplomat',
      blurb: 'Expert run — uncommon countries carried you.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'envoy',
      title: 'Atlas Envoy',
      blurb: 'Advanced — you pushed past the textbook flags.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'traveler',
      title: 'Curious Traveler',
      blurb: 'Intermediate — keep hunting more specific nations.',
    };
  }
  return {
    id: 'rookie',
    title: 'Countries Rookie',
    blurb: 'Beginner rank — try again and skip the first obvious country.',
  };
}

export function getCountriesPack(id?: string): DivePack {
  if (id) return CTY_PACKS.find((p) => p.id === id) ?? CTY_PACKS[0];
  return CTY_PACKS[0];
}

export function getCountriesPackById(id: string): DivePack | null {
  return CTY_PACKS.find((p) => p.id === id) ?? null;
}

export function toCountriesPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: COUNTRIES_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
