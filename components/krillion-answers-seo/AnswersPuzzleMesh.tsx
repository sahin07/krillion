import Link from 'next/link';
import { bodyFont, pixelFont } from '@/lib/fonts';

/** Internal topical mesh — KrillionPro pages (not off-site farm sites). */
const MESH = [
  {
    title: 'Daily Dive',
    body: 'Play today’s shared board live — earn depth instead of only reading the sheet.',
    href: '/daily-challenge',
  },
  {
    title: 'Answers today (hints)',
    body: 'Spoiler-free framing for the same UTC day when you want a nudge, not a dump.',
    href: '/guides/answers-today',
  },
  {
    title: 'What is Too Clever in Krillion?',
    body: 'Why clever-but-common answers stall at 15 pts — and how to dig past them.',
    href: '/what-is-too-clever-in-krillion',
  },
  {
    title: 'Krillion Archive',
    body: 'Browse past prompts and dates without losing the thread of today’s dive.',
    href: '/krillion-archive',
  },
  {
    title: 'How to play Krillion',
    body: 'Rules, timer, and rarity ladder if you’re new to the Daily Dive loop.',
    href: '/how-to-play-krillion',
  },
  {
    title: 'Games like Krillion',
    body: 'More rare-answer / daily puzzle cousins if you want a second board tonight.',
    href: '/games-like-krillion',
  },
] as const;

export default function AnswersPuzzleMesh() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-10 pb-16 sm:px-6">
      <p
        className={`${pixelFont.className} text-[8px] tracking-wider text-cyan-400`}
      >
        MORE HELP
      </p>
      <h2
        className={`${bodyFont.className} mt-1 text-xl font-bold text-white sm:text-2xl`}
      >
        More daily puzzle help
      </h2>
      <p className={`${bodyFont.className} mt-2 max-w-2xl text-sm text-slate-400`}>
        Related KrillionPro guides and modes so you can keep improving without
        bouncing to random answer farms.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {MESH.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-2xl border border-white/10 bg-[#07122b]/70 p-4 transition hover:border-cyan-400/35 hover:bg-cyan-400/5"
          >
            <h3
              className={`${bodyFont.className} text-base font-bold text-white`}
            >
              {card.title}
            </h3>
            <p className={`${bodyFont.className} mt-2 text-sm text-slate-400`}>
              {card.body}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
