/** Data model for the SEO Krillion Answers product (reference: minutecryptic.today/krillion-answers). */

export type AnswersTierId =
  | 'one_in_a_krillion'
  | 'deep_cut'
  | 'rare'
  | 'schooler'
  | 'too_clever'
  | 'plankton';

export const ANSWERS_TIER_META: Record<
  AnswersTierId,
  { points: number; label: string; short: string }
> = {
  one_in_a_krillion: { points: 100, label: 'One in a Krillion', short: '100 pts' },
  deep_cut: { points: 85, label: 'Deep Cut', short: '85 pts' },
  rare: { points: 60, label: 'Rare', short: '60 pts' },
  schooler: { points: 30, label: 'Schooler', short: '30 pts' },
  too_clever: { points: 15, label: 'Too Clever', short: '15 pts' },
  plankton: { points: 10, label: 'Plankton', short: '10 pts' },
};

/** Display order on the reference page (100 → 10). Too Clever may be absent on some prompts. */
export const ANSWERS_TIER_DISPLAY_ORDER: AnswersTierId[] = [
  'one_in_a_krillion',
  'deep_cut',
  'rare',
  'schooler',
  'too_clever',
  'plankton',
];

export type AnswersAnswer = {
  label: string;
  /** Optional trivia / featured note (used heavily on 100-pt gems) */
  note?: string;
};

export type AnswersTierBucket = {
  tier: AnswersTierId;
  points: number;
  /** Total answers in this tier (may exceed `answers.length` when paginating) */
  count: number;
  answers: AnswersAnswer[];
};

export type ProgressiveHint = {
  /** e.g. "Trap check & first letter" */
  title: string;
  body: string;
};

export type AnswersPrompt = {
  index: number; // 1–7
  id: string;
  prompt: string;
  /** URL slug fragment, e.g. name-a-fizzy-drink */
  slug: string;
  acceptedCount: number;
  gemCount: number; // usually 1
  /** Shown in dive stats table */
  commonTrap?: {
    label: string;
    points: number;
    tier: AnswersTierId;
  };
  /** 100-pt featured pick for cheat sheet */
  gem: AnswersAnswer;
  /** 85-pt backup for cheat sheet */
  deepCutBackup?: AnswersAnswer;
  hints: [ProgressiveHint, ProgressiveHint, ProgressiveHint];
  tiers: AnswersTierBucket[];
};

export type AnswersSeoFaqItem = {
  question: string;
  answer: string;
};

/** Editorial board intro — hand-written preferred; fallback builder when absent. */
export type AnswersDayBrief = {
  headline: string;
  paragraphs: string[];
};

export type AnswersDiveDay = {
  /** YYYY-MM-DD (UTC day key) */
  date: string;
  diveNumber: number;
  /** ISO timestamp shown as "Updated … UTC" */
  updatedAt: string;
  prompts: AnswersPrompt[];
  /** Precomputed totals for hero / chips */
  totals: {
    answersIndexed: number;
    gems: number;
    tiersInPlay: number;
    promptCount: number;
  };
  /** Optional Gemini-enriched FAQ copy; falls back to generated FAQs when absent */
  seoFaqs?: AnswersSeoFaqItem[];
  /** Optional unique board editorial; synthesized when missing */
  dayBrief?: AnswersDayBrief;
  /**
   * Optional provenance. `gemini-fallback` means cron auto-created the pack
   * to keep daily pages live; replace with real Dive data when available.
   */
  source?: 'manual' | 'gemini-fallback' | string;
};

export type AnswersArchiveItem = {
  date: string;
  diveNumber: number;
  promptCount: number;
  answersIndexed: number;
  /** One in a Krillion (100-pt) labels in prompt order */
  gems: string[];
};
