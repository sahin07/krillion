import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import fortnite1 from '@/data/dives/fortnite-1.json';

const FN_PACKS: DivePack[] = [fortnite1 as DivePack];

export const FN_PROMPT_COUNT = 7;
export const FN_PROMPT_SECONDS = 45;

for (const pack of FN_PACKS) {
  if (pack.prompts.length !== FN_PROMPT_COUNT) {
    throw new Error(`Fortnite pack ${pack.id} must have ${FN_PROMPT_COUNT} prompts`);
  }
}

export const FN_CONFIG = {
  promptsPerDive: FN_PROMPT_COUNT,
  promptSeconds: FN_PROMPT_SECONDS,
  label: 'Fortnite Krillion',
  /** Pack verified against evergreen Fortnite knowledge — update when modes/items shift */
  lastVerified: '2026-03',
} as const;

/** Original point tiers — not official Fortnite rarity classes */
export const FN_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Drop',
  too_clever: 'Uncommon Find',
  schooler: 'Rare Loot',
  rare: 'Epic Discovery',
  deep_cut: 'Legendary Dig',
  one_in_a_krillion: 'Mythic Victory',
};

export function fnMeterFromTier(tier: TierId | null): number {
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

export type FnRank = {
  id: string;
  title: string;
  blurb: string;
};

export function fnRankForRun(score: number, prompts = FN_PROMPT_COUNT): FnRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'mythic',
      title: 'Mythic Victor',
      blurb: 'Top-level rarity explorer — uncommon valid answers owned the island.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'champion',
      title: 'Champion Looter',
      blurb: 'Excellent rarity performance — you looked past the hot-drop answers.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'survivor',
      title: 'Storm Survivor',
      blurb: 'Strong island knowledge with uncommon valid picks.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'scout',
      title: 'Island Scout',
      blurb: 'Learning the map — keep hunting rarer valid answers.',
    };
  }
  return {
    id: 'rookie',
    title: 'Bus Rookie',
    blurb: 'Beginner rank — skip the first obvious answer next time.',
  };
}

export function getFortnitePack(id?: string): DivePack {
  if (id) return FN_PACKS.find((p) => p.id === id) ?? FN_PACKS[0];
  return FN_PACKS[0];
}

export function getFortnitePackById(id: string): DivePack | null {
  return FN_PACKS.find((p) => p.id === id) ?? null;
}

export function toFortnitePublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: FN_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
