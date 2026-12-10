'use client';

import { useState } from 'react';
import Link from 'next/link';
import { bodyFont, pixelFont } from '@/lib/fonts';
import type { AnswersDiveDay } from '@/lib/krillion-answers-seo/types';
import { formatLongDate } from '@/lib/krillion-answers-seo/format';
import {
  answersArchivePath,
  answersBestPicksAnchorId,
  answersPromptNavAnchorId,
  answersTodayPath,
} from '@/lib/krillion-answers-seo/urls';

export default function AnswersPlayFirst({ day }: { day: AnswersDiveDay }) {
  const [shared, setShared] = useState(false);
  const longDate = formatLongDate(day.date);

  const share = async () => {
    const url =
      typeof window !== 'undefined'
        ? `${window.location.origin}${answersTodayPath()}`
        : answersTodayPath();
    const text = `Krillion Answers Today — Dive #${day.diveNumber} (${longDate})`;
    try {
      if (navigator.share) {
        await navigator.share({ title: text, text, url });
      } else {
        await navigator.clipboard.writeText(`${text}\n${url}`);
      }
      setShared(true);
      window.setTimeout(() => setShared(false), 1600);
    } catch {
      /* user cancelled share */
    }
  };

  return (
    <section className="mx-auto w-full max-w-5xl px-4 pt-8 sm:px-6">
      <div className="rounded-2xl border border-emerald-400/25 bg-gradient-to-br from-emerald-500/10 to-[#07122b]/90 px-4 py-5 sm:px-5">
        <p
          className={`${pixelFont.className} text-[8px] tracking-wider text-emerald-300`}
        >
          KRILLIONPRO ONLY · PLAY FIRST
        </p>
        <h2
          className={`${bodyFont.className} mt-1 text-lg font-bold text-white sm:text-xl`}
        >
          Haven’t finished Dive #{day.diveNumber} yet?
        </h2>
        <p className={`${bodyFont.className} mt-2 max-w-3xl text-sm leading-relaxed text-slate-300`}>
          This page is the full answer index for {longDate}. If you still want a fair
          run, play the live Daily Dive first — then come back for hints, search, or
          the cheat sheet. Answer farms don’t send you into a real board; we do.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href="/daily-challenge"
            className={`${bodyFont.className} rounded-full border border-emerald-300/50 bg-emerald-400/20 px-3 py-1.5 text-xs font-semibold text-emerald-50 hover:bg-emerald-400/30`}
          >
            Play today’s Daily Dive →
          </Link>
          <a
            href={`#${answersPromptNavAnchorId()}`}
            className={`${bodyFont.className} rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-cyan-400/35`}
          >
            Jump to prompts
          </a>
          <a
            href={`#${answersBestPicksAnchorId()}`}
            className={`${bodyFont.className} rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-cyan-400/35`}
          >
            100-pt cheat sheet
          </a>
          <button
            type="button"
            onClick={share}
            className={`${bodyFont.className} rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-cyan-400/35`}
          >
            {shared ? 'Link copied' : 'Share today’s dive'}
          </button>
          <Link
            href={answersArchivePath()}
            className={`${bodyFont.className} rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-cyan-400/35`}
          >
            Past answers archive
          </Link>
        </div>
      </div>
    </section>
  );
}
