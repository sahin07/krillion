import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import christmas1 from '@/data/dives/christmas-1.json';

const XM_PACKS: DivePack[] = [christmas1 as DivePack];

export const XM_PROMPT_COUNT = 7;
export const XM_PROMPT_SECONDS = 45;

for (const pack of XM_PACKS) {
  if (pack.prompts.length !== XM_PROMPT_COUNT) {
    throw new Error(`Christmas pack ${pack.id} must have ${XM_PROMPT_COUNT} prompts`);
  }
}

export const XM_CONFIG = {
  promptsPerDive: XM_PROMPT_COUNT,
  promptSeconds: XM_PROMPT_SECONDS,
  label: 'Christmas Krillion',
  lastVerified: '2026-12',
} as const;

/** Original scoring labels — not any brand’s product tiers */
export const XM_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Stocking Stuffer',
  too_clever: 'Tinsel Trick',
  schooler: 'Hearth Hit',
  rare: 'Ornament Oddity',
  deep_cut: 'Midnight Mass Rare',
  one_in_a_krillion: 'One in a Yule',
};

export function xmMeterFromTier(tier: TierId | null): number {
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

export type XmRank = {
  id: string;
  title: string;
  blurb: string;
};

export function xmRankForRun(score: number, prompts = XM_PROMPT_COUNT): XmRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'yule',
      title: 'Yule Legend',
      blurb: 'Uncommon holiday picks — you skipped every mall-default answer.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'tree',
      title: 'Tree Topper',
      blurb: 'Strong festive rarity — quieter traditions still landed.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'hearth',
      title: 'Hearth Keeper',
      blurb: 'Solid season knowledge with a few deeper cuts.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'ornament',
      title: 'Ornament Scout',
      blurb: 'Learning the quieter shelf — keep looking past Santa-default.',
    };
  }
  return {
    id: 'stocking',
    title: 'Stocking Rookie',
    blurb: 'Beginner rank — the first obvious carol is rarely the deep score.',
  };
}

export function getChristmasPack(id?: string): DivePack {
  if (id) return XM_PACKS.find((p) => p.id === id) ?? XM_PACKS[0];
  return XM_PACKS[0];
}

export function getChristmasPackById(id: string): DivePack | null {
  return XM_PACKS.find((p) => p.id === id) ?? null;
}

export function toChristmasPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: XM_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
