import Link from 'next/link';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { resolveDayBrief } from '@/lib/krillion-answers-seo/day-brief';
import { formatLongDate } from '@/lib/krillion-answers-seo/format';
import type { AnswersDiveDay } from '@/lib/krillion-answers-seo/types';
import {
  answersArchivePath,
  answersBestPicksAnchorId,
  answersPromptNavAnchorId,
  answersTodayPath,
} from '@/lib/krillion-answers-seo/urls';

const HOW_TO_USE = [
  {
    n: '1',
    title: 'Check the dive badge',
    body: 'Confirm the UTC date and Dive # so you’re looking at the board you actually played.',
  },
  {
    n: '2',
    title: 'Use hints before the dump',
    body: 'Each prompt has three progressive clues. Open them if you want a nudge without reading every label.',
  },
  {
    n: '3',
    title: 'Search what you typed',
    body: 'Paste any answer into the page search to see its rarity tier and exact points.',
  },
  {
    n: '4',
    title: 'Grab the 100-pt sheet last',
    body: 'The cheat sheet is for gems and Deep Cut backups when you’re done digging yourself.',
  },
] as const;

const RELATED = [
  {
    href: '/daily-challenge',
    title: 'Play Daily Dive',
    body: 'Earn today’s depth on the live shared board before you spoil the sheet.',
  },
  {
    href: '/unlimited-krillion',
    title: 'Unlimited practice',
    body: 'Fresh sets anytime when the daily is done and you still want rare-answer reps.',
  },
  {
    href: '/what-is-too-clever-in-krillion',
    title: 'What is Too Clever in Krillion?',
    body: 'Why clever-but-common answers stall at 15 pts — and how to dig past them.',
  },
  {
    href: '/krillion-archive',
    title: 'Krillion Archive',
    body: 'Browse past prompts and dates when you’re hunting history, not just today.',
  },
  {
    href: '/games',
    title: 'Games hub',
    body: 'Sports, Animal, Science, Marvel, and more playable Krillion modes.',
  },
  {
    href: '/how-to-play-krillion',
    title: 'How to play',
    body: 'Timer, rarity ladder, and what “One in a Krillion” means in-game.',
  },
] as const;

export default function AnswersSeoArticle({ day }: { day: AnswersDiveDay }) {
  const longDate = formatLongDate(day.date);
  const brief = resolveDayBrief(day);

  return (
    <article
      id="answers-today-guide"
      aria-labelledby="answers-seo-heading"
      className="scroll-mt-20 border-t border-[#67e8f9]/15 bg-[#030914] text-slate-200"
    >
      <div className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 sm:py-16">
        <header className="max-w-3xl">
          <p
            className={`${pixelFont.className} text-[8px] uppercase tracking-[0.16em] text-cyan-300 sm:text-[9px]`}
          >
            Answers Today · Player guide
          </p>
          <h2
            id="answers-seo-heading"
            className={`${displayFont.className} mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl`}
          >
            How to use Krillion Answers Today
          </h2>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300 sm:text-lg`}>
            This page is KrillionPro’s daily answer hub for Dive #{day.diveNumber} on{' '}
            {longDate}: ranked labels, progressive hints, search, and links into real
            playable modes — not a random farm that only exists to rank for spoilers.
          </p>
        </header>

        <section className="mt-12 max-w-3xl" aria-labelledby="day-brief-heading">
          <h3
            id="day-brief-heading"
            className={`${displayFont.className} text-xl font-bold text-white sm:text-2xl`}
          >
            {brief.headline}
          </h3>
          <div
            className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}
          >
            {brief.paragraphs.map((p) => (
              <p key={p.slice(0, 56)}>{p}</p>
            ))}
          </div>
        </section>

        <section className="mt-12 max-w-3xl">
          <h3
            className={`${displayFont.className} text-xl font-bold text-white sm:text-2xl`}
          >
            What this page is (and isn’t)
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              <strong className="text-white">It is</strong> an index of accepted
              answers for today’s Daily Dive — rarity tiers with exact points, a
              100-pt cheat sheet, and tools to check what you already played.
            </p>
            <p>
              <strong className="text-white">It isn’t</strong> a replacement for
              playing. The fun of Krillion is hunting a rarer valid answer before the
              clock hits zero. If you haven’t finished Dive #{day.diveNumber}, open{' '}
              <Link href="/daily-challenge" className="font-semibold text-cyan-300 hover:underline">
                Daily Dive
              </Link>{' '}
              first, then come back.
            </p>
            <p>
              Unlike generic answer sites, we also route you into KrillionPro’s own
              catalog — UTC dailies when they exist, and honest play-anytime packs
              when a mode isn’t a shared daily board.
            </p>
          </div>
        </section>

        <section className="mt-12">
          <h3
            className={`${displayFont.className} text-xl font-bold text-white sm:text-2xl`}
          >
            How to use today’s sheet
          </h3>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2">
            {HOW_TO_USE.map((step) => (
              <li
                key={step.n}
                className="rounded-2xl border border-white/10 bg-[#07122b]/70 p-4"
              >
                <p
                  className={`${pixelFont.className} text-[8px] tracking-wider text-cyan-400`}
                >
                  STEP {step.n}
                </p>
                <h4
                  className={`${bodyFont.className} mt-1 text-base font-bold text-white`}
                >
                  {step.title}
                </h4>
                <p className={`${bodyFont.className} mt-2 text-sm text-slate-400`}>
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
          <p className={`${bodyFont.className} mt-4 text-sm text-slate-400`}>
            Jump tools on this page:{' '}
            <a
              href={`#${answersPromptNavAnchorId()}`}
              className="font-semibold text-cyan-300 hover:underline"
            >
              prompt list
            </a>
            {' · '}
            <a
              href={`#${answersBestPicksAnchorId()}`}
              className="font-semibold text-cyan-300 hover:underline"
            >
              100-pt cheat sheet
            </a>
            {' · '}
            <Link
              href={answersArchivePath()}
              className="font-semibold text-cyan-300 hover:underline"
            >
              past dives archive
            </Link>
            .
          </p>
        </section>

        <section className="mt-12 max-w-3xl">
          <h3
            className={`${displayFont.className} text-xl font-bold text-white sm:text-2xl`}
          >
            How rarity scoring works
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Every valid answer lands somewhere on the ladder: Plankton (10) and Too
            Clever (15) are shallow traps; Schooler (30) and Rare (60) are solid mid
            water; Deep Cut (85) and One in a Krillion (100) are the deep hits. Points
            push your diver deeper — the sheet above shows exact labels for Dive #
            {day.diveNumber}, while{' '}
            <Link href="/daily-challenge" className="font-semibold text-cyan-300 hover:underline">
              playing
            </Link>{' '}
            is how you earn them fair.
          </p>
        </section>

        <section className="mt-12 max-w-3xl">
          <h3
            className={`${displayFont.className} text-xl font-bold text-white sm:text-2xl`}
          >
            Today vs archive
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            <Link href={answersTodayPath()} className="font-semibold text-cyan-300 hover:underline">
              Answers Today
            </Link>{' '}
            always points at the current UTC dive sheet. Dated URLs and{' '}
            <Link href={answersArchivePath()} className="font-semibold text-cyan-300 hover:underline">
              the answers archive
            </Link>{' '}
            keep older dives reachable for search and for checking a past board. For
            prompt browsing without a full answer dump, use the{' '}
            <Link href="/krillion-archive" className="font-semibold text-cyan-300 hover:underline">
              Krillion Archive
            </Link>
            .
          </p>
        </section>

        <section className="mt-12">
          <h3
            className={`${displayFont.className} text-xl font-bold text-white sm:text-2xl`}
          >
            Related games & guides
          </h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {RELATED.map((card) => (
              <li key={card.href}>
                <Link
                  href={card.href}
                  className="block h-full rounded-2xl border border-white/10 bg-[#07122b]/70 p-4 transition hover:border-cyan-400/35"
                >
                  <h4
                    className={`${bodyFont.className} text-base font-bold text-white`}
                  >
                    {card.title}
                  </h4>
                  <p className={`${bodyFont.className} mt-2 text-sm text-slate-400`}>
                    {card.body}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <aside className="mt-14 rounded-2xl border border-cyan-400/25 bg-cyan-400/10 px-5 py-5">
          <p
            className={`${pixelFont.className} text-[8px] tracking-wider text-cyan-300`}
          >
            READY TO DIVE
          </p>
          <p className={`${bodyFont.className} mt-2 text-base text-slate-200`}>
            Sheet checked? Jump back into the live board or practice Unlimited for
            more rare-answer reps.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/daily-challenge"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-2xl border-2 border-[#e9d5ff] bg-gradient-to-r from-[#6d28d9] via-[#3730a3] to-[#0e7490] px-6 py-2.5 text-sm font-bold text-white`}
            >
              Play Daily Dive
            </Link>
            <Link
              href="/unlimited-krillion"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-2xl border border-white/20 bg-white/5 px-6 py-2.5 text-sm font-bold text-white hover:border-cyan-400/40`}
            >
              Unlimited practice
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
