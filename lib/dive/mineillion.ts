import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import {
  getMinecraftUnlimitedPack,
  getMinecraftPackById,
  toMinecraftPublicPack,
  MINECRAFT_CONFIG,
} from '@/lib/dive/minecraft';

/** Mineillion wraps the Minecraft unlimited pack with its own brand labels & 45s timer. */
export {
  getMinecraftUnlimitedPack as getMineillionPack,
  getMinecraftPackById as getMineillionPackById,
};

export const MINEILLION_PROMPT_COUNT = MINECRAFT_CONFIG.promptsPerDive;
export const MINEILLION_PROMPT_SECONDS = 45;

export const MINEILLION_CONFIG = {
  promptsPerDive: MINEILLION_PROMPT_COUNT,
  promptSeconds: MINEILLION_PROMPT_SECONDS,
  label: 'Mineillion',
} as const;

/** Public pack with Mineillion 45s (Minecraft Krillion stays at 25s). */
export function toMineillionPublicPack(pack: DivePack): PublicDivePack {
  return {
    ...toMinecraftPublicPack(pack),
    promptSeconds: MINEILLION_CONFIG.promptSeconds,
  };
}

/** Mineillion answer-rarity tiers — not official Minecraft item rarities */
export const MINEILLION_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Block',
  too_clever: 'Unusual Find',
  schooler: 'Rare Discovery',
  rare: 'Very Rare',
  deep_cut: 'Ultra Rare',
  one_in_a_krillion: 'Mineillion Legend',
};

export function mineillionMeterFromTier(tier: TierId | null): number {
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

export type MineillionRank = {
  id: string;
  title: string;
  blurb: string;
};

/** Final ranks by total score (7 rounds). */
export function mineillionRankForRun(score: number): MineillionRank {
  if (score >= 400) {
    return {
      id: 'legend',
      title: 'Mineillion Legend',
      blurb: 'Top-level rarity — you dug answers almost nobody else typed.',
    };
  }
  if (score >= 300) {
    return {
      id: 'nether',
      title: 'Nether Adventurer',
      blurb: 'Excellent rarity performance — you looked past the starter pickaxes.',
    };
  }
  if (score >= 200) {
    return {
      id: 'diamond',
      title: 'Diamond Hunter',
      blurb: 'Strong Minecraft knowledge with uncommon valid picks.',
    };
  }
  if (score >= 100) {
    return {
      id: 'cave',
      title: 'Cave Explorer',
      blurb: 'Getting familiar — keep mining rarer valid answers.',
    };
  }
  return {
    id: 'miner',
    title: 'New Miner',
    blurb: 'Beginner rank — skip the first obvious answer next time.',
  };
}
