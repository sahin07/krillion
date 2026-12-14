import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { BS_CONFIG } from '@/lib/dive/brawl-stars';

const TIERS = [
  { name: 'Common Brawler', pts: '10', note: 'The first answer most players type' },
  { name: 'Unusual Brawler', pts: '20', note: 'Clever dodge many still shared' },
  { name: 'Rare Discovery', pts: '40', note: 'Solid · less common' },
  { name: 'Super Rare Find', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Epic Discovery', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Legendary Brawler', pts: '100', note: 'Top rarity · +20 rare bonus' },
] as const;

const CATEGORIES = [
  {
    title: 'Brawler Universe',
    body: 'Brawler names, classes, and character traits — beyond the starter trio.',
  },
  {
    title: 'Gadgets and Star Powers',
    body: 'Upgrade tools, supers, gears, hypercharges, and progression features.',
  },
  {
    title: 'Maps and Arenas',
    body: 'Bushes, walls, pads, safes, and other arena features.',
  },
  {
    title: 'Game Modes',
    body: 'Gem Grab, Showdown, Brawl Ball, Heist, and other mode names.',
  },
  {
    title: 'Progression and Rewards',
    body: 'Coins, gems, trophies, bling, credits, and reward tracks.',
  },
  {
    title: 'Brawl History',
    body: 'Seasons, events, retired modes, and memorable meta changes (version-aware).',
  },
] as const;

const TIPS = [
  'Think beyond the most popular brawlers.',
  'Remember different character classes and roles.',
  'Explore gadgets, gears, and star-power era features.',
  'Consider lesser-known maps, modes, and retired modes.',
  'Remember older progression systems when prompts allow.',
  'Avoid incorrect or unrelated answers — they score zero.',
] as const;

const RANKS = [
  { name: 'Rookie Brawler', note: 'Beginner' },
  { name: 'Arena Explorer', note: 'Learning the game' },
  { name: 'Brawler Hunter', note: 'Strong game knowledge' },
  { name: 'Mythic Challenger', note: 'Excellent rarity performance' },
  { name: 'Legendary Champion', note: 'Top-level rarity explorer' },
] as const;

const FEATURES = [
  'Seven-round Brawler challenge',
  `${BS_CONFIG.promptSeconds}-second countdown`,
  'Categories across brawlers, modes, maps, progression',
  'Curated validation with aliases',
  'Original rarity tiers (not official BS rarity labels as scoring)',
  'Rarity meter + streak / rare bonuses',
  `Database last verified: ${BS_CONFIG.lastVerified}`,
  'Fan-made — original abstract art, no official logos',
] as const;

const FAQS = [
  {
    q: 'What is Brawl Stars Krillion?',
    a: 'An original fan-inspired rare-answer challenge on KrillionPro about Brawl Stars brawlers, abilities, maps, and modes. Not affiliated with Supercell.',
  },
  {
    q: 'How many rounds are included?',
    a: `Seven rounds per dive, with ${BS_CONFIG.promptSeconds} seconds on each prompt.`,
  },
  {
    q: 'Do I need to know every Brawler?',
    a: 'No. Prompts also cover maps, modes, currencies, and progression features.',
  },
  {
    q: 'How are rarity points calculated?',
    a: 'Valid answers land in curated tiers from Common Brawler to Legendary Brawler. These are KrillionPro scoring labels — not official in-game rarity classes. Wrong answers score zero.',
  },
  {
    q: 'Is this an official Supercell game?',
    a: 'No. Brawl Stars Krillion is independent fan-made trivia. It does not use official logos, character illustrations, or imply Supercell endorsement. Brawl Stars® and related marks belong to their owners.',
  },
  {
    q: 'Can I play on mobile?',
    a: 'Yes. Mobile, tablet, and desktop browsers are supported.',
  },
  {
    q: 'Is Brawl Stars Krillion free?',
    a: 'Yes. Play free in the browser on KrillionPro — no account required for the core challenge.',
  },
] as const;

export const BRAWL_STARS_FAQ_ITEMS = FAQS;

const MORE = [
  { href: '/starillion-brawl-stars', label: 'Starillion' },
  { href: '/fortnite-krillion', label: 'Fortnite Krillion' },
  { href: '/hunger-games-krillion', label: 'Hunger Games Krillion' },
  { href: '/krillion-animal', label: 'Animal Krillion' },
  { href: '/science-krillion', label: 'Science Krillion' },
  { href: '/wordplay-krillion', label: 'Wordplay Krillion' },
  { href: '/great-ape-krillion', label: 'Great Ape Krillion' },
  { href: '/doomscrolling-krillion', label: 'Doomscrolling Krillion' },
  { href: '/gridiron-krillion', label: 'Gridiron Krillion' },
  { href: '/ufc-krillion', label: 'UFC Krillion' },
  { href: '/wonderhop', label: 'WonderHop' },
  { href: '/unkrillion', label: 'Unkrillion' },
] as const;

export default function BrawlStarsSeoArticle() {
  return (
    <article
      aria-labelledby="bs-seo-heading"
      className="border-t border-yellow-400/25 bg-[#070b14] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-yellow-300 sm:text-[9px]`}
        >
          Brawl Stars Krillion · Think like a Brawler. Find the rarest answer!
        </p>
        <h2
          id="bs-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          What is Brawl Stars Krillion?
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          How well do you know the Brawl Stars universe? Challenge yourself with seven rounds about
          brawlers, abilities, maps, and game modes. Find unusual{' '}
          <strong className="text-white">valid</strong> answers and earn rarity points.
        </p>
        <p className={`${bodyFont.className} mt-3 text-base leading-relaxed text-slate-300`}>
          Tagline: <em className="text-sky-200">Enter the arena. Think beyond the obvious.</em>{' '}
          Prefer the Starillion brand? Play{' '}
          <Link href="/starillion-brawl-stars" className="font-semibold text-yellow-300 hover:underline">
            Starillion
          </Link>{' '}
          — same rarity pack, Starillion tiers and arena chrome.
        </p>
        <p
          className={`${bodyFont.className} mt-4 rounded-xl border border-yellow-400/30 bg-yellow-500/10 px-4 py-3 text-sm text-yellow-50`}
        >
          Independent fan-inspired project on KrillionPro. Not affiliated with, endorsed by, or
          sponsored by Supercell. No official logos or character illustrations. Brawl Stars® and
          related marks belong to their owners.
        </p>
        <p className="mt-5 flex flex-wrap gap-3">
          <a
            href="#bs-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-yellow-300/70 bg-gradient-to-r from-yellow-400 via-sky-500 to-violet-700 px-6 py-2.5 text-sm font-bold text-slate-950`}
          >
            Play Now
          </a>
          <a
            href="#bs-how"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-yellow-300/50`}
          >
            How to Play
          </a>
        </p>

        <section className="mt-12" aria-labelledby="concept-heading">
          <h3 id="concept-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Brawler knowledge, rarity scoring
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              Instead of multiple choice, you type answers and compete on rarity. The bank covers
              brawler names and aliases, modes, map features, currencies, and progression — with
              spelling normalization. Current-feature questions are kept evergreen where possible;
              pack last verified <strong className="text-white">{BS_CONFIG.lastVerified}</strong>.
            </p>
            <p>
              Scoring tiers are <strong className="text-white">original KrillionPro labels</strong>{' '}
              (Common Brawler through Legendary Brawler). They are not the same as official in-game
              rarity classifications.
            </p>
          </div>
        </section>

        <section id="bs-how" className="mt-12 scroll-mt-24" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Brawl Stars Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start the seven-round challenge.</li>
            <li>Read the question.</li>
            <li>Think of a valid Brawl Stars answer.</li>
            <li>Enter it before the {BS_CONFIG.promptSeconds}-second timer runs out.</li>
            <li>Submit your answer.</li>
            <li>Receive rarity points (plus streak / rare bonuses when earned).</li>
            <li>Complete all seven rounds to reveal your final rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/bs-prompt.webp?v=1-w"
            alt="Brawl Stars Krillion prompt with rarity meter, timer, answer field, Pass and Submit"
            caption="Playable interface — round counter, question card, 45s timer, answer field, Pass / Submit."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Rarity scoring system
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Valid answers earn curated rarity points. Incorrect answers never receive rarity credit.
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-yellow-400/20 bg-[#0c1424]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-yellow-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/bs-reveal.webp?v=1-w"
            alt="Brawl Stars Krillion reveal showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and bonus breakdown."
          />
        </section>

        <section className="mt-12" aria-labelledby="categories-heading">
          <h3
            id="categories-heading"
            className={`${displayFont.className} text-2xl font-bold text-white`}
          >
            Challenge categories
          </h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <li
                key={c.title}
                className="rounded-xl border border-white/10 bg-[#0c1424]/80 px-4 py-3"
              >
                <p className="font-semibold text-sky-200">{c.title}</p>
                <p className={`${bodyFont.className} mt-1.5 text-sm text-slate-400`}>{c.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="features-heading">
          <h3 id="features-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Special game features
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            {FEATURES.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/bs-miss.webp?v=1-w"
            alt="Brawl Stars Krillion miss screen with zero points"
            caption="Miss, pass, or timeout — +0, streak reset, then continue."
          />
        </section>

        <section className="mt-12" aria-labelledby="tips-heading">
          <h3 id="tips-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tips to find rare answers
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            {TIPS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Final results and player ranks
          </h3>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'Legendary Champion'
                    ? 'border-yellow-400/45 bg-yellow-500/10'
                    : 'border-white/10 bg-[#0c1424]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/bs-results.webp?v=1-w"
            alt="Brawl Stars Krillion final results with rank, score, and rundown"
            caption="Final results — rank, score, prompt rundown, and Play Again."
          />
        </section>

        <section className="mt-12" aria-labelledby="faq-heading">
          <h3 id="faq-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Frequently asked questions
          </h3>
          <div className="mt-6 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#0c1424]/90 px-5 py-4 open:border-yellow-400/35"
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
            More games to explore
          </h3>
          <ul className={`${bodyFont.className} mt-4 space-y-2 text-base text-slate-300`}>
            {MORE.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="font-semibold text-yellow-300 hover:underline">
                  {g.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/games" className="font-semibold text-yellow-300 hover:underline">
                All KrillionPro games
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
