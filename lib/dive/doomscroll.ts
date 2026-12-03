import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import doomscroll1 from '@/data/dives/doomscroll-1.json';

const DOOM_PACKS: DivePack[] = [doomscroll1 as DivePack];

export const DOOM_PROMPT_COUNT = 7;
export const DOOM_PROMPT_SECONDS = 45;

for (const pack of DOOM_PACKS) {
  if (pack.prompts.length !== DOOM_PROMPT_COUNT) {
    throw new Error(`Doomscroll pack ${pack.id} must have ${DOOM_PROMPT_COUNT} prompts`);
  }
}

export const DOOM_CONFIG = {
  promptsPerDive: DOOM_PROMPT_COUNT,
  promptSeconds: DOOM_PROMPT_SECONDS,
  label: 'Doomscrolling Krillion',
} as const;

/** Brief tiers — curated banks (not live crowd counts) */
export const DOOM_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Scroll',
  too_clever: 'Unusual Scroll',
  schooler: 'Rare Find',
  rare: 'Deep Scroll',
  deep_cut: 'Internet Obscurity',
  one_in_a_krillion: 'Doomscrolling Legend',
};

export function doomMeterFromTier(tier: TierId | null): number {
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

export type DoomRank = {
  id: string;
  title: string;
  blurb: string;
};

export function doomRankForRun(score: number, prompts = DOOM_PROMPT_COUNT): DoomRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'Doomscrolling Legend',
      blurb: 'Exceptional rarity — you left the mainstream feed behind.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'deep',
      title: 'Deep Scroller',
      blurb: 'Excellent internet knowledge — unusual valid picks stacked up.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'hunter',
      title: 'Trend Hunter',
      blurb: 'You find unusual answers instead of the first viral hit.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'explorer',
      title: 'Meme Explorer',
      blurb: 'You know internet culture — keep pushing past the obvious meme.',
    };
  }
  return {
    id: 'casual',
    title: 'Casual Scroller',
    blurb: 'Beginner rank — skip the first feed answer next time.',
  };
}

export function getDoomscrollPack(id?: string): DivePack {
  if (id) return DOOM_PACKS.find((p) => p.id === id) ?? DOOM_PACKS[0];
  return DOOM_PACKS[0];
}

export function getDoomscrollPackById(id: string): DivePack | null {
  return DOOM_PACKS.find((p) => p.id === id) ?? null;
}

export function toDoomscrollPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: DOOM_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
