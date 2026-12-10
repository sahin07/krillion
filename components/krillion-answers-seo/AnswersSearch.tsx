'use client';

import { useMemo, useState } from 'react';
import { bodyFont, pixelFont } from '@/lib/fonts';
import {
  ANSWERS_TIER_META,
  type AnswersDiveDay,
  type AnswersTierId,
} from '@/lib/krillion-answers-seo/types';
import { answersPromptAnchorId } from '@/lib/krillion-answers-seo/urls';

type FlatHit = {
  label: string;
  note?: string;
  tier: AnswersTierId;
  points: number;
  promptIndex: number;
  prompt: string;
};

function flattenDay(day: AnswersDiveDay): FlatHit[] {
  const hits: FlatHit[] = [];
  for (const prompt of day.prompts) {
    for (const bucket of prompt.tiers) {
      for (const answer of bucket.answers) {
        hits.push({
          label: answer.label,
          note: answer.note,
          tier: bucket.tier,
          points: bucket.points,
          promptIndex: prompt.index,
          prompt: prompt.prompt,
        });
      }
    }
  }
  return hits;
}

export default function AnswersSearch({ day }: { day: AnswersDiveDay }) {
  const [query, setQuery] = useState('');
  const all = useMemo(() => flattenDay(day), [day]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return all
      .filter((hit) => hit.label.toLowerCase().includes(q))
      .slice(0, 40);
  }, [all, query]);

  return (
    <section className="mx-auto w-full max-w-5xl px-4 pt-10 sm:px-6">
      <div className="rounded-2xl border border-cyan-500/20 bg-[#07122b]/80 px-4 py-5 sm:px-5">
        <p
          className={`${pixelFont.className} text-[8px] tracking-wider text-cyan-400`}
        >
          SEARCH EVERY ANSWER
        </p>
        <h2
          className={`${bodyFont.className} mt-1 text-lg font-bold text-white sm:text-xl`}
        >
          Type any answer you played to see its rarity tier and point value
        </h2>

        <label className="mt-4 block">
          <span className="sr-only">Search answers</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${day.totals.answersIndexed.toLocaleString('en-US')} answers…`}
            className={`${bodyFont.className} w-full rounded-xl border border-white/15 bg-[#040816] px-4 py-3 text-sm text-white outline-none ring-cyan-400/40 placeholder:text-slate-500 focus:border-cyan-400/50 focus:ring-2`}
          />
        </label>

        <div className="mt-3 flex flex-wrap gap-2">
          <span
            className={`${bodyFont.className} rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300`}
          >
            {day.totals.answersIndexed.toLocaleString('en-US')} answers indexed
          </span>
          <span
            className={`${bodyFont.className} rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-xs text-emerald-200`}
          >
            {day.totals.gems} One in a Krillion
          </span>
          <span
            className={`${bodyFont.className} rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300`}
          >
            {day.totals.tiersInPlay} rarity tiers in play
          </span>
        </div>

        {query.trim() ? (
          <div className="mt-4">
            <p className={`${bodyFont.className} text-xs text-slate-400`}>
              {matches.length === 0
                ? 'No matches on this page’s indexed lists.'
                : `Showing ${matches.length} match${matches.length === 1 ? '' : 'es'}${
                    matches.length === 40 ? ' (capped)' : ''
                  }.`}
            </p>
            <ul className="mt-2 max-h-72 space-y-2 overflow-y-auto pr-1">
              {matches.map((hit) => (
                <li
                  key={`${hit.promptIndex}-${hit.tier}-${hit.label}`}
                  className="rounded-lg border border-white/10 bg-[#040816]/80 px-3 py-2"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span
                      className={`${bodyFont.className} font-semibold text-white`}
                    >
                      {hit.label}
                    </span>
                    <span
                      className={`${pixelFont.className} text-[8px] text-cyan-300`}
                    >
                      {ANSWERS_TIER_META[hit.tier].short} ·{' '}
                      {ANSWERS_TIER_META[hit.tier].label}
                    </span>
                  </div>
                  <p className={`${bodyFont.className} mt-0.5 text-xs text-slate-400`}>
                    Prompt {hit.promptIndex}: {hit.prompt}{' '}
                    <a
                      href={`#${answersPromptAnchorId(hit.promptIndex)}`}
                      className="text-cyan-400 hover:underline"
                    >
                      Jump →
                    </a>
                  </p>
                </li>
              ))}
            </ul>
            {query.trim() ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                className={`${bodyFont.className} mt-3 text-xs font-semibold text-cyan-300 hover:underline`}
              >
                Clear search
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
