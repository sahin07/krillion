import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import wonderhop1 from '@/data/dives/wonderhop-1.json';

const WH_PACKS: DivePack[] = [wonderhop1 as DivePack];

export const WH_PROMPT_COUNT = 7;
export const WH_PROMPT_SECONDS = 45;

for (const pack of WH_PACKS) {
  if (pack.prompts.length !== WH_PROMPT_COUNT) {
    throw new Error(`WonderHop pack ${pack.id} must have ${WH_PROMPT_COUNT} prompts`);
  }
}

export const WONDERHOP_CONFIG = {
  promptsPerDive: WH_PROMPT_COUNT,
  promptSeconds: WH_PROMPT_SECONDS,
  label: 'WonderHop',
} as const;

export const WH_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Discovery',
  too_clever: 'Unusual Discovery',
  schooler: 'Rare Discovery',
  rare: 'Very Rare Discovery',
  deep_cut: 'Magical Discovery',
  one_in_a_krillion: 'WonderHop Legend',
};

export function whMeterFromTier(tier: TierId | null): number {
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

export type WonderHopRank = {
  id: string;
  title: string;
  blurb: string;
};

export function wonderhopRankForRun(score: number, prompts = WH_PROMPT_COUNT): WonderHopRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'WonderHop Legend',
      blurb: 'Top-level rarity explorer — the portal opened for you.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'pathfinder',
      title: 'Magic Pathfinder',
      blurb: 'Rare discovery expert — uncommon paths carried you.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'seeker',
      title: 'Sky Island Seeker',
      blurb: 'Unusual answer finder — you hopped past the obvious.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'wanderer',
      title: 'Forest Wanderer',
      blurb: 'Growing explorer — keep hunting rarer discoveries.',
    };
  }
  return {
    id: 'curious',
    title: 'Curious Hopper',
    blurb: 'Beginner explorer — try again and skip the first obvious answer.',
  };
}

export function getWonderhopPack(id?: string): DivePack {
  if (id) return WH_PACKS.find((p) => p.id === id) ?? WH_PACKS[0];
  return WH_PACKS[0];
}

export function getWonderhopPackById(id: string): DivePack | null {
  return WH_PACKS.find((p) => p.id === id) ?? null;
}

export function toWonderhopPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: WONDERHOP_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
