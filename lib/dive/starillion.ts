import type { TierId } from '@/lib/dive/types';
import {
  BS_CONFIG,
  BS_PROMPT_COUNT,
  BS_PROMPT_SECONDS,
  getBrawlStarsPack,
  getBrawlStarsPackById,
  rareAnswerBonus,
  streakBonus,
  toBrawlStarsPublicPack,
  bsMeterFromTier,
} from '@/lib/dive/brawl-stars';

/** Starillion wraps the Brawl Stars pack with its own brand labels & ranks. */
export {
  getBrawlStarsPack as getStarillionPack,
  getBrawlStarsPackById as getStarillionPackById,
  toBrawlStarsPublicPack as toStarillionPublicPack,
  rareAnswerBonus,
  streakBonus,
  bsMeterFromTier as starillionMeterFromTier,
};

export const STARILLION_PROMPT_COUNT = BS_PROMPT_COUNT;
export const STARILLION_PROMPT_SECONDS = BS_PROMPT_SECONDS;

export const STARILLION_CONFIG = {
  promptsPerDive: STARILLION_PROMPT_COUNT,
  promptSeconds: STARILLION_PROMPT_SECONDS,
  label: 'Starillion',
  lastVerified: BS_CONFIG.lastVerified,
} as const;

/** Starillion answer-rarity tiers — not official Brawl Stars character rarities */
export const STARILLION_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Answer',
  too_clever: 'Unusual Answer',
  schooler: 'Rare Discovery',
  rare: 'Super Rare Find',
  deep_cut: 'Epic Discovery',
  one_in_a_krillion: 'Starillion Legend',
};

export type StarillionRank = {
  id: string;
  title: string;
  blurb: string;
};

/** Final ranks by total score (7 rounds). */
export function starillionRankForRun(score: number): StarillionRank {
  if (score >= 400) {
    return {
      id: 'legend',
      title: 'Starillion Legend',
      blurb: 'Top-level rarity — you found answers almost nobody else typed.',
    };
  }
  if (score >= 300) {
    return {
      id: 'mythic',
      title: 'Mythic Challenger',
      blurb: 'Excellent rarity performance — you looked past the starter brawlers.',
    };
  }
  if (score >= 200) {
    return {
      id: 'hunter',
      title: 'Brawler Hunter',
      blurb: 'Strong game knowledge with uncommon valid picks.',
    };
  }
  if (score >= 100) {
    return {
      id: 'explorer',
      title: 'Arena Explorer',
      blurb: 'Getting familiar — keep hunting rarer valid answers.',
    };
  }
  return {
    id: 'rookie',
    title: 'Rookie Brawler',
    blurb: 'Beginner rank — skip the first obvious answer next time.',
  };
}
