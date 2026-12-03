import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import ufc1 from '@/data/dives/ufc-1.json';

const UFC_PACKS: DivePack[] = [ufc1 as DivePack];

export const UFC_PROMPT_COUNT = 7;
export const UFC_PROMPT_SECONDS = 45;

for (const pack of UFC_PACKS) {
  if (pack.prompts.length !== UFC_PROMPT_COUNT) {
    throw new Error(`UFC pack ${pack.id} must have ${UFC_PROMPT_COUNT} prompts`);
  }
}

export const UFC_CONFIG = {
  promptsPerDive: UFC_PROMPT_COUNT,
  promptSeconds: UFC_PROMPT_SECONDS,
  label: 'UFC Krillion',
} as const;

/** MMA rarity tiers — curated banks (not live crowd counts) */
export const UFC_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Contender',
  too_clever: 'Unusual Fighter',
  schooler: 'Rare Discovery',
  rare: 'Elite Answer',
  deep_cut: 'Legendary Find',
  one_in_a_krillion: 'Octagon Legend',
};

export function ufcMeterFromTier(tier: TierId | null): number {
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

export type UfcRank = {
  id: string;
  title: string;
  blurb: string;
};

export function ufcRankForRun(score: number, prompts = UFC_PROMPT_COUNT): UfcRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'Octagon Legend',
      blurb: 'Top-level rarity champion — valid answers that left the crowd behind.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'elite',
      title: 'Elite Contender',
      blurb: 'Excellent rarity performance — you thought past the famous names.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'strategist',
      title: 'Fight Strategist',
      blurb: 'Strong MMA knowledge with uncommon valid picks.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'explorer',
      title: 'Cage Explorer',
      blurb: 'Learning the sport — keep hunting rarer valid answers.',
    };
  }
  return {
    id: 'rookie',
    title: 'MMA Rookie',
    blurb: 'Beginner rank — skip the first obvious answer next time.',
  };
}

export function getUfcPack(id?: string): DivePack {
  if (id) return UFC_PACKS.find((p) => p.id === id) ?? UFC_PACKS[0];
  return UFC_PACKS[0];
}

export function getUfcPackById(id: string): DivePack | null {
  return UFC_PACKS.find((p) => p.id === id) ?? null;
}

export function toUfcPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: UFC_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
