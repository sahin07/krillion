import Link from 'next/link';
import { Check } from 'lucide-react';
import { bodyFont, pixelFont } from '@/lib/fonts';
import type {
  AnswersArchiveItem,
  AnswersDiveDay,
} from '@/lib/krillion-answers-seo/types';
import {
  ANSWERS_DISCOVER_LINKS,
  buildAnswersDateRail,
  type AnswersDateRailActive,
} from '@/lib/krillion-answers-seo/nav';
import {
  formatLongDate,
  formatUpdatedUtc,
} from '@/lib/krillion-answers-seo/format';
import { cn } from '@/lib/utils';

export default function AnswersHero({
  day,
  railFrom,
  railActive = 'today',
  archive = [],
}: {
  day: AnswersDiveDay;
  /** Latest dive used to build a stable Today/Yesterday rail. Defaults to `day`. */
  railFrom?: AnswersDiveDay;
  railActive?: AnswersDateRailActive;
  /** Only dates present here become dated rail links (no 404s). */
  archive?: AnswersArchiveItem[];
}) {
  const longDate = formatLongDate(day.date);
  const updated = formatUpdatedUtc(day.updatedAt);
  const rail = buildAnswersDateRail(railFrom ?? day, railActive, archive);

  return (
    <header className="relative overflow-x-hidden border-b border-cyan-500/10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.12),_transparent_55%),linear-gradient(180deg,#040816_0%,#061428_100%)]"
      />

      <div className="relative mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
        <p
          className={`${pixelFont.className} text-[8px] tracking-[0.18em] text-cyan-300/90 sm:text-[9px]`}
        >
          DAILY ANSWER INDEX · UTC
        </p>

        <h1
          className={`${pixelFont.className} mt-3 max-w-full break-words text-[clamp(1.15rem,4vw,2.2rem)] leading-tight text-white [text-shadow:3px_0_0_#0e7490,-2px_0_0_#22d3ee]`}
        >
          Krillion Answers Today
        </h1>

        <p
          className={`${bodyFont.className} mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg`}
        >
          <span className="font-semibold text-white">{day.totals.promptCount} prompts</span>
          {' and '}
          <span className="font-semibold text-cyan-200">
            {day.totals.answersIndexed.toLocaleString('en-US')} accepted answers
          </span>
          {' from the '}
          <span className="font-semibold text-white">{longDate}</span>
          {' dive, ranked across '}
          <span className="font-semibold text-white">
            {day.totals.tiersInPlay} rarity tiers
          </span>
          {' with exact point values.'}
        </p>

        <div className="mt-7 flex min-w-0 flex-col gap-4 lg:flex-row lg:items-stretch">
          <div className="min-w-0 shrink-0 rounded-2xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-4 lg:w-64">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300">
                <Check className="h-3.5 w-3.5" aria-hidden />
              </span>
              <span
                className={`${pixelFont.className} text-[10px] tracking-wider text-cyan-100`}
              >
                Dive #{day.diveNumber}
              </span>
            </div>
            <p className={`${bodyFont.className} mt-2 text-sm font-semibold text-white`}>
              {longDate}
            </p>
            <p className={`${bodyFont.className} mt-1 text-xs text-cyan-100/80`}>
              {updated}
            </p>
          </div>

          <div className="min-w-0 flex-1">
            <p
              className={`${pixelFont.className} mb-2 text-[7px] tracking-wider text-slate-400`}
            >
              DATE RAIL
            </p>
            <div className="flex flex-wrap gap-2">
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
                  <span className="text-xs font-semibold sm:text-sm">{item.label}</span>
                  {item.sublabel ? (
                    <span className="text-[10px] text-slate-400">{item.sublabel}</span>
                  ) : null}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <aside className="mt-8 rounded-2xl border border-white/10 bg-[#07122b]/70 px-4 py-4">
          <p
            className={`${pixelFont.className} text-[7px] tracking-wider text-amber-300/90`}
          >
            DISCOVER MORE
          </p>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
            {ANSWERS_DISCOVER_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`${bodyFont.className} text-sm font-semibold text-cyan-300 hover:underline`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </header>
  );
}
