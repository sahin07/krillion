import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import soccer1 from '@/data/dives/soccer-1.json';

const SOC_PACKS: DivePack[] = [soccer1 as DivePack];

export const SOC_PROMPT_COUNT = 7;
export const SOC_PROMPT_SECONDS = 45;

for (const pack of SOC_PACKS) {
  if (pack.prompts.length !== SOC_PROMPT_COUNT) {
    throw new Error(`Soccer pack ${pack.id} must have ${SOC_PROMPT_COUNT} prompts`);
  }
}

export const SOCCER_CONFIG = {
  promptsPerDive: SOC_PROMPT_COUNT,
  promptSeconds: SOC_PROMPT_SECONDS,
  label: 'Soccer Krillion',
} as const;

export const SOC_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Kick',
  too_clever: 'Unusual Kick',
  schooler: 'Rare Strike',
  rare: 'Very Rare',
  deep_cut: 'Elite Discovery',
  one_in_a_krillion: 'Soccer Legend',
};

export function socMeterFromTier(tier: TierId | null): number {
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

export type SoccerRank = {
  id: string;
  title: string;
  blurb: string;
};

export function soccerRankForRun(score: number, prompts = SOC_PROMPT_COUNT): SoccerRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'Soccer Legend',
      blurb: 'Highest rank — elite pitch discoveries owned every round.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'international',
      title: 'International Star',
      blurb: 'Excellent run — uncommon football answers carried you.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'playmaker',
      title: 'Playmaker',
      blurb: 'Strong football knowledge — you pushed past the obvious kicks.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'explorer',
      title: 'Pitch Explorer',
      blurb: 'Learning the game — keep hunting rarer valid answers.',
    };
  }
  return {
    id: 'rookie',
    title: 'Rookie Player',
    blurb: 'Beginner rank — try again and skip the first obvious answer.',
  };
}

export function getSoccerPack(id?: string): DivePack {
  if (id) return SOC_PACKS.find((p) => p.id === id) ?? SOC_PACKS[0];
  return SOC_PACKS[0];
}

export function getSoccerPackById(id: string): DivePack | null {
  return SOC_PACKS.find((p) => p.id === id) ?? null;
}

export function toSoccerPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: SOCCER_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
