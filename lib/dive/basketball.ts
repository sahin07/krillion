import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import basketball1 from '@/data/dives/basketball-1.json';

const BBK_PACKS: DivePack[] = [basketball1 as DivePack];

export const BBK_PROMPT_COUNT = 7;
export const BBK_PROMPT_SECONDS = 45;

for (const pack of BBK_PACKS) {
  if (pack.prompts.length !== BBK_PROMPT_COUNT) {
    throw new Error(`Basketball pack ${pack.id} must have ${BBK_PROMPT_COUNT} prompts`);
  }
}

export const BASKETBALL_CONFIG = {
  promptsPerDive: BBK_PROMPT_COUNT,
  promptSeconds: BBK_PROMPT_SECONDS,
  label: 'Basketball Krillion',
} as const;

export const BBK_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Shot',
  too_clever: 'Unusual Shot',
  schooler: 'Rare Bucket',
  rare: 'Very Rare',
  deep_cut: 'Elite Discovery',
  one_in_a_krillion: 'Basketball Legend',
};

export function bbkMeterFromTier(tier: TierId | null): number {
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

export type BasketballRank = {
  id: string;
  title: string;
  blurb: string;
};

export function basketballRankForRun(
  score: number,
  prompts = BBK_PROMPT_COUNT
): BasketballRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'Basketball Legend',
      blurb: 'Highest rank — elite court discoveries owned every round.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'allconference',
      title: 'All-Conference',
      blurb: 'Excellent run — uncommon basketball answers carried you.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'playmaker',
      title: 'Playmaker',
      blurb: 'Strong basketball knowledge — you pushed past the obvious shots.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'explorer',
      title: 'Court Explorer',
      blurb: 'Learning the game — keep hunting rarer valid answers.',
    };
  }
  return {
    id: 'rookie',
    title: 'Rookie Player',
    blurb: 'Beginner rank — try again and skip the first obvious answer.',
  };
}

export function getBasketballPack(id?: string): DivePack {
  if (id) return BBK_PACKS.find((p) => p.id === id) ?? BBK_PACKS[0];
  return BBK_PACKS[0];
}

export function getBasketballPackById(id: string): DivePack | null {
  return BBK_PACKS.find((p) => p.id === id) ?? null;
}

export function toBasketballPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: BASKETBALL_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
