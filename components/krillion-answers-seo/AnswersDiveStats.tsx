import Link from 'next/link';
import { bodyFont, pixelFont } from '@/lib/fonts';
import { ANSWERS_TIER_META, type AnswersDiveDay } from '@/lib/krillion-answers-seo/types';
import {
  answersPromptAnchorId,
  answersPromptPath,
} from '@/lib/krillion-answers-seo/urls';

export default function AnswersDiveStats({ day }: { day: AnswersDiveDay }) {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
      <p
        className={`${pixelFont.className} text-[8px] tracking-wider text-cyan-400`}
      >
        DIVE STATS
      </p>
      <h2
        className={`${bodyFont.className} mt-1 text-xl font-bold text-white sm:text-2xl`}
      >
        Every prompt & rarity breakdown in Dive #{day.diveNumber}
      </h2>
      <p className={`${bodyFont.className} mt-2 max-w-3xl text-sm text-slate-400`}>
        Dive #{day.diveNumber} indexes{' '}
        {day.totals.answersIndexed.toLocaleString('en-US')} answers across{' '}
        {day.totals.promptCount} prompts with {day.totals.gems} featured 100-pt
        gems. Common traps below are the shallow Plankton / Too Clever picks to
        avoid.
      </p>

      <div className="mt-5 overflow-x-auto rounded-2xl border border-white/10">
        <table className={`${bodyFont.className} w-full min-w-[36rem] text-left text-sm`}>
          <thead className="bg-white/5 text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-3 py-3 font-semibold">#</th>
              <th className="px-3 py-3 font-semibold">Daily Dive Prompt</th>
              <th className="px-3 py-3 font-semibold">Accepted</th>
              <th className="px-3 py-3 font-semibold">100-Pt Gems</th>
              <th className="px-3 py-3 font-semibold">Common Trap (10–15 pts)</th>
            </tr>
          </thead>
          <tbody>
            {day.prompts.map((prompt) => {
              const trap = prompt.commonTrap;
              return (
                <tr key={prompt.id} className="border-t border-white/10 align-top">
                  <td className="px-3 py-3 text-cyan-300">
                    {String(prompt.index).padStart(2, '0')}
                  </td>
                  <td className="px-3 py-3">
                    <Link
                      href={`#${answersPromptAnchorId(prompt.index)}`}
                      className="font-semibold text-white hover:text-cyan-200"
                    >
                      {prompt.prompt}
                    </Link>
                    <div className="mt-1">
                      <Link
                        href={answersPromptPath(day.date, prompt.slug)}
                        className="text-xs text-cyan-400/80 hover:underline"
                      >
                        Full breakdown →
                      </Link>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-slate-300">
                    {prompt.acceptedCount.toLocaleString('en-US')}
                  </td>
                  <td className="px-3 py-3 text-emerald-200">
                    {prompt.gemCount} · {prompt.gem.label}
                  </td>
                  <td className="px-3 py-3 text-slate-400">
                    {trap ? (
                      <>
                        <span className="font-semibold text-amber-200/90">
                          {trap.label}
                        </span>
                        {' · '}
                        {trap.points} pts · {ANSWERS_TIER_META[trap.tier].label}
                      </>
                    ) : (
                      '—'
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
