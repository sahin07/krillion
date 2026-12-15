import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import frat1 from '@/data/dives/frat-1.json';

const FRAT_PACKS: DivePack[] = [frat1 as DivePack];

export const FRAT_PROMPT_COUNT = 7;
export const FRAT_PROMPT_SECONDS = 45;

for (const pack of FRAT_PACKS) {
  if (pack.prompts.length !== FRAT_PROMPT_COUNT) {
    throw new Error(`Frat pack ${pack.id} must have ${FRAT_PROMPT_COUNT} prompts`);
  }
}

export const FRAT_CONFIG = {
  promptsPerDive: FRAT_PROMPT_COUNT,
  promptSeconds: FRAT_PROMPT_SECONDS,
  label: 'Frat Krillion',
  lastVerified: '2026-12',
} as const;

/** Original scoring labels — not any fraternity’s official ranks */
export const FRAT_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Answer',
  too_clever: 'Unusual Answer',
  schooler: 'Rare Discovery',
  rare: 'Very Rare Find',
  deep_cut: 'Ultra Rare Answer',
  one_in_a_krillion: 'Frat Legend',
};

export function fratMeterFromTier(tier: TierId | null): number {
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

export type FratRank = {
  id: string;
  title: string;
  blurb: string;
};

/** Final ranks by total score (7 rounds). */
export function fratRankForRun(score: number): FratRank {
  if (score >= 400) {
    return {
      id: 'legend',
      title: 'Frat Krillion Legend',
      blurb: 'Top-level campus rarity — you found answers almost nobody else typed.',
    };
  }
  if (score >= 300) {
    return {
      id: 'campus',
      title: 'Campus Legend',
      blurb: 'Excellent rarity — you looked past the first rush-week default.',
    };
  }
  if (score >= 200) {
    return {
      id: 'hunter',
      title: 'Greek Life Hunter',
      blurb: 'Strong campus knowledge with uncommon valid picks.',
    };
  }
  if (score >= 100) {
    return {
      id: 'explorer',
      title: 'Fraternity Explorer',
      blurb: 'Getting familiar — keep hunting quieter valid answers.',
    };
  }
  return {
    id: 'rookie',
    title: 'Campus Rookie',
    blurb: 'Beginner rank — skip the first obvious answer next time.',
  };
}

export function getFratPack(id?: string): DivePack {
  if (id) return FRAT_PACKS.find((p) => p.id === id) ?? FRAT_PACKS[0];
  return FRAT_PACKS[0];
}

export function getFratPackById(id: string): DivePack | null {
  return FRAT_PACKS.find((p) => p.id === id) ?? null;
}

export function toFratPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: FRAT_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
