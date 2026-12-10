import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import premierLeague1 from '@/data/dives/premier-league-1.json';

const PL_PACKS: DivePack[] = [premierLeague1 as DivePack];

export const PL_PROMPT_COUNT = 7;
export const PL_PROMPT_SECONDS = 45;

for (const pack of PL_PACKS) {
  if (pack.prompts.length !== PL_PROMPT_COUNT) {
    throw new Error(`Premier League pack ${pack.id} must have ${PL_PROMPT_COUNT} prompts`);
  }
}

export const PREMIER_LEAGUE_CONFIG = {
  promptsPerDive: PL_PROMPT_COUNT,
  promptSeconds: PL_PROMPT_SECONDS,
  label: 'Premier League Krillion',
  lastVerified: '2026-12',
} as const;

/** Original game tiers — not official Premier League classifications */
export const PL_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Answer',
  too_clever: 'Unusual Answer',
  schooler: 'Rare Discovery',
  rare: 'Very Rare Find',
  deep_cut: 'Elite Answer',
  one_in_a_krillion: 'Premier League Legend',
};

export function plMeterFromTier(tier: TierId | null): number {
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

export type PremierLeagueRank = {
  id: string;
  title: string;
  blurb: string;
};

export function premierLeagueRankForRun(
  score: number,
  prompts = PL_PROMPT_COUNT
): PremierLeagueRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'Premier League Legend',
      blurb: 'Top-level rarity — uncommon English football answers owned the run.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'all-star',
      title: 'Premier League All-Star',
      blurb: 'High-scoring player — you pushed past the obvious clubs and stars.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'touchline',
      title: 'Touchline Thinker',
      blurb: 'Finding unusual answers — keep digging into history and deep cuts.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'explorer',
      title: 'Club Explorer',
      blurb: 'Knows the clubs — aim for quieter grounds, managers, and milestones.',
    };
  }
  return {
    id: 'rookie',
    title: 'Football Rookie',
    blurb: 'Beginner — skip the first mega-club answer next time.',
  };
}

export function getPremierLeaguePack(id?: string): DivePack {
  if (id) return PL_PACKS.find((p) => p.id === id) ?? PL_PACKS[0];
  return PL_PACKS[0];
}

export function getPremierLeaguePackById(id: string): DivePack | null {
  return PL_PACKS.find((p) => p.id === id) ?? null;
}

export function toPremierLeaguePublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: PREMIER_LEAGUE_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
