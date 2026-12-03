import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import geography1 from '@/data/dives/geography-1.json';

const GEO_PACKS: DivePack[] = [geography1 as DivePack];

export const GEO_PROMPT_COUNT = 7;
export const GEO_PROMPT_SECONDS = 45;

for (const pack of GEO_PACKS) {
  if (pack.prompts.length !== GEO_PROMPT_COUNT) {
    throw new Error(`Geography pack ${pack.id} must have ${GEO_PROMPT_COUNT} prompts`);
  }
}

export const GEOGRAPHY_CONFIG = {
  promptsPerDive: GEO_PROMPT_COUNT,
  promptSeconds: GEO_PROMPT_SECONDS,
  label: 'Geography Krillion',
} as const;

export const GEO_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Place',
  too_clever: 'Known Landmark',
  schooler: 'Uncommon Place',
  rare: 'Rare Destination',
  deep_cut: 'Obscure Locale',
  one_in_a_krillion: 'Geography Legend',
};

export function geoMeterFromTier(tier: TierId | null): number {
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

export type GeographyRank = {
  id: string;
  title: string;
  blurb: string;
};

export function geographyRankForRun(score: number, prompts = GEO_PROMPT_COUNT): GeographyRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'Geography Legend',
      blurb: 'Highest rank — obscure places owned every round.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'cartographer',
      title: 'Master Cartographer',
      blurb: 'Expert run — uncommon destinations carried you.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'explorer',
      title: 'Atlas Explorer',
      blurb: 'Advanced — you pushed past the textbook map labels.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'traveler',
      title: 'Curious Traveler',
      blurb: 'Intermediate — keep hunting more specific places.',
    };
  }
  return {
    id: 'rookie',
    title: 'Geography Rookie',
    blurb: 'Beginner rank — try again and skip the first obvious place.',
  };
}

export function getGeographyPack(id?: string): DivePack {
  if (id) return GEO_PACKS.find((p) => p.id === id) ?? GEO_PACKS[0];
  return GEO_PACKS[0];
}

export function getGeographyPackById(id: string): DivePack | null {
  return GEO_PACKS.find((p) => p.id === id) ?? null;
}

export function toGeographyPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: GEOGRAPHY_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
