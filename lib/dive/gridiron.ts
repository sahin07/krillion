import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import gridiron1 from '@/data/dives/gridiron-1.json';

const GRD_PACKS: DivePack[] = [gridiron1 as DivePack];

export const GRD_PROMPT_COUNT = 7;
export const GRD_PROMPT_SECONDS = 45;

for (const pack of GRD_PACKS) {
  if (pack.prompts.length !== GRD_PROMPT_COUNT) {
    throw new Error(`Gridiron pack ${pack.id} must have ${GRD_PROMPT_COUNT} prompts`);
  }
}

export const GRIDIRON_CONFIG = {
  promptsPerDive: GRD_PROMPT_COUNT,
  promptSeconds: GRD_PROMPT_SECONDS,
  label: 'Gridiron Krillion',
} as const;

export const GRD_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Play',
  too_clever: 'Unusual Play',
  schooler: 'Rare Play',
  rare: 'Very Rare',
  deep_cut: 'Elite Discovery',
  one_in_a_krillion: 'Gridiron Legend',
};

export function grdMeterFromTier(tier: TierId | null): number {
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

export type GridironRank = {
  id: string;
  title: string;
  blurb: string;
};

export function gridironRankForRun(score: number, prompts = GRD_PROMPT_COUNT): GridironRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'Gridiron Legend',
      blurb: 'Highest rank — elite discoveries owned every round.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'allstar',
      title: 'All-Star',
      blurb: 'Excellent run — uncommon football answers carried you.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'playmaker',
      title: 'Playmaker',
      blurb: 'Strong football knowledge — you pushed past the obvious plays.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'explorer',
      title: 'Field Explorer',
      blurb: 'Learning the game — keep hunting rarer valid answers.',
    };
  }
  return {
    id: 'rookie',
    title: 'Rookie Player',
    blurb: 'Beginner rank — try again and skip the first obvious answer.',
  };
}

export function getGridironPack(id?: string): DivePack {
  if (id) return GRD_PACKS.find((p) => p.id === id) ?? GRD_PACKS[0];
  return GRD_PACKS[0];
}

export function getGridironPackById(id: string): DivePack | null {
  return GRD_PACKS.find((p) => p.id === id) ?? null;
}

export function toGridironPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: GRIDIRON_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
