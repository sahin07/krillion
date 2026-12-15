import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import unku1 from '@/data/dives/unkrillion-unlimited-1.json';

const UNKU_PACKS: DivePack[] = [unku1 as DivePack];

export const UNKU_PROMPT_SECONDS = 45;

export const UNKU_CONFIG = {
  promptSeconds: UNKU_PROMPT_SECONDS,
  label: 'Unkrillion Unlimited',
  personalBestKey: 'krillionpro:unku-personal-best',
} as const;

/** Same unusual-answer tiers as Unkrillion */
export const UNKU_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Ordinary',
  too_clever: 'Unusual',
  schooler: 'Rare',
  rare: 'Very Rare',
  deep_cut: 'Extremely Rare',
  one_in_a_krillion: 'Unkrillion',
};

const TIER_ORDER: TierId[] = [
  'plankton',
  'too_clever',
  'schooler',
  'rare',
  'deep_cut',
  'one_in_a_krillion',
];

export function unkuMeterFromTier(tier: TierId | null): number {
  if (!tier) return 0;
  return (TIER_ORDER.indexOf(tier) + 1) / TIER_ORDER.length;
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

export type UnkuRank = {
  id: string;
  title: string;
  blurb: string;
};

/** Endless ranks by total score (long runs). */
export function unkuRankForRun(score: number): UnkuRank {
  if (score >= 1200) {
    return {
      id: 'legend',
      title: 'Unkrillion Legend',
      blurb: 'Endless rarity champion — valid answers almost nobody reaches first.',
    };
  }
  if (score >= 900) {
    return {
      id: 'master',
      title: 'Unlimited Master',
      blurb: 'Outstanding long-run rarity — you keep inventing quieter valid picks.',
    };
  }
  if (score >= 600) {
    return {
      id: 'genius',
      title: 'Unusual Genius',
      blurb: 'Excellent rarity across many challenges.',
    };
  }
  if (score >= 350) {
    return {
      id: 'finder',
      title: 'Rare Finder',
      blurb: 'You find unusual valid answers instead of the first ordinary hit.',
    };
  }
  if (score >= 150) {
    return {
      id: 'curious',
      title: 'Curious Explorer',
      blurb: 'Developing creativity — keep balancing surprise with correctness.',
    };
  }
  return {
    id: 'ordinary',
    title: 'Ordinary Thinker',
    blurb: 'Beginner rank — skip the first ordinary answer next time.',
  };
}

export function getUnkrillionUnlimitedPack(id?: string): DivePack {
  if (id) return UNKU_PACKS.find((p) => p.id === id) ?? UNKU_PACKS[0];
  return UNKU_PACKS[0];
}

export function getUnkrillionUnlimitedPackById(id: string): DivePack | null {
  return UNKU_PACKS.find((p) => p.id === id) ?? null;
}

export function toUnkrillionUnlimitedPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: UNKU_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}

/** Fisher–Yates shuffle of prompt ids for a session. */
export function shufflePromptOrder(ids: string[]): string[] {
  const out = [...ids];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Next order when the pool is exhausted — avoid the last few played. */
export function reshuffleAvoidingRecent(allIds: string[], recentIds: string[]): string[] {
  const avoid = new Set(recentIds.slice(-3));
  const preferred = allIds.filter((id) => !avoid.has(id));
  const base = preferred.length >= 3 ? preferred : allIds;
  return shufflePromptOrder(base);
}

export type UnkuPersonalBest = {
  score: number;
  challenges: number;
  updatedAt: string;
};

export function readPersonalBest(): UnkuPersonalBest | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(UNKU_CONFIG.personalBestKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UnkuPersonalBest;
    if (typeof parsed.score !== 'number' || typeof parsed.challenges !== 'number') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writePersonalBest(next: UnkuPersonalBest): UnkuPersonalBest {
  if (typeof window === 'undefined') return next;
  const prev = readPersonalBest();
  const best =
    !prev || next.score > prev.score
      ? next
      : prev;
  try {
    window.localStorage.setItem(UNKU_CONFIG.personalBestKey, JSON.stringify(best));
  } catch {
    /* ignore quota */
  }
  return best;
}
