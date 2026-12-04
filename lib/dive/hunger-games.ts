import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import hungerGames1 from '@/data/dives/hunger-games-1.json';

const HG_PACKS: DivePack[] = [hungerGames1 as DivePack];

export const HG_PROMPT_COUNT = 7;
export const HG_PROMPT_SECONDS = 45;

for (const pack of HG_PACKS) {
  if (pack.prompts.length !== HG_PROMPT_COUNT) {
    throw new Error(`Hunger Games pack ${pack.id} must have ${HG_PROMPT_COUNT} prompts`);
  }
}

export const HG_CONFIG = {
  promptsPerDive: HG_PROMPT_COUNT,
  promptSeconds: HG_PROMPT_SECONDS,
  label: 'Hunger Games Krillion',
  lastVerified: '2026-03',
} as const;

/** Original point tiers — not official franchise labels */
export const HG_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Tribute',
  too_clever: 'Unusual Pick',
  schooler: 'Rare Signal',
  rare: 'Victor Find',
  deep_cut: 'Deep Arena Cut',
  one_in_a_krillion: 'Mockingjay Rare',
};

export function hgMeterFromTier(tier: TierId | null): number {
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

export type HgRank = {
  id: string;
  title: string;
  blurb: string;
};

export function hgRankForRun(score: number, prompts = HG_PROMPT_COUNT): HgRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'mockingjay',
      title: 'Mockingjay Victor',
      blurb: 'Top-level rarity explorer — uncommon valid answers owned the arena.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'champion',
      title: 'Arena Champion',
      blurb: 'Excellent rarity performance — you looked past the famous lines.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'survivor',
      title: 'Tribute Survivor',
      blurb: 'Strong world knowledge with uncommon valid picks.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'trainee',
      title: 'Training Center',
      blurb: 'Learning the lore — keep hunting rarer valid answers.',
    };
  }
  return {
    id: 'reaping',
    title: 'Reaping Day',
    blurb: 'Beginner rank — skip the first obvious answer next time.',
  };
}

export function getHungerGamesPack(id?: string): DivePack {
  if (id) return HG_PACKS.find((p) => p.id === id) ?? HG_PACKS[0];
  return HG_PACKS[0];
}

export function getHungerGamesPackById(id: string): DivePack | null {
  return HG_PACKS.find((p) => p.id === id) ?? null;
}

export function toHungerGamesPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: HG_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
