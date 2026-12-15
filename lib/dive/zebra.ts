import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import zebra1 from '@/data/dives/zebra-1.json';

const ZEBRA_PACKS: DivePack[] = [zebra1 as DivePack];

export const ZEBRA_PROMPT_COUNT = 7;
export const ZEBRA_PROMPT_SECONDS = 45;

for (const pack of ZEBRA_PACKS) {
  if (pack.prompts.length !== ZEBRA_PROMPT_COUNT) {
    throw new Error(`Zebra pack ${pack.id} must have ${ZEBRA_PROMPT_COUNT} prompts`);
  }
}

export const ZEBRA_CONFIG = {
  promptsPerDive: ZEBRA_PROMPT_COUNT,
  promptSeconds: ZEBRA_PROMPT_SECONDS,
  label: 'Zebra Krillion',
  lastVerified: '2026-12',
} as const;

/** Original scoring labels — rarity tiers for zebra answers */
export const ZEBRA_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Answer',
  too_clever: 'Unusual Discovery',
  schooler: 'Rare Species',
  rare: 'Very Rare Find',
  deep_cut: 'Ultra Rare Discovery',
  one_in_a_krillion: 'Zebra Legend',
};

export function zebraMeterFromTier(tier: TierId | null): number {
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

export type ZebraRank = {
  id: string;
  title: string;
  blurb: string;
};

/** Final ranks by total score (7 rounds). */
export function zebraRankForRun(score: number): ZebraRank {
  if (score >= 400) {
    return {
      id: 'legend',
      title: 'Zebra Legend',
      blurb: 'Top-shelf rarity — you found answers almost nobody else typed.',
    };
  }
  if (score >= 300) {
    return {
      id: 'expert',
      title: 'Wildlife Expert',
      blurb: 'Excellent rarity — you looked past the first savanna default.',
    };
  }
  if (score >= 200) {
    return {
      id: 'hunter',
      title: 'Stripe Hunter',
      blurb: 'Strong zebra knowledge with uncommon valid picks.',
    };
  }
  if (score >= 100) {
    return {
      id: 'explorer',
      title: 'Savanna Explorer',
      blurb: 'Getting familiar — keep hunting quieter regional discoveries.',
    };
  }
  return {
    id: 'rookie',
    title: 'Zebra Rookie',
    blurb: 'Beginner rank — skip the first obvious answer next time.',
  };
}

export function getZebraPack(id?: string): DivePack {
  if (id) return ZEBRA_PACKS.find((p) => p.id === id) ?? ZEBRA_PACKS[0];
  return ZEBRA_PACKS[0];
}

export function getZebraPackById(id: string): DivePack | null {
  return ZEBRA_PACKS.find((p) => p.id === id) ?? null;
}

export function toZebraPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: ZEBRA_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
