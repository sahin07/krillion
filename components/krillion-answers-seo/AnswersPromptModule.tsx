'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { bodyFont, pixelFont } from '@/lib/fonts';
import {
  ANSWERS_TIER_DISPLAY_ORDER,
  ANSWERS_TIER_META,
  type AnswersPrompt,
  type AnswersTierBucket,
  type AnswersTierId,
} from '@/lib/krillion-answers-seo/types';
import {
  answersPromptAnchorId,
  answersPromptNavAnchorId,
  answersPromptPath,
} from '@/lib/krillion-answers-seo/urls';
import CopyButton from './CopyButton';
import { cn } from '@/lib/utils';

const INITIAL_SHOW = 40;
const LOAD_MORE = 250;

function TierPanel({
  promptIndex,
  bucket,
}: {
  promptIndex: number;
  bucket: AnswersTierBucket;
}) {
  const [open, setOpen] = useState(bucket.tier === 'one_in_a_krillion');
  const [shown, setShown] = useState(
    Math.min(INITIAL_SHOW, bucket.answers.length)
  );
  const meta = ANSWERS_TIER_META[bucket.tier];
  const visible = bucket.answers.slice(0, shown);
  const remaining = Math.max(0, bucket.answers.length - shown);
  const panelId = `krillion-prompt-${promptIndex}-${bucket.tier}`;

  return (
    <details
      id={panelId}
      open={open}
      onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)}
      className="rounded-xl border border-white/10 bg-[#040816]/70"
    >
      <summary
        className={`${bodyFont.className} cursor-pointer list-none px-3 py-3 sm:px-4`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-semibold text-white">
            <span className="text-cyan-300">{meta.short}</span>
            {' · '}
            {meta.label}
          </span>
          <span className="text-xs text-slate-400">
            {bucket.count.toLocaleString('en-US')} answer
            {bucket.count === 1 ? '' : 's'} · {open ? 'Hide' : 'Show'}
          </span>
        </div>
      </summary>

      <div className="border-t border-white/10 px-3 py-3 sm:px-4">
        {bucket.tier === 'one_in_a_krillion' ? (
          <p className={`${bodyFont.className} mb-3 text-sm text-slate-400`}>
            The rarest possible answer — almost no player finds it.
            {bucket.answers[0]?.note ? (
              <> Featured note: {bucket.answers[0].note}</>
            ) : null}
          </p>
        ) : null}
        {bucket.tier === 'deep_cut' ? (
          <p className={`${bodyFont.className} mb-3 text-sm text-slate-400`}>
            Genuinely obscure. Most players never think of it.
          </p>
        ) : null}

        <ul className="space-y-1.5">
          {visible.map((answer) => (
            <li
              key={answer.label}
              className="flex flex-wrap items-baseline justify-between gap-2 rounded-lg bg-white/[0.03] px-2 py-1.5"
            >
              <span className={`${bodyFont.className} text-sm text-slate-100`}>
                {answer.label}
                {answer.note ? (
                  <span className="ml-2 text-xs text-slate-500">{answer.note}</span>
                ) : null}
              </span>
              <CopyButton text={answer.label} />
            </li>
          ))}
        </ul>

        {remaining > 0 ? (
          <button
            type="button"
            onClick={() =>
              setShown((n) => Math.min(bucket.answers.length, n + LOAD_MORE))
            }
            className={`${bodyFont.className} mt-3 text-xs font-semibold text-cyan-300 hover:underline`}
          >
            Load {Math.min(LOAD_MORE, remaining)} more answers · {shown} of{' '}
            {bucket.answers.length} shown
          </button>
        ) : bucket.answers.length > INITIAL_SHOW ? (
          <p className={`${bodyFont.className} mt-3 text-xs text-slate-500`}>
            All {bucket.answers.length} listed answers shown
            {bucket.count > bucket.answers.length
              ? ` (${bucket.count.toLocaleString('en-US')} in tier total)`
              : ''}
            .
          </p>
        ) : null}
      </div>
    </details>
  );
}

export default function AnswersPromptModule({
  prompt,
  date,
  promptCount,
}: {
  prompt: AnswersPrompt;
  date: string;
  promptCount: number;
}) {
  const [completed, setCompleted] = useState(false);
  const [hintsOpen, setHintsOpen] = useState(false);

  const orderedTiers = useMemo(() => {
    const map = new Map<AnswersTierId, AnswersTierBucket>();
    for (const t of prompt.tiers) map.set(t.tier, t);
    return ANSWERS_TIER_DISPLAY_ORDER.map((id) => map.get(id)).filter(
      (t): t is AnswersTierBucket => Boolean(t)
    );
  }, [prompt.tiers]);

  return (
    <article
      id={answersPromptAnchorId(prompt.index)}
      className={cn(
        'scroll-mt-24 rounded-2xl border px-4 py-5 sm:px-5',
        completed
          ? 'border-emerald-400/30 bg-emerald-500/5'
          : 'border-white/10 bg-[#07122b]/70'
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p
            className={`${pixelFont.className} text-[8px] tracking-wider text-cyan-400`}
          >
            Prompt {prompt.index} of {promptCount}
          </p>
          <h3
            className={`${bodyFont.className} mt-1 text-xl font-bold text-white sm:text-2xl`}
          >
            {prompt.prompt}
          </h3>
          <p className={`${bodyFont.className} mt-1 text-sm text-slate-400`}>
            {prompt.acceptedCount.toLocaleString('en-US')} accepted answers ·{' '}
            {orderedTiers.length} rarity tiers · {prompt.gemCount} One in a
            Krillion
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCompleted((v) => !v)}
          className={cn(
            bodyFont.className,
            'rounded-full border px-3 py-1.5 text-xs font-semibold',
            completed
              ? 'border-emerald-400/40 bg-emerald-400/15 text-emerald-100'
              : 'border-white/15 bg-white/5 text-slate-300 hover:border-cyan-400/35'
          )}
        >
          {completed ? 'Completed ✓' : 'Mark prompt as completed'}
        </button>
      </div>

      <details
        className="mt-4 rounded-xl border border-white/10 bg-[#040816]/60"
        open={hintsOpen}
        onToggle={(e) => setHintsOpen((e.target as HTMLDetailsElement).open)}
      >
        <summary
          className={`${bodyFont.className} cursor-pointer list-none px-3 py-3 font-semibold text-slate-200`}
        >
          Spoiler-free hints (3 progressive clues) ·{' '}
          <span className="text-xs font-normal text-slate-500">
            {hintsOpen ? 'Hide' : 'Show'}
          </span>
        </summary>
        <ol className="space-y-3 border-t border-white/10 px-3 py-3">
          {prompt.hints.map((hint, i) => (
            <li key={hint.title}>
              <p
                className={`${pixelFont.className} text-[8px] tracking-wider text-amber-300/90`}
              >
                Hint {i + 1} · {hint.title}
              </p>
              <p
                className={`${bodyFont.className} mt-1 text-sm leading-relaxed text-slate-300`}
              >
                {hint.body}
              </p>
            </li>
          ))}
        </ol>
      </details>

      <div className="mt-4 space-y-2">
        {orderedTiers.map((bucket) => (
          <TierPanel
            key={bucket.tier}
            promptIndex={prompt.index}
            bucket={bucket}
          />
        ))}
      </div>

      <div
        className={`${bodyFont.className} mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm`}
      >
        <Link
          href={answersPromptPath(date, prompt.slug)}
          className="font-semibold text-cyan-300 hover:underline"
        >
          Full prompt breakdown →
        </Link>
        <a
          href={`#${answersPromptNavAnchorId()}`}
          className="font-semibold text-slate-400 hover:text-cyan-200"
        >
          Back to prompts ↑
        </a>
      </div>
    </article>
  );
}
