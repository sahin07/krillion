import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import space1 from '@/data/dives/space-1.json';

const SPC_PACKS: DivePack[] = [space1 as DivePack];

export const SPC_PROMPT_COUNT = 7;
export const SPC_PROMPT_SECONDS = 45;

for (const pack of SPC_PACKS) {
  if (pack.prompts.length !== SPC_PROMPT_COUNT) {
    throw new Error(`Space pack ${pack.id} must have ${SPC_PROMPT_COUNT} prompts`);
  }
}

export const SPACE_CONFIG = {
  promptsPerDive: SPC_PROMPT_COUNT,
  promptSeconds: SPC_PROMPT_SECONDS,
  label: 'Space Krillion',
} as const;

export const SPC_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Signal',
  too_clever: 'Known Orbit',
  schooler: 'Uncommon Signal',
  rare: 'Deep Space Find',
  deep_cut: 'Obscure Contact',
  one_in_a_krillion: 'Space Legend',
};

export function spcMeterFromTier(tier: TierId | null): number {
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

export type SpaceRank = {
  id: string;
  title: string;
  blurb: string;
};

export function spaceRankForRun(score: number, prompts = SPC_PROMPT_COUNT): SpaceRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'Space Legend',
      blurb: 'Highest rank — deep-space contacts owned every round.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'navigator',
      title: 'Orbital Navigator',
      blurb: 'Expert run — uncommon missions and probes carried you.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'pilot',
      title: 'Mission Pilot',
      blurb: 'Advanced — you pushed past the textbook orbits.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'cadet',
      title: 'Curious Cadet',
      blurb: 'Intermediate — keep hunting more specific signals.',
    };
  }
  return {
    id: 'rookie',
    title: 'Space Rookie',
    blurb: 'Beginner rank — try again and skip the first obvious signal.',
  };
}

export function getSpacePack(id?: string): DivePack {
  if (id) return SPC_PACKS.find((p) => p.id === id) ?? SPC_PACKS[0];
  return SPC_PACKS[0];
}

export function getSpacePackById(id: string): DivePack | null {
  return SPC_PACKS.find((p) => p.id === id) ?? null;
}

export function toSpacePublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: SPACE_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
