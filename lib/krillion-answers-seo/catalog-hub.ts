/**
 * KrillionPro-only catalog hub for /krillion-answers-today.
 * Differentiator vs answer-farm clones: routes into OUR playable games,
 * and never invents a “today’s answer” for modes that aren’t UTC dailies.
 */

export type AnswersHubCard = {
  id: string;
  title: string;
  href: string;
  /** Short status line under the title */
  status: string;
  /** Honest badge */
  kind: 'utc_daily' | 'play_anytime';
  blurb: string;
};

/** True shared UTC daily boards on KrillionPro. */
export const ANSWERS_HUB_DAILIES: AnswersHubCard[] = [
  {
    id: 'daily-dive',
    title: 'Daily Dive',
    href: '/daily-challenge',
    status: 'UTC daily · play today’s board',
    kind: 'utc_daily',
    blurb: 'The live shared dive this page indexes. Earn answers in-game first if you haven’t finished.',
  },
  {
    id: 'variant-daily',
    title: 'Variant Daily Game',
    href: '/variant-daily-game',
    status: 'UTC daily · one-question variant',
    kind: 'utc_daily',
    blurb: 'A separate daily variant board — play it here, not a scraped answer list.',
  },
];

/** Featured playable modes — practice / themed, not fake “answers today” dumps. */
export const ANSWERS_HUB_PLAY_ANYTIME: AnswersHubCard[] = [
  {
    id: 'one-in-a-krillion',
    title: 'One in a Krillion',
    href: '/one-in-a-krillion',
    status: 'Play anytime · rare-hunt mode',
    kind: 'play_anytime',
    blurb: 'Chase 100-pt energy in a dedicated rare-answer mode.',
  },
  {
    id: 'unlimited',
    title: 'Unlimited Krillion',
    href: '/unlimited-krillion',
    status: 'Play anytime · practice',
    kind: 'play_anytime',
    blurb: 'Endless practice when you want more reps after the daily sheet.',
  },
  {
    id: 'sports',
    title: 'Sports Krillion',
    href: '/sports-krillion',
    status: 'Play anytime · themed pack',
    kind: 'play_anytime',
    blurb: 'Sports-themed rare answers — open and play, no fake daily key.',
  },
  {
    id: 'animal',
    title: 'Animal Krillion',
    href: '/krillion-animal',
    status: 'Play anytime · themed pack',
    kind: 'play_anytime',
    blurb: 'Creature deep cuts beyond the first animal everyone types.',
  },
  {
    id: 'science',
    title: 'Science Krillion',
    href: '/science-krillion',
    status: 'Play anytime · themed pack',
    kind: 'play_anytime',
    blurb: 'Lab-bench and field-science prompts with the same rarity ladder.',
  },
  {
    id: 'wordplay',
    title: 'Wordplay Krillion',
    href: '/wordplay-krillion',
    status: 'Play anytime · themed pack',
    kind: 'play_anytime',
    blurb: 'Letter games and clever language picks — play the pack itself.',
  },
  {
    id: 'nfl',
    title: 'NFL Krillion',
    href: '/nfl-krillion',
    status: 'Play anytime · themed pack',
    kind: 'play_anytime',
    blurb: 'Gridiron deep cuts — link goes to the playable game, not a spoiler sheet.',
  },
  {
    id: 'marvel',
    title: 'Marvel Krillion',
    href: '/variant-marvel-krillion',
    status: 'Play anytime · themed pack',
    kind: 'play_anytime',
    blurb: 'Fan-made Marvel-themed rare-answer dive you can open anytime.',
  },
  {
    id: 'stranger-things',
    title: 'Stranger Things Krillion',
    href: '/stranger-things-krillion',
    status: 'Play anytime · themed pack',
    kind: 'play_anytime',
    blurb: 'Upside-Down trivia energy — play the mode, don’t farm a fake daily key.',
  },
  {
    id: 'geography',
    title: 'Geography Krillion',
    href: '/geography-krillion',
    status: 'Play anytime · themed pack',
    kind: 'play_anytime',
    blurb: 'Places and map-edge answers beyond the first capital everyone names.',
  },
];
