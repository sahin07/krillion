import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import marvel1 from '@/data/dives/marvel-1.json';

export type MarvelBank = 'mixed' | 'mcu' | 'comics';

type TaggedPrompt = DivePack['prompts'][number] & {
  sources?: Array<'mcu' | 'comics'>;
};

type TaggedPack = Omit<DivePack, 'prompts'> & { prompts: TaggedPrompt[] };

const MARVEL_FULL = marvel1 as TaggedPack;

export const MV_PROMPT_COUNT = 7;
export const MV_PROMPT_SECONDS = 45;

function filterPack(bank: MarvelBank): DivePack {
  if (bank === 'mixed') {
    return {
      id: MARVEL_FULL.id,
      title: MARVEL_FULL.title,
      diveNumber: MARVEL_FULL.diveNumber,
      prompts: MARVEL_FULL.prompts,
    };
  }
  const prompts = MARVEL_FULL.prompts.filter((p) => {
    const sources = p.sources ?? ['mcu', 'comics'];
    return sources.includes(bank);
  });
  // Keep a 7-round run: if filter shrinks below 7, pad from mixed remainder
  let selected = prompts.slice(0, MV_PROMPT_COUNT);
  if (selected.length < MV_PROMPT_COUNT) {
    const extras = MARVEL_FULL.prompts.filter((p) => !selected.includes(p));
    selected = [...selected, ...extras].slice(0, MV_PROMPT_COUNT);
  }
  return {
    id: `${MARVEL_FULL.id}-${bank}`,
    title: `${MARVEL_FULL.title} · ${bank.toUpperCase()}`,
    diveNumber: MARVEL_FULL.diveNumber,
    prompts: selected,
  };
}

const PACK_CACHE: Record<MarvelBank, DivePack> = {
  mixed: filterPack('mixed'),
  mcu: filterPack('mcu'),
  comics: filterPack('comics'),
};

for (const [bank, pack] of Object.entries(PACK_CACHE) as [MarvelBank, DivePack][]) {
  if (pack.prompts.length !== MV_PROMPT_COUNT) {
    throw new Error(`Marvel pack ${bank} must have ${MV_PROMPT_COUNT} prompts`);
  }
}

export const MARVEL_CONFIG = {
  promptsPerDive: MV_PROMPT_COUNT,
  promptSeconds: MV_PROMPT_SECONDS,
  label: 'Marvel Krillion',
  lastVerified: '2026-12',
} as const;

/** Original game tiers — not official Marvel classifications */
export const MV_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common Hero',
  too_clever: 'Unusual Discovery',
  schooler: 'Rare Answer',
  rare: 'Super Rare Find',
  deep_cut: 'Cosmic Discovery',
  one_in_a_krillion: 'Multiverse Legend',
};

export function mvMeterFromTier(tier: TierId | null): number {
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

export type MarvelRank = {
  id: string;
  title: string;
  blurb: string;
};

export function marvelRankForRun(score: number, prompts = MV_PROMPT_COUNT): MarvelRank {
  const avg = prompts > 0 ? score / prompts : 0;
  if (avg >= 75) {
    return {
      id: 'legend',
      title: 'Multiverse Legend',
      blurb: 'Ultimate rank — deep multiverse cuts owned every round.',
    };
  }
  if (avg >= 55) {
    return {
      id: 'champion',
      title: 'Cosmic Champion',
      blurb: 'High-scoring run — you pushed past the obvious headliners.',
    };
  }
  if (avg >= 35) {
    return {
      id: 'hunter',
      title: 'Power Hunter',
      blurb: 'Finding unusual answers — keep digging into quiet corners of the roster.',
    };
  }
  if (avg >= 15) {
    return {
      id: 'explorer',
      title: 'Hero Explorer',
      blurb: 'Learning the universe — aim past the first famous hero next time.',
    };
  }
  return {
    id: 'recruit',
    title: 'New Recruit',
    blurb: 'Beginner — skip the first mega-famous answer next time.',
  };
}

export function parseMarvelBank(value?: string | null): MarvelBank {
  if (value === 'mcu' || value === 'comics' || value === 'mixed') return value;
  return 'mixed';
}

export function getMarvelPack(bank: MarvelBank = 'mixed'): DivePack {
  return PACK_CACHE[bank];
}

export function getMarvelPackById(id: string): DivePack | null {
  if (id === 'marvel-1' || id === PACK_CACHE.mixed.id) return PACK_CACHE.mixed;
  if (id === PACK_CACHE.mcu.id) return PACK_CACHE.mcu;
  if (id === PACK_CACHE.comics.id) return PACK_CACHE.comics;
  return null;
}

export function toMarvelPublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: MARVEL_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
