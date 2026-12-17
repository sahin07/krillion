import Link from 'next/link';
import { Check } from 'lucide-react';
import AnswersPromptModule from '@/components/krillion-answers-seo/AnswersPromptModule';
import AnswersScoringTable from '@/components/krillion-answers-seo/AnswersScoringTable';
import AnswersCountdown from '@/components/krillion-answers-seo/AnswersCountdown';
import AnswersArcadeBand from '@/components/krillion-answers-seo/AnswersArcadeBand';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { buildPromptEditorial } from '@/lib/krillion-answers-seo/day-brief';
import type { AnswersDiveDay, AnswersPrompt } from '@/lib/krillion-answers-seo/types';
import {
  formatLongDate,
  formatUpdatedUtc,
} from '@/lib/krillion-answers-seo/format';
import {
  answersDayPath,
  answersPromptPath,
  answersTodayPath,
} from '@/lib/krillion-answers-seo/urls';

export default function AnswersPromptChildView({
  day,
  prompt,
}: {
  day: AnswersDiveDay;
  prompt: AnswersPrompt;
}) {
  const longDate = formatLongDate(day.date);
  const editorial = buildPromptEditorial(day, prompt);

  return (
    <main className="min-w-0 flex-1 overflow-x-hidden bg-[#040816] text-slate-200">
        <header className="border-b border-cyan-500/10">
          <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
            <nav
              aria-label="Breadcrumb"
              className={`${bodyFont.className} text-sm text-slate-400`}
            >
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-cyan-300">
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href={answersTodayPath()} className="hover:text-cyan-300">
                    Answers Today
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link
                    href={answersDayPath(day.date)}
                    className="hover:text-cyan-300"
                  >
                    {longDate}
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="text-cyan-200">Prompt {prompt.index}</li>
              </ol>
            </nav>

            <p
              className={`${pixelFont.className} mt-6 text-[8px] tracking-wider text-cyan-400`}
            >
              Prompt {prompt.index} of {day.totals.promptCount} · Dive #
              {day.diveNumber}
            </p>
            <h1
              className={`${bodyFont.className} mt-2 text-[clamp(1.4rem,4vw,2.2rem)] font-bold leading-tight text-white`}
            >
              {prompt.prompt}
            </h1>
            <p
              className={`${bodyFont.className} mt-3 max-w-3xl text-base leading-relaxed text-slate-300`}
            >
              All {prompt.acceptedCount.toLocaleString('en-US')} accepted answers
              for “{prompt.prompt}” from {longDate}, ranked across{' '}
              {day.totals.tiersInPlay} rarity tiers with exact point values.
              Featured 100-pt gem: “{prompt.gem.label}”.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-2xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300">
                <Check className="h-3.5 w-3.5" aria-hidden />
              </span>
              <div>
                <p
                  className={`${pixelFont.className} text-[9px] tracking-wider text-cyan-100`}
                >
                  Dive #{day.diveNumber}
                </p>
                <p className={`${bodyFont.className} text-xs text-cyan-100/80`}>
                  {longDate} · {formatUpdatedUtc(day.updatedAt)}
                </p>
              </div>
            </div>
          </div>
        </header>

        <section className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
          <section
            aria-labelledby="prompt-editorial-heading"
            className="mb-10 max-w-3xl"
          >
            <h2
              id="prompt-editorial-heading"
              className={`${displayFont.className} text-xl font-bold text-white sm:text-2xl`}
            >
              {editorial.headline}
            </h2>
            <div
              className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}
            >
              {editorial.paragraphs.map((p) => (
                <p key={p.slice(0, 56)}>{p}</p>
              ))}
            </div>
          </section>

          <AnswersPromptModule
            prompt={prompt}
            date={day.date}
            promptCount={day.totals.promptCount}
          />

          <aside className="mt-8 rounded-2xl border border-white/10 bg-[#07122b]/70 px-4 py-4">
            <p
              className={`${pixelFont.className} text-[7px] tracking-wider text-slate-400`}
            >
              OTHER PROMPTS IN THIS DIVE
            </p>
            <ul className="mt-2 space-y-1.5">
              {day.prompts.map((p) => (
                <li key={p.id}>
                  <Link
                    href={answersPromptPath(day.date, p.slug)}
                    className={`${bodyFont.className} text-sm font-semibold ${
                      p.index === prompt.index
                        ? 'text-cyan-200'
                        : 'text-slate-300 hover:text-cyan-300'
                    }`}
                    aria-current={p.index === prompt.index ? 'page' : undefined}
                  >
                    {String(p.index).padStart(2, '0')} · {p.prompt}
                  </Link>
                </li>
              ))}
            </ul>
            <p className={`${bodyFont.className} mt-3 text-sm`}>
              <Link
                href={answersDayPath(day.date)}
                className="font-semibold text-cyan-300 hover:underline"
              >
                ← Full dive answers for {longDate}
              </Link>
            </p>
          </aside>
        </section>

        <AnswersScoringTable />
        <AnswersCountdown />
        <AnswersArcadeBand />
    </main>
  );
}
