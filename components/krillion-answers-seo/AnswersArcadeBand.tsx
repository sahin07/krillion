import Link from 'next/link';
import { bodyFont, pixelFont } from '@/lib/fonts';
import {
  answersArchivePath,
  answersYesterdayPath,
} from '@/lib/krillion-answers-seo/urls';

const QUICK = [
  { label: 'Unlimited', href: '/unlimited-krillion' },
  { label: 'Unkrillion', href: '/unkrillion' },
  { label: 'Noillirk', href: '/noillirk' },
  { label: 'Geography', href: '/geography-krillion' },
  { label: 'One in a Krillion', href: '/one-in-a-krillion' },
  { label: 'Puffer Party', href: '/puffer-party-krillion' },
] as const;

const SIDE = [
  { label: 'Hints Today', href: '/guides/answers-today' },
  { label: "Yesterday's Dive", href: answersYesterdayPath() },
  { label: 'Prompt Index', href: '/krillion-archive' },
  { label: 'Themed Packs', href: '/krillion-categories' },
  { label: 'Play Unlimited', href: '/unlimited-krillion' },
  { label: 'How to Play', href: '/how-to-play-krillion' },
  { label: 'Archive', href: answersArchivePath() },
] as const;

export default function AnswersArcadeBand() {
  return (
    <section className="border-y border-cyan-500/15 bg-[#061428]/80">
      <div className="mx-auto grid w-full max-w-5xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p
            className={`${pixelFont.className} text-[8px] tracking-wider text-cyan-400`}
          >
            KRILLION ARCADE
          </p>
          <h2
            className={`${bodyFont.className} mt-1 text-xl font-bold text-white sm:text-2xl`}
          >
            Keep diving after today’s answers
          </h2>
          <p className={`${bodyFont.className} mt-2 text-sm leading-relaxed text-slate-400`}>
            Finished the Daily Dive sheet? Jump into free browser modes — practice
            Unlimited, reverse trivia, geography packs, or rare-hunt gems without
            waiting for the next UTC reset.
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {QUICK.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`${bodyFont.className} inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-100 hover:bg-cyan-400/20`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <aside className="rounded-2xl border border-white/10 bg-[#040816]/70 px-4 py-4">
          <p
            className={`${pixelFont.className} text-[7px] tracking-wider text-slate-400`}
          >
            SIDE RAIL
          </p>
          <ul className="mt-2 space-y-1.5">
            {SIDE.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`${bodyFont.className} text-sm font-semibold text-slate-300 hover:text-cyan-300`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
