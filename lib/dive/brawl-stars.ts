import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import brawlStars1 from '@/data/dives/brawl-stars-1.json';

const BS_PACKS: DivePack[] = [brawlStars1 as DivePack];

export const BS_PROMPT_COUNT = 7;
export const BS_PROMPT_SECONDS = 45;

for (const pack of BS_PACKS) {
  if (pack.prompts.length !== BS_PROMPT_COUNT) {
    throw new Error(`Brawl Stars pack ${pack.id} must have ${BS_PROMPT_COUNT} prompts`);
  }
}

export const BS_CONFIG = {
  promptsPerDive: BS_PROMPT_COUNT,
  promptSeconds: BS_PROMPT_SECONDS,
  label: 'Brawl Stars Krillion',
  /** Pack verified against evergreen BS knowledge — update when abilities/modes shift */
  lastVerified: '2026-03',
} as const;

/** Original point tiers — not official Brawl Stars rarity classes */
export const BS_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Brawler',
  too_clever: 'Unusual Brawler',
  schooler: 'Rare Discovery',
  rare: 'Super Rare Find',
  deep_cut: 'Epic Discovery',
  one_in_a_krillion: 'Legendary Brawler',
};

export function bsMeterFromTier(tier: TierId | null): number {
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

export type BsRank = {
  id: string;
  title: string;
  blurb: string;
};

export function bsRankForRun(score: number, prompts = BS_PROMPT_COUNT): BsRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legendary',
      title: 'Legendary Champion',
      blurb: 'Top-level rarity explorer — unusual valid answers owned the arena.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'mythic',
      title: 'Mythic Challenger',
      blurb: 'Excellent rarity performance — you looked past the starter brawlers.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'hunter',
      title: 'Brawler Hunter',
      blurb: 'Strong game knowledge with uncommon valid picks.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'explorer',
      title: 'Arena Explorer',
      blurb: 'Learning the game — keep hunting rarer valid answers.',
    };
  }
  return {
    id: 'rookie',
    title: 'Rookie Brawler',
    blurb: 'Beginner rank — skip the first obvious answer next time.',
  };
}

export function getBrawlStarsPack(id?: string): DivePack {
  if (id) return BS_PACKS.find((p) => p.id === id) ?? BS_PACKS[0];
  return BS_PACKS[0];
}

export function getBrawlStarsPackById(id: string): DivePack | null {
  return BS_PACKS.find((p) => p.id === id) ?? null;
}

export function toBrawlStarsPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: BS_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
