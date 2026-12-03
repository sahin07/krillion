import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import music1 from '@/data/dives/music-1.json';

const MUS_PACKS: DivePack[] = [music1 as DivePack];

export const MUS_PROMPT_COUNT = 7;
export const MUS_PROMPT_SECONDS = 45;

for (const pack of MUS_PACKS) {
  if (pack.prompts.length !== MUS_PROMPT_COUNT) {
    throw new Error(`Music pack ${pack.id} must have ${MUS_PROMPT_COUNT} prompts`);
  }
}

export const MUSIC_CONFIG = {
  promptsPerDive: MUS_PROMPT_COUNT,
  promptSeconds: MUS_PROMPT_SECONDS,
  label: 'Music Krillion',
} as const;

export const MUS_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Note',
  too_clever: 'Known Track',
  schooler: 'Uncommon Note',
  rare: 'Rare Groove',
  deep_cut: 'Obscure Phrase',
  one_in_a_krillion: 'Music Legend',
};

export function musMeterFromTier(tier: TierId | null): number {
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

export type MusicRank = {
  id: string;
  title: string;
  blurb: string;
};

export function musicRankForRun(score: number, prompts = MUS_PROMPT_COUNT): MusicRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'Music Legend',
      blurb: 'Highest rank — obscure phrases owned every round.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'virtuoso',
      title: 'Studio Virtuoso',
      blurb: 'Expert run — uncommon grooves and composers carried you.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'session',
      title: 'Session Player',
      blurb: 'Advanced — you pushed past the chart’s first answers.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'listener',
      title: 'Curious Listener',
      blurb: 'Intermediate — keep hunting more specific notes.',
    };
  }
  return {
    id: 'rookie',
    title: 'Music Rookie',
    blurb: 'Beginner rank — try again and skip the first obvious note.',
  };
}

export function getMusicPack(id?: string): DivePack {
  if (id) return MUS_PACKS.find((p) => p.id === id) ?? MUS_PACKS[0];
  return MUS_PACKS[0];
}

export function getMusicPackById(id: string): DivePack | null {
  return MUS_PACKS.find((p) => p.id === id) ?? null;
}

export function toMusicPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: MUSIC_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
