import Link from 'next/link';
import { bodyFont, pixelFont } from '@/lib/fonts';

const GAMES = [
  {
    kicker: 'Classic & 1v1',
    title: 'Krillion Unlimited',
    body: 'Endless rare-answer practice — fresh prompts anytime, no UTC wait.',
    href: '/unlimited-krillion',
  },
  {
    kicker: 'Reverse Trivia',
    title: 'Unkrillion',
    body: 'Flip the loop: start from the rare answer energy and think backwards.',
    href: '/unkrillion',
  },
  {
    kicker: 'Geography Pack',
    title: 'Geography Krillion',
    body: 'Place-name deep cuts — countries, cities, and map-edge obscure hits.',
    href: '/geography-krillion',
  },
  {
    kicker: 'Crowd #1 Climb',
    title: 'Noillirk',
    body: 'The opposite climb — chase the common answers the crowd already loves.',
    href: '/noillirk',
  },
  {
    kicker: 'Party Survival',
    title: 'Puffer Party',
    body: 'Don’t Fall hex-party action mode — a different kind of Krillion night.',
    href: '/puffer-party-krillion',
  },
] as const;

export default function AnswersGamesGrid() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6">
      <p
        className={`${pixelFont.className} text-[8px] tracking-wider text-cyan-400`}
      >
        FREE TO PLAY
      </p>
      <h2
        className={`${bodyFont.className} mt-1 text-xl font-bold text-white sm:text-2xl`}
      >
        Play all 5 Krillion-style games free
      </h2>
      <p className={`${bodyFont.className} mt-2 max-w-2xl text-sm text-slate-400`}>
        Same rare-answer DNA, different modes — open any card and play in the
        browser with no account required.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {GAMES.map((game) => (
          <article
            key={game.href}
            className="flex flex-col rounded-2xl border border-white/10 bg-[#07122b]/80 p-4"
          >
            <p
              className={`${pixelFont.className} text-[7px] tracking-wider text-amber-300/90`}
            >
              {game.kicker}
            </p>
            <h3
              className={`${bodyFont.className} mt-1 text-lg font-bold text-white`}
            >
              {game.title}
            </h3>
            <p className={`${bodyFont.className} mt-2 flex-1 text-sm text-slate-400`}>
              {game.body}
            </p>
            <Link
              href={game.href}
              className={`${bodyFont.className} mt-4 inline-flex w-fit rounded-full border border-cyan-300/40 bg-cyan-400/15 px-3 py-1.5 text-xs font-semibold text-cyan-100 hover:bg-cyan-400/25`}
            >
              Play free →
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
