import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import history1 from '@/data/dives/history-1.json';

const HIST_PACKS: DivePack[] = [history1 as DivePack];

export const HIST_PROMPT_COUNT = 7;
export const HIST_PROMPT_SECONDS = 45;

for (const pack of HIST_PACKS) {
  if (pack.prompts.length !== HIST_PROMPT_COUNT) {
    throw new Error(`History pack ${pack.id} must have ${HIST_PROMPT_COUNT} prompts`);
  }
}

export const HISTORY_CONFIG = {
  promptsPerDive: HIST_PROMPT_COUNT,
  promptSeconds: HIST_PROMPT_SECONDS,
  label: 'History Krillion',
} as const;

export const HIST_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Chronicle',
  too_clever: 'Known Era',
  schooler: 'Uncommon Chronicle',
  rare: 'Rare Archive',
  deep_cut: 'Obscure Record',
  one_in_a_krillion: 'History Legend',
};

export function histMeterFromTier(tier: TierId | null): number {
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

export type HistoryRank = {
  id: string;
  title: string;
  blurb: string;
};

export function historyRankForRun(score: number, prompts = HIST_PROMPT_COUNT): HistoryRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'History Legend',
      blurb: 'Highest rank — obscure records owned every round.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'archivist',
      title: 'Master Archivist',
      blurb: 'Expert run — uncommon eras and figures carried you.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'chronicler',
      title: 'Field Chronicler',
      blurb: 'Advanced — you pushed past the textbook first answers.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'scribe',
      title: 'Curious Scribe',
      blurb: 'Intermediate — keep hunting more specific chronicles.',
    };
  }
  return {
    id: 'rookie',
    title: 'History Rookie',
    blurb: 'Beginner rank — try again and skip the first obvious answer.',
  };
}

export function getHistoryPack(id?: string): DivePack {
  if (id) return HIST_PACKS.find((p) => p.id === id) ?? HIST_PACKS[0];
  return HIST_PACKS[0];
}

export function getHistoryPackById(id: string): DivePack | null {
  return HIST_PACKS.find((p) => p.id === id) ?? null;
}

export function toHistoryPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: HISTORY_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
