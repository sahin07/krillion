'use client';

import { useState } from 'react';
import Link from 'next/link';
import { bodyFont, pixelFont } from '@/lib/fonts';
import type { AnswersDiveDay } from '@/lib/krillion-answers-seo/types';
import {
  answersBestPicksAnchorId,
  answersPromptAnchorId,
  answersPromptPath,
} from '@/lib/krillion-answers-seo/urls';
import CopyButton from './CopyButton';

export default function AnswersCheatSheet({ day }: { day: AnswersDiveDay }) {
  const [open, setOpen] = useState(true);

  return (
    <section
      id={answersBestPicksAnchorId()}
      className="mx-auto w-full max-w-5xl px-4 pt-10 sm:px-6"
    >
      <div className="overflow-hidden rounded-2xl border border-amber-400/30 bg-gradient-to-b from-amber-500/10 to-[#07122b]/90">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-amber-400/20 px-4 py-4 sm:px-5">
          <div>
            <p
              className={`${pixelFont.className} text-[8px] tracking-wider text-amber-300`}
            >
              100-PT CHEAT SHEET
            </p>
            <h2
              className={`${bodyFont.className} mt-1 text-lg font-bold text-white sm:text-xl`}
            >
              Best “One in a Krillion” answers for Dive #{day.diveNumber} (all{' '}
              {day.totals.promptCount} prompts)
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`${bodyFont.className} rounded-full border border-amber-300/40 bg-amber-400/15 px-3 py-1.5 text-xs font-semibold text-amber-100 hover:bg-amber-400/25`}
          >
            {open ? 'Hide picks' : 'Reveal 100-pt picks'}
          </button>
        </div>

        {open ? (
          <div className="px-4 py-4 sm:px-5 sm:py-5">
            <p className={`${bodyFont.className} text-sm leading-relaxed text-slate-300`}>
              One-click 100-point One in a Krillion (1,000m) and 85-point Deep Cut
              backup picks for every prompt in Dive #{day.diveNumber}. Want a nudge
              without spoilers first?{' '}
              <Link
                href="/guides/answers-today"
                className="font-semibold text-cyan-300 hover:underline"
              >
                Open today’s spoiler-free hints →
              </Link>
            </p>

            <ol className="mt-5 space-y-4">
              {day.prompts.map((prompt) => {
                const backup =
                  prompt.deepCutBackup?.label ??
                  prompt.tiers.find((t) => t.tier === 'deep_cut')?.answers[0]
                    ?.label ??
                  '—';

                return (
                  <li
                    key={prompt.id}
                    className="rounded-xl border border-white/10 bg-[#040816]/60 px-3 py-3 sm:px-4"
                  >
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <span
                        className={`${pixelFont.className} text-[9px] text-amber-300`}
                      >
                        {String(prompt.index).padStart(2, '0')}
                      </span>
                      <Link
                        href={`#${answersPromptAnchorId(prompt.index)}`}
                        className={`${bodyFont.className} font-semibold text-white hover:text-cyan-200`}
                      >
                        {prompt.prompt}
                      </Link>
                    </div>
                    <p className={`${bodyFont.className} mt-1 text-xs text-slate-400`}>
                      {prompt.acceptedCount.toLocaleString('en-US')} accepted
                      answers · {prompt.gemCount} × 100-pt gem
                      {prompt.gem.note ? (
                        <>
                          {' '}
                          · Note: {prompt.gem.note}
                        </>
                      ) : null}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <span
                        className={`${pixelFont.className} text-[8px] text-emerald-300`}
                      >
                        100 PTS
                      </span>
                      <span
                        className={`${bodyFont.className} text-base font-bold text-emerald-100`}
                      >
                        {prompt.gem.label}
                      </span>
                      <CopyButton text={prompt.gem.label} />
                      <span className={`${bodyFont.className} text-xs text-slate-500`}>
                        85-pt backup:
                      </span>
                      <code
                        className={`${bodyFont.className} rounded bg-white/5 px-1.5 py-0.5 text-xs text-cyan-200`}
                      >
                        {backup}
                      </code>
                      <CopyButton text={backup} />
                    </div>

                    <p className={`${bodyFont.className} mt-2 text-xs text-slate-500`}>
                      <Link
                        href={answersPromptPath(day.date, prompt.slug)}
                        className="text-cyan-400/80 hover:underline"
                      >
                        Full prompt breakdown →
                      </Link>
                    </p>
                  </li>
                );
              })}
            </ol>

            <p className={`${bodyFont.className} mt-5 text-sm text-slate-400`}>
              Need gentle clues instead? Jump to each prompt’s progressive hints
              below, starting at{' '}
              <a
                href={`#${answersPromptAnchorId(1)}`}
                className="font-semibold text-cyan-300 hover:underline"
              >
                Prompt 01 →
              </a>
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
