import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import championsLeague1 from '@/data/dives/champions-league-1.json';

const UCL_PACKS: DivePack[] = [championsLeague1 as DivePack];

export const UCL_PROMPT_COUNT = 7;
export const UCL_PROMPT_SECONDS = 45;

for (const pack of UCL_PACKS) {
  if (pack.prompts.length !== UCL_PROMPT_COUNT) {
    throw new Error(`Champions League pack ${pack.id} must have ${UCL_PROMPT_COUNT} prompts`);
  }
}

export const CHAMPIONS_LEAGUE_CONFIG = {
  promptsPerDive: UCL_PROMPT_COUNT,
  promptSeconds: UCL_PROMPT_SECONDS,
  label: 'Champions League Krillion',
  lastVerified: '2026-12',
} as const;

/** Original game tiers — not official UEFA classifications */
export const UCL_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Answer',
  too_clever: 'Unusual Answer',
  schooler: 'Rare Discovery',
  rare: 'Very Rare Find',
  deep_cut: 'Elite Answer',
  one_in_a_krillion: 'Champions League Legend',
};

export function uclMeterFromTier(tier: TierId | null): number {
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

export type ChampionsLeagueRank = {
  id: string;
  title: string;
  blurb: string;
};

export function championsLeagueRankForRun(
  score: number,
  prompts = UCL_PROMPT_COUNT
): ChampionsLeagueRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'Champions League Legend',
      blurb: 'Top-level European rarity — deep cuts owned the night.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'all-star',
      title: 'European All-Star',
      blurb: 'High-scoring run — you pushed past the obvious giants.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'thinker',
      title: 'Knockout Thinker',
      blurb: 'Finding unusual answers — keep hunting quieter European nights.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'explorer',
      title: 'Group-Stage Explorer',
      blurb: 'Knows the giants — aim for historic winners and deep-cut venues.',
    };
  }
  return {
    id: 'rookie',
    title: 'Football Rookie',
    blurb: 'Beginner — skip the first mega-club next time.',
  };
}

export function getChampionsLeaguePack(id?: string): DivePack {
  if (id) return UCL_PACKS.find((p) => p.id === id) ?? UCL_PACKS[0];
  return UCL_PACKS[0];
}

export function getChampionsLeaguePackById(id: string): DivePack | null {
  return UCL_PACKS.find((p) => p.id === id) ?? null;
}

export function toChampionsLeaguePublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: CHAMPIONS_LEAGUE_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
