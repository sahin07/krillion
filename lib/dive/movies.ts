import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import movies1 from '@/data/dives/movies-1.json';

const MOV_PACKS: DivePack[] = [movies1 as DivePack];

export const MOV_PROMPT_COUNT = 7;
export const MOV_PROMPT_SECONDS = 45;

for (const pack of MOV_PACKS) {
  if (pack.prompts.length !== MOV_PROMPT_COUNT) {
    throw new Error(`Movies pack ${pack.id} must have ${MOV_PROMPT_COUNT} prompts`);
  }
}

export const MOVIES_CONFIG = {
  promptsPerDive: MOV_PROMPT_COUNT,
  promptSeconds: MOV_PROMPT_SECONDS,
  label: 'Movies Krillion',
} as const;

export const MOV_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Cut',
  too_clever: 'Known Reel',
  schooler: 'Uncommon Cut',
  rare: 'Rare Screening',
  deep_cut: 'Obscure Frame',
  one_in_a_krillion: 'Movies Legend',
};

export function movMeterFromTier(tier: TierId | null): number {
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

export type MoviesRank = {
  id: string;
  title: string;
  blurb: string;
};

export function moviesRankForRun(score: number, prompts = MOV_PROMPT_COUNT): MoviesRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'Movies Legend',
      blurb: 'Highest rank — obscure frames owned every round.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'cineaste',
      title: 'Master Cinéaste',
      blurb: 'Expert run — uncommon reels and craft terms carried you.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'projectionist',
      title: 'Night Projectionist',
      blurb: 'Advanced — you pushed past the blockbuster first answers.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'usher',
      title: 'Curious Usher',
      blurb: 'Intermediate — keep hunting more specific cuts.',
    };
  }
  return {
    id: 'rookie',
    title: 'Movies Rookie',
    blurb: 'Beginner rank — try again and skip the first obvious title.',
  };
}

export function getMoviesPack(id?: string): DivePack {
  if (id) return MOV_PACKS.find((p) => p.id === id) ?? MOV_PACKS[0];
  return MOV_PACKS[0];
}

export function getMoviesPackById(id: string): DivePack | null {
  return MOV_PACKS.find((p) => p.id === id) ?? null;
}

export function toMoviesPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: MOVIES_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
