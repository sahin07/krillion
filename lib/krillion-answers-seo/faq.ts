import type { AnswersDiveDay, AnswersSeoFaqItem } from './types';
import { formatLongDate } from './format';

export type { AnswersSeoFaqItem };

/** Dated FAQ copy for the SEO answers today page (also feeds FAQPage JSON-LD). */
export function buildAnswersSeoFaqs(day: AnswersDiveDay): AnswersSeoFaqItem[] {
  if (Array.isArray(day.seoFaqs) && day.seoFaqs.length > 0) {
    return day.seoFaqs.filter((item) => item?.question && item?.answer);
  }

  const longDate = formatLongDate(day.date);
  const firstPrompt = day.prompts[0]?.prompt ?? 'today’s first prompt';
  const gemExample = day.prompts[0]?.gem.label ?? 'a One in a Krillion pick';

  return [
    {
      question: `What are the Krillion answers for ${longDate}?`,
      answer: `Dive #${day.diveNumber} on ${longDate} has ${day.totals.promptCount} prompts and ${day.totals.answersIndexed.toLocaleString('en-US')} indexed answers across ${day.totals.tiersInPlay} rarity tiers. Use the search box and per-prompt modules on this page to look up exact labels, points, and progressive hints.`,
    },
    {
      question: 'What is a One in a Krillion answer?',
      answer: `A One in a Krillion answer is the 100-point top tier — the rarest accepted pick for a prompt. Dive #${day.diveNumber} lists ${day.totals.gems} featured 100-pt gems (example: “${gemExample}”).`,
    },
    {
      question: 'How do I check the answer I played?',
      answer:
        'Open the matching prompt module, or type your guess into the page search. Matching answers show their tier label and exact point value so you can confirm what landed.',
    },
    {
      question: 'What is a good Krillion score and how do I avoid Too Clever (15 pts)?',
      answer:
        'Chase rarer tiers (60–100 pts) instead of clever-but-common traps. Too Clever (15 pts) and Plankton (10 pts) are the shallow bands — progressive hints and the 100-pt cheat sheet steer you away from those.',
    },
    {
      question: 'When does Krillion reset each day?',
      answer:
        'The Daily Dive board resets on the UTC calendar day. This page’s “Updated … UTC” line and dated title refresh with each new dive so search results stay day-accurate.',
    },
    {
      question: 'Does Krillion have a fixed answer list?',
      answer: `Each dive has its own accepted set. Dive #${day.diveNumber} indexes ${day.totals.answersIndexed.toLocaleString('en-US')} answers across the prompts below — not a forever-static global list.`,
    },
    {
      question: `What is the first prompt in Dive #${day.diveNumber}?`,
      answer: `Prompt 01 is “${firstPrompt}.” Jump links at the top of the page skip straight to each prompt’s hints and ranked answers.`,
    },
  ];
}
