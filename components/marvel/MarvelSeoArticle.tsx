import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { MARVEL_CONFIG } from '@/lib/dive/marvel';

const TIERS = [
  { name: 'Common Hero', pts: '10', note: 'Everyone’s first answer' },
  { name: 'Unusual Discovery', pts: '20', note: 'Solid universe recall' },
  { name: 'Rare Answer', pts: '40', note: 'Specific and less shared' },
  { name: 'Super Rare Find', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Cosmic Discovery', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Multiverse Legend', pts: '100', note: 'Almost nobody else · +20 rare bonus' },
] as const;

const RANKS = [
  { name: 'New Recruit', note: 'Beginner' },
  { name: 'Hero Explorer', note: 'Learning the universe' },
  { name: 'Power Hunter', note: 'Finding unusual answers' },
  { name: 'Cosmic Champion', note: 'High-scoring player' },
  { name: 'Multiverse Legend', note: 'Ultimate rank' },
] as const;

const CATEGORIES = [
  {
    title: 'Heroes & Superheroes',
    body: 'Famous heroes, street-level heroes, cosmic heroes, and lesser-known superheroes — with aliases.',
  },
  {
    title: 'Villains & Antagonists',
    body: 'Supervillains, powerful enemies, rival characters, and mysterious threats.',
  },
  {
    title: 'Powers & Abilities',
    body: 'Superpowers, magical abilities, technology, transformations, and special skills.',
  },
  {
    title: 'Teams & Organizations',
    body: 'Superhero teams, secret organizations, alliances, and rival groups.',
  },
  {
    title: 'Locations & Multiverse',
    body: 'Fictional cities, planets, dimensions, alternate realities, and hidden worlds.',
  },
  {
    title: 'Movies, Comics & History',
    body: 'Comic storylines, movie appearances, memorable events, and Marvel history.',
  },
] as const;

const FAQS = [
  {
    q: 'What is Marvel Krillion?',
    a: 'Marvel Krillion (URL: variant marvel krillion) is an original superhero rarity challenge on KrillionPro inspired by Marvel characters, stories, locations, powers, and lore. You answer seven prompts; uncommon valid answers score more. Unofficial fan-made trivia — not affiliated with Marvel or Disney.',
  },
  {
    q: 'Can I play Marvel Krillion for free?',
    a: 'Yes. Play free in your browser on KrillionPro — no download or account required for the core challenge.',
  },
  {
    q: 'How many rounds are included?',
    a: `Seven rounds, ${MARVEL_CONFIG.promptSeconds} seconds each.`,
  },
  {
    q: 'Are questions based on Marvel movies and comics?',
    a: 'Yes. The bank is mixed by default and covers MCU films/shows plus comics-era knowledge. In the lobby you can switch to MCU-focused or comics-focused question sets.',
  },
  {
    q: 'Are both heroes and villains included?',
    a: 'Yes — heroes, villains, powers, teams, locations, and history all appear across the seven rounds.',
  },
  {
    q: 'Are MCU and comic-book answers treated separately?',
    a: 'Correctness is shared via aliases when a name fits both. Continuity-tagged prompts and the MCU / Comics lobby banks keep movie-first vs comics-first runs distinct when you choose them.',
  },
  {
    q: 'How are rare answers calculated?',
    a: 'An answer must be correct first (curated bank + aliases). Among valid answers, rarer curated tiers score more. KrillionPro uses curated rarity bands for fairness — not a live “how many players typed this today” percentage.',
  },
] as const;

export const MARVEL_FAQ_ITEMS = FAQS;

export default function MarvelSeoArticle() {
  return (
    <article
      aria-labelledby="mv-seo-heading"
      className="border-t border-red-400/25 bg-[#05020c] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-red-300 sm:text-[9px]`}
        >
          variant marvel krillion · Superhero rarity challenge
        </p>
        <h2
          id="mv-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          Enter the Multiverse. Discover the Rare Answer.
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Think you know the Marvel Universe? Go beyond the obvious heroes, uncover unusual answers,
          and prove your superhero knowledge.
        </p>
        <p
          className={`${bodyFont.className} mt-4 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-50`}
        >
          Unofficial fan-made game on KrillionPro. Not affiliated with, endorsed by, or connected to
          Marvel, Disney, or their rights holders. Original interface artwork only — no official
          logos, character art, or movie posters.
        </p>
        <p className="mt-5">
          <a
            href="#mv-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-red-300/70 bg-gradient-to-r from-red-500 via-blue-600 to-violet-950 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Marvel Krillion
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is Marvel Krillion?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              An original <strong className="text-white">superhero rarity challenge</strong> inspired
              by Marvel characters, stories, locations, powers, and comic-book lore — not a
              single-correct quiz and not an official product. Type one valid answer per round.
              Correct answers earn rarity points; uncommon valid answers score more.
            </p>
            <p>
              Example energy: “Name a Marvel superhero.” Spider-Man and Iron Man count. So can
              Squirrel Girl, Blue Marvel, or quieter roster names when the bank knows them. Skip the
              first headliner if you want depth.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Marvel Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start the challenge (pick Mixed, MCU, or Comics if you want).</li>
            <li>Read the superhero question.</li>
            <li>Type one valid answer within {MARVEL_CONFIG.promptSeconds} seconds.</li>
            <li>Discover your rarity points.</li>
            <li>Complete all seven rounds.</li>
            <li>See your final rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/mv-prompt.webp?v=1"
            alt="Marvel Krillion prompt with timer, answer field, Pass and Submit"
            caption="Playable interface — superhero question, countdown, answer field, Pass / Submit."
          />
        </section>

        <section className="mt-12" aria-labelledby="categories-heading">
          <h3 id="categories-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Marvel Krillion categories
          </h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <li
                key={c.title}
                className="rounded-2xl border border-red-400/20 bg-[#12061a]/90 p-4"
              >
                <h4 className={`${displayFont.className} text-base font-bold text-red-200`}>
                  {c.title}
                </h4>
                <p className={`${bodyFont.className} mt-2 text-sm leading-relaxed text-slate-400`}>
                  {c.body}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Rarity scoring system
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            These are original game tiers — not official Marvel classifications. An answer must be
            correct before rarity applies. Spelling aliases are accepted when they match the bank.
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-white/10 bg-[#12061a]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-red-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/mv-reveal.webp?v=1"
            alt="Marvel Krillion reveal showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and bonus breakdown."
          />
        </section>

        <section className="mt-12" aria-labelledby="rarity-how-heading">
          <h3 id="rarity-how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How the rarity system works
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              The game first checks whether an answer is valid against the curated bank (including
              aliases). Then rarity applies. Wrong answers score zero for that round only.
            </p>
            <p>
              A famous superhero may sit in a lower rarity band if many players would submit it. A
              less frequently chosen but correct answer can earn more. Correctness and rarity stay
              separate: rare nonsense never scores.
            </p>
          </div>
          <ArticleShot
            src="/screenshots/mv-miss.webp?v=1"
            alt="Marvel Krillion miss screen with zero points"
            caption="Miss, pass, or timeout — +0, then continue. Earlier score stays."
          />
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Player ranks
          </h3>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'Multiverse Legend'
                    ? 'border-red-400/40 bg-red-500/10'
                    : 'border-white/10 bg-[#12061a]/90'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/mv-results.webp?v=1"
            alt="Marvel Krillion results with rank, score, and rundown"
            caption="Final results — rank, score, prompt rundown, Play Again."
          />
        </section>

        <section className="mt-12" aria-labelledby="features-heading">
          <h3 id="features-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Special game features
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Seven-round superhero challenge</li>
            <li>{MARVEL_CONFIG.promptSeconds}-second countdown</li>
            <li>Mixed / MCU / Comics question banks</li>
            <li>Character and power-based questions</li>
            <li>Live rarity meter with cosmic portal atmosphere</li>
            <li>Final score and rank screen</li>
            <li>Replay challenge</li>
            <li>
              Optional{' '}
              <Link href="/leaderboards" className="font-semibold text-red-300 hover:underline">
                leaderboards
              </Link>{' '}
              hub as boards expand
            </li>
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="faq-heading">
          <h3 id="faq-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Frequently asked questions
          </h3>
          <div className="mt-6 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#12061a]/90 px-5 py-4 open:border-red-400/30"
              >
                <summary
                  className={`${bodyFont.className} cursor-pointer list-none font-semibold text-white`}
                >
                  {item.q}
                </summary>
                <p className={`${bodyFont.className} mt-3 text-sm text-slate-300`}>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-12" aria-labelledby="more-heading">
          <h3 id="more-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Related games
          </h3>
          <ul className={`${bodyFont.className} mt-4 space-y-2 text-base text-slate-300`}>
            <li>
              <Link href="/deltarune-krillion" className="font-semibold text-red-300 hover:underline">
                Deltarune Krillion
              </Link>
            </li>
            <li>
              <Link
                href="/stranger-things-krillion"
                className="font-semibold text-red-300 hover:underline"
              >
                Stranger Things Krillion
              </Link>
            </li>
            <li>
              <Link href="/one-in-a-krillion" className="font-semibold text-red-300 hover:underline">
                One in a Krillion
              </Link>
            </li>
            <li>
              <Link href="/unkrillion" className="font-semibold text-red-300 hover:underline">
                Unkrillion
              </Link>
            </li>
            <li>
              <Link href="/wonderhop" className="font-semibold text-red-300 hover:underline">
                WonderHop
              </Link>
            </li>
            <li>
              <Link href="/science-krillion" className="font-semibold text-red-300 hover:underline">
                Science Krillion
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
