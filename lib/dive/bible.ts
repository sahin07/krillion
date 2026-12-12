import type { DivePack, PublicDivePack, TierId } from '@/lib/dive/types';
import bible1 from '@/data/dives/bible-1.json';

const BIBLE_PACKS: DivePack[] = [bible1 as DivePack];

export const BIBLE_PROMPT_COUNT = 7;
export const BIBLE_PROMPT_SECONDS = 45;

for (const pack of BIBLE_PACKS) {
  if (pack.prompts.length !== BIBLE_PROMPT_COUNT) {
    throw new Error(`Bible pack ${pack.id} must have ${BIBLE_PROMPT_COUNT} prompts`);
  }
}

export const BIBLE_CONFIG = {
  promptsPerDive: BIBLE_PROMPT_COUNT,
  promptSeconds: BIBLE_PROMPT_SECONDS,
  label: 'Bible Krillion',
  /** v1 scoring bank uses the 66-book Protestant canon */
  canon: 'protestant-66' as const,
} as const;

/** Bible rarity tiers — curated banks (not live crowd counts) */
export const BIBLE_TIER_LABELS: Record<TierId, string> = {
  plankton: 'Common',
  too_clever: 'Unusual',
  schooler: 'Rare',
  rare: 'Very Rare',
  deep_cut: 'Ultra Rare',
  one_in_a_krillion: 'Bible Legend',
};

/** Short scripture notes for selected hits (display only; not copyrighted text). */
export const BIBLE_SCRIPTURE_NOTES: Record<string, string> = {
  huldah: '2 Kings 22:14–20 · 2 Chronicles 34:22–28',
  deborah: 'Judges 4–5',
  ehud: 'Judges 3:12–30',
  bezalel: 'Exodus 31:1–11',
  anna: 'Luke 2:36–38',
  habakkuk: 'Book of Habakkuk',
  nahum: 'Book of Nahum',
  nineveh: 'Jonah 1–4 · Nahum',
  capernaum: 'Matthew 4:13 · Mark 1–2',
  bartholomew: 'Matthew 10:3 · Acts 1:13',
  thaddaeus: 'Matthew 10:3 · Luke 6:16',
  raven: 'Genesis 8:7 · 1 Kings 17:4–6',
  behemoth: 'Job 40:15–24',
  leviathan: 'Job 41 · Psalm 74:14',
  ephod: 'Exodus 28:6–14',
  lampstand: 'Exodus 25:31–40',
  showbread: 'Exodus 25:30 · Leviticus 24:5–9',
  'good samaritan': 'Luke 10:25–37',
  'the good samaritan': 'Luke 10:25–37',
  'prodigal son': 'Luke 15:11–32',
  'the prodigal son': 'Luke 15:11–32',
};

export function scriptureNoteForLabel(label: string | null | undefined): string | null {
  if (!label) return null;
  const key = label.trim().toLowerCase();
  return BIBLE_SCRIPTURE_NOTES[key] ?? null;
}

export function bibleMeterFromTier(tier: TierId | null): number {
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

export type BibleRank = {
  id: string;
  title: string;
  blurb: string;
};

/** Final rank from total score (brief bands). */
export function bibleRankForRun(score: number): BibleRank {
  if (score >= 400) {
    return {
      id: 'legend',
      title: 'Bible Legend',
      blurb: 'Uncommon valid scripture knowledge owned the dive — keep discovering quieter names.',
    };
  }
  if (score >= 300) {
    return {
      id: 'wisdom',
      title: 'Wisdom Seeker',
      blurb: 'Strong biblical range — you pushed past the first famous answers.',
    };
  }
  if (score >= 200) {
    return {
      id: 'scholar',
      title: 'Biblical Scholar',
      blurb: 'Solid scripture knowledge with rarer hits starting to land.',
    };
  }
  if (score >= 100) {
    return {
      id: 'explorer',
      title: 'Scripture Explorer',
      blurb: 'You know the big stories — hunt lesser-known people, places, and books next.',
    };
  }
  return {
    id: 'beginner',
    title: 'Bible Beginner',
    blurb: 'Beginner rank — skip the first famous name and dig one layer deeper.',
  };
}

export function getBiblePack(id?: string): DivePack {
  if (id) return BIBLE_PACKS.find((p) => p.id === id) ?? BIBLE_PACKS[0];
  return BIBLE_PACKS[0];
}

export function getBiblePackById(id: string): DivePack | null {
  return BIBLE_PACKS.find((p) => p.id === id) ?? null;
}

export function toBiblePublicPack(pack: DivePack): PublicDivePack {
  return {
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    promptSeconds: BIBLE_CONFIG.promptSeconds,
    prompts: pack.prompts.map((p) => ({ id: p.id, prompt: p.prompt })),
  };
}
