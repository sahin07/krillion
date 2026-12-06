import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import baseball1 from '@/data/dives/baseball-1.json';

const BB_PACKS: DivePack[] = [baseball1 as DivePack];

export const BB_PROMPT_COUNT = 7;
export const BB_PROMPT_SECONDS = 45;

for (const pack of BB_PACKS) {
  if (pack.prompts.length !== BB_PROMPT_COUNT) {
    throw new Error(`Baseball pack ${pack.id} must have ${BB_PROMPT_COUNT} prompts`);
  }
}

export const BASEBALL_CONFIG = {
  promptsPerDive: BB_PROMPT_COUNT,
  promptSeconds: BB_PROMPT_SECONDS,
  label: 'Baseball Krillion',
  lastVerified: '2026-12',
} as const;

/** Original scoring labels — not MLB official classifications */
export const BB_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Play',
  too_clever: 'Unusual Play',
  schooler: 'Rare Discovery',
  rare: 'Very Rare Find',
  deep_cut: 'Elite Answer',
  one_in_a_krillion: 'Baseball Legend',
};

export function bbMeterFromTier(tier: TierId | null): number {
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

export type BaseballRank = {
  id: string;
  title: string;
  blurb: string;
};

export function baseballRankForRun(score: number, prompts = BB_PROMPT_COUNT): BaseballRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'Baseball Legend',
      blurb: 'Top-level rarity — you skipped every dugout-default answer.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'allstar',
      title: 'All-Star Thinker',
      blurb: 'High-scoring run — unusual valid picks carried the diamond.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'hunter',
      title: 'Diamond Hunter',
      blurb: 'Finding unusual answers — keep looking past the famous names.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'explorer',
      title: 'Ballpark Explorer',
      blurb: 'Getting familiar — next time skip the first obvious team.',
    };
  }
  return {
    id: 'rookie',
    title: 'Baseball Rookie',
    blurb: 'Beginner rank — the loudest MLB answer is rarely the deep score.',
  };
}

export function getBaseballPack(id?: string): DivePack {
  if (id) return BB_PACKS.find((p) => p.id === id) ?? BB_PACKS[0];
  return BB_PACKS[0];
}

export function getBaseballPackById(id: string): DivePack | null {
  return BB_PACKS.find((p) => p.id === id) ?? null;
}

export function toBaseballPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: BASEBALL_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
