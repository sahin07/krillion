import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import deltarune1 from '@/data/dives/deltarune-1.json';

const DR_PACKS: DivePack[] = [deltarune1 as DivePack];

export const DR_PROMPT_COUNT = 7;
export const DR_PROMPT_SECONDS = 45;

for (const pack of DR_PACKS) {
  if (pack.prompts.length !== DR_PROMPT_COUNT) {
    throw new Error(`Deltarune pack ${pack.id} must have ${DR_PROMPT_COUNT} prompts`);
  }
}

export const DELTARUNE_CONFIG = {
  promptsPerDive: DR_PROMPT_COUNT,
  promptSeconds: DR_PROMPT_SECONDS,
  label: 'Deltarune Krillion',
  lastVerified: '2026-12',
  chaptersCovered: '1–4 (expandable)',
} as const;

/** Original game tiers — not official Deltarune classifications */
export const DR_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Discovery',
  too_clever: 'Unusual Discovery',
  schooler: 'Rare Discovery',
  rare: 'Dark World Secret',
  deep_cut: 'Legendary Discovery',
  one_in_a_krillion: 'Deltarune Legend',
};

export function drMeterFromTier(tier: TierId | null): number {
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

export type DeltaruneRank = {
  id: string;
  title: string;
  blurb: string;
};

export function deltaruneRankForRun(
  score: number,
  prompts = DR_PROMPT_COUNT
): DeltaruneRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'Deltarune Legend',
      blurb: 'Ultimate rank — deep Dark World cuts owned every round.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'conqueror',
      title: 'Castle Conqueror',
      blurb: 'High-scoring run — you pushed past the obvious party picks.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'hunter',
      title: 'Darkner Hunter',
      blurb: 'Finding unusual answers — keep digging into secrets and items.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'explorer',
      title: 'Dark World Explorer',
      blurb: 'Getting started — aim for quieter characters and lore.',
    };
  }
  return {
    id: 'visitor',
    title: 'Light World Visitor',
    blurb: 'Beginner — skip the first mega-obvious answer next time.',
  };
}

export function getDeltarunePack(id?: string): DivePack {
  if (id) return DR_PACKS.find((p) => p.id === id) ?? DR_PACKS[0];
  return DR_PACKS[0];
}

export function getDeltarunePackById(id: string): DivePack | null {
  return DR_PACKS.find((p) => p.id === id) ?? null;
}

export function toDeltarunePublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: DELTARUNE_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
