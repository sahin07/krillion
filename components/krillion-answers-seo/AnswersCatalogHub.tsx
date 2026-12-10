import Link from 'next/link';
import { bodyFont, pixelFont } from '@/lib/fonts';
import {
  ANSWERS_HUB_DAILIES,
  ANSWERS_HUB_PLAY_ANYTIME,
  type AnswersHubCard,
} from '@/lib/krillion-answers-seo/catalog-hub';
import { cn } from '@/lib/utils';

function HubCard({ card }: { card: AnswersHubCard }) {
  const daily = card.kind === 'utc_daily';
  return (
    <Link
      href={card.href}
      className={cn(
        'flex flex-col rounded-2xl border p-4 transition',
        daily
          ? 'border-cyan-400/35 bg-cyan-400/10 hover:border-cyan-300/55 hover:bg-cyan-400/15'
          : 'border-white/10 bg-[#07122b]/80 hover:border-cyan-400/30 hover:bg-cyan-400/5'
      )}
    >
      <span
        className={`${pixelFont.className} text-[7px] tracking-wider ${
          daily ? 'text-cyan-300' : 'text-amber-300/90'
        }`}
      >
        {daily ? 'UTC DAILY' : 'PLAY ANYTIME'}
      </span>
      <h3 className={`${bodyFont.className} mt-1 text-base font-bold text-white`}>
        {card.title}
      </h3>
      <p className={`${bodyFont.className} mt-1 text-xs font-semibold text-slate-400`}>
        {card.status}
      </p>
      <p className={`${bodyFont.className} mt-2 flex-1 text-sm text-slate-400`}>
        {card.blurb}
      </p>
      <span
        className={`${bodyFont.className} mt-3 text-xs font-semibold ${
          daily ? 'text-cyan-200' : 'text-cyan-300'
        }`}
      >
        {daily ? 'Play today’s board →' : 'Open game →'}
      </span>
    </Link>
  );
}

/** Unique vs answer farms: honest catalog into KrillionPro’s own games. */
export default function AnswersCatalogHub() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 pt-10 sm:px-6">
      <p
        className={`${pixelFont.className} text-[8px] tracking-wider text-cyan-400`}
      >
        MORE THAN ONE GAME
      </p>
      <h2
        className={`${bodyFont.className} mt-1 text-xl font-bold text-white sm:text-2xl`}
      >
        All Krillion games — play today
      </h2>
      <p className={`${bodyFont.className} mt-2 max-w-3xl text-sm leading-relaxed text-slate-400`}>
        Unlike generic “answers today” farms, this hub sends you into{' '}
        <span className="text-slate-200">KrillionPro’s real playable modes</span>.
        Only boards that actually reset on UTC are marked daily. Everything else is
        honest play-anytime — no invented daily keys.
      </p>

      <h3
        className={`${bodyFont.className} mt-6 text-sm font-bold uppercase tracking-wide text-cyan-200/90`}
      >
        UTC dailies
      </h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {ANSWERS_HUB_DAILIES.map((card) => (
          <HubCard key={card.id} card={card} />
        ))}
      </div>

      <h3
        className={`${bodyFont.className} mt-8 text-sm font-bold uppercase tracking-wide text-amber-200/80`}
      >
        Play anytime (themed & practice)
      </h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ANSWERS_HUB_PLAY_ANYTIME.map((card) => (
          <HubCard key={card.id} card={card} />
        ))}
      </div>

      <p className={`${bodyFont.className} mt-4 text-sm text-slate-500`}>
        Want the full list?{' '}
        <Link href="/games" className="font-semibold text-cyan-300 hover:underline">
          Browse all Krillion games →
        </Link>
      </p>
    </section>
  );
}
