import Link from 'next/link';
import { bodyFont, pixelFont } from '@/lib/fonts';
import type { AnswersArchiveItem, AnswersDiveDay } from '@/lib/krillion-answers-seo/types';
import { formatLongDate } from '@/lib/krillion-answers-seo/format';
import { buildAnswersDateRail } from '@/lib/krillion-answers-seo/nav';
import {
  answersDayPath,
  answersTodayPath,
} from '@/lib/krillion-answers-seo/urls';
import { cn } from '@/lib/utils';

export default function AnswersArchiveView({
  items,
  latest,
}: {
  items: AnswersArchiveItem[];
  latest: AnswersDiveDay | null;
}) {
  const rail = latest ? buildAnswersDateRail(latest, 'archive', items) : [];

  return (
    <main className="min-w-0 flex-1 overflow-x-hidden bg-[#040816] text-slate-200">
        <header className="border-b border-cyan-500/10">
          <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
            <p
              className={`${pixelFont.className} text-[8px] tracking-wider text-cyan-400`}
            >
              ARCHIVE
            </p>
            <h1
              className={`${pixelFont.className} mt-2 text-[clamp(1.2rem,4vw,2.2rem)] leading-tight text-white`}
            >
              Krillion Answers Archive
            </h1>
            <p
              className={`${bodyFont.className} mt-3 max-w-2xl text-base text-slate-300`}
            >
              Past Daily Dive answer sheets by UTC date. Open any dive for the
              full cheat sheet, search, and per-prompt breakdowns.
            </p>

            {rail.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {rail.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={cn(
                      bodyFont.className,
                      'inline-flex flex-col rounded-xl border px-3 py-2 text-left transition',
                      item.active
                        ? 'border-cyan-300/50 bg-cyan-400/15 text-cyan-50'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/30 hover:text-white'
                    )}
                    aria-current={item.active ? 'page' : undefined}
                  >
                    <span className="text-xs font-semibold sm:text-sm">
                      {item.label}
                    </span>
                    {item.sublabel ? (
                      <span className="text-[10px] text-slate-400">
                        {item.sublabel}
                      </span>
                    ) : null}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </header>

        <section className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
          {items.length === 0 ? (
            <p className={`${bodyFont.className} text-slate-400`}>
              No archived dives yet.
            </p>
          ) : (
            <ul className="space-y-2">
              {items.map((item) => (
                <li key={item.date}>
                  <Link
                    href={answersDayPath(item.date)}
                    className={`${bodyFont.className} flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#07122b]/80 px-4 py-4 transition hover:border-cyan-400/35`}
                  >
                    <span>
                      <span className="block font-bold text-white">
                        Dive #{item.diveNumber} · {formatLongDate(item.date)}
                      </span>
                      <span className="mt-1 block text-sm text-slate-400">
                        {item.promptCount} prompts ·{' '}
                        {item.answersIndexed.toLocaleString('en-US')} answers
                        indexed
                      </span>
                    </span>
                    <span className="text-sm font-semibold text-cyan-300">
                      Open →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <p className={`${bodyFont.className} mt-8 text-sm text-slate-400`}>
            Looking for the live sheet?{' '}
            <Link
              href={answersTodayPath()}
              className="font-semibold text-cyan-300 hover:underline"
            >
              Krillion Answers Today →
            </Link>
          </p>
        </section>
    </main>
  );
}
