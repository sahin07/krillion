import Link from 'next/link';
import { bodyFont, pixelFont } from '@/lib/fonts';
import type { AnswersDiveDay } from '@/lib/krillion-answers-seo/types';
import {
  answersBestPicksAnchorId,
  answersPromptAnchorId,
  answersPromptNavAnchorId,
} from '@/lib/krillion-answers-seo/urls';

export default function AnswersPromptJump({ day }: { day: AnswersDiveDay }) {
  return (
    <section
      id={answersPromptNavAnchorId()}
      className="mx-auto w-full max-w-5xl px-4 pt-10 sm:px-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p
            className={`${pixelFont.className} text-[8px] tracking-wider text-cyan-400/90`}
          >
            JUMP TO A PROMPT
          </p>
          <h2
            className={`${bodyFont.className} mt-1 text-xl font-bold text-white sm:text-2xl`}
          >
            All {day.totals.promptCount} prompts in Dive #{day.diveNumber}
          </h2>
        </div>
        <p className={`${bodyFont.className} text-sm text-slate-400`}>
          {day.totals.answersIndexed.toLocaleString('en-US')} answers indexed
          <span className="mx-2 text-slate-600">/</span>
          {day.totals.gems} One in a Krillion
        </p>
      </div>

      <ol className="mt-5 grid gap-2 sm:grid-cols-2">
        {day.prompts.map((prompt) => (
          <li key={prompt.id}>
            <Link
              href={`#${answersPromptAnchorId(prompt.index)}`}
              className={`${bodyFont.className} flex items-start gap-3 rounded-xl border border-white/10 bg-[#07122b]/80 px-3 py-3 transition hover:border-cyan-400/35 hover:bg-cyan-400/5`}
            >
              <span
                className={`${pixelFont.className} mt-0.5 text-[9px] text-cyan-300`}
              >
                {String(prompt.index).padStart(2, '0')}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-slate-100">
                  {prompt.prompt}
                </span>
                <span className="mt-0.5 block text-xs text-slate-400">
                  {prompt.acceptedCount.toLocaleString('en-US')} accepted answers
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <p className={`${bodyFont.className} mt-4 text-sm text-slate-400`}>
        Prefer the gems first?{' '}
        <a
          href={`#${answersBestPicksAnchorId()}`}
          className="font-semibold text-cyan-300 hover:underline"
        >
          Open the 100-pt cheat sheet ↓
        </a>
      </p>
    </section>
  );
}
