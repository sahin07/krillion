import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { STARILLION_CONFIG } from '@/lib/dive/starillion';

const TIERS = [
  { name: 'Common Answer', pts: '10', note: 'The first answer most players type' },
  { name: 'Unusual Answer', pts: '20', note: 'Clever dodge many still shared' },
  { name: 'Rare Discovery', pts: '40', note: 'Solid · less common' },
  { name: 'Super Rare Find', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Epic Discovery', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Starillion Legend', pts: '100', note: 'Top rarity · +20 rare bonus' },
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
  'Skip the first obvious brawler that pops into your head.',
  'Remember classes and roles — not only the meta picks.',
  'Gadgets, gears, and star powers often hide rare valid answers.',
  'Lesser-known maps and retired modes can score higher.',
  'Older progression systems still count when the prompt allows.',
  'Wrong or unrelated answers always score zero — pass instead of guessing wild.',
] as const;

const RANKS = [
  { name: 'Rookie Brawler', note: 'Beginner' },
  { name: 'Arena Explorer', note: 'Learning the game' },
  { name: 'Brawler Hunter', note: 'Strong game knowledge' },
  { name: 'Mythic Challenger', note: 'Excellent rarity performance' },
  { name: 'Starillion Legend', note: 'Top-level rarity explorer' },
] as const;

const FEATURES = [
  'Seven-round Starillion challenge',
  `${STARILLION_CONFIG.promptSeconds}-second countdown`,
  'Categories across brawlers, modes, maps, progression',
  'Curated validation with aliases',
  'Starillion scoring labels (not official in-game rarity classes)',
  'Rarity meter + streak / rare bonuses',
  `Database last verified: ${STARILLION_CONFIG.lastVerified}`,
  'Fan-made — original abstract art, no official logos',
] as const;

const FAQS = [
  {
    q: 'What is Starillion?',
    a: 'Starillion is a Brawl Stars–themed rare-answer challenge on KrillionPro. Seven timed rounds reward uncommon valid answers about brawlers, modes, maps, and progression. Fan-made — not affiliated with Supercell.',
  },
  {
    q: 'How is Starillion different from Brawl Stars Krillion?',
    a: 'Both use the same curated answer bank. Starillion is the Starillion-branded arena with its own tier labels (Common Answer through Starillion Legend) and player ranks. Brawl Stars Krillion remains a sibling page with its own chrome.',
  },
  {
    q: 'How many rounds are included?',
    a: `Seven rounds per dive, with ${STARILLION_CONFIG.promptSeconds} seconds on each prompt.`,
  },
  {
    q: 'Do I need to know every Brawler?',
    a: 'No. Prompts also cover maps, modes, currencies, and progression features.',
  },
  {
    q: 'How are rarity points calculated?',
    a: 'Valid answers land in curated Starillion tiers from Common Answer to Starillion Legend. These are KrillionPro scoring labels — not official in-game rarity classes. Wrong answers score zero.',
  },
  {
    q: 'Is this an official Supercell game?',
    a: 'No. Starillion is independent fan-made trivia. It does not use official logos, character illustrations, or imply Supercell endorsement. Brawl Stars® and related marks belong to their owners.',
  },
  {
    q: 'Can I play on mobile?',
    a: 'Yes. Mobile, tablet, and desktop browsers are supported.',
  },
  {
    q: 'Is Starillion free?',
    a: 'Yes. Play free in the browser on KrillionPro — no account required for the core challenge.',
  },
] as const;

export const STARILLION_FAQ_ITEMS = FAQS;

const MORE = [
  { href: '/brawl-stars-krillion', label: 'Brawl Stars Krillion' },
  { href: '/fortnite-krillion', label: 'Fortnite Krillion' },
  { href: '/hunger-games-krillion', label: 'Hunger Games Krillion' },
  { href: '/ufc-krillion', label: 'UFC Krillion' },
  { href: '/minecraft-krillion-game', label: 'Minecraft Krillion' },
  { href: '/daily-challenge', label: 'Daily Dive' },
  { href: '/unlimited-krillion', label: 'Unlimited Krillion' },
  { href: '/games', label: 'All KrillionPro games' },
] as const;

export default function StarillionSeoArticle() {
  return (
    <article
      aria-labelledby="st-seo-heading"
      className="border-t border-cyan-400/25 bg-[#050510] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-cyan-300 sm:text-[9px]`}
        >
          Starillion · Think beyond the obvious
        </p>
        <h2
          id="st-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          What is Starillion?
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Starillion is a Brawl Stars rarity challenge on KrillionPro. Seven timed rounds ask about
          brawlers, abilities, maps, and game modes. Type a{' '}
          <strong className="text-white">valid</strong> answer — the rarer it is among good
          answers, the more points you earn.
        </p>
        <p className={`${bodyFont.className} mt-3 text-base leading-relaxed text-slate-300`}>
          Tagline: <em className="text-sky-200">Enter the arena. Think beyond the obvious.</em>
        </p>
        <p
          className={`${bodyFont.className} mt-4 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-50`}
        >
          Independent fan-inspired project on KrillionPro. Not affiliated with, endorsed by, or
          sponsored by Supercell. No official logos or character illustrations. Brawl Stars® and
          related marks belong to their owners.
        </p>
        <p className="mt-5 flex flex-wrap gap-3">
          <a
            href="#st-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-cyan-300/70 bg-gradient-to-r from-yellow-400 via-sky-500 to-violet-700 px-6 py-2.5 text-sm font-bold text-slate-950`}
          >
            Play Now
          </a>
          <a
            href="#st-how"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-cyan-300/50`}
          >
            How to Play
          </a>
        </p>

        <section className="mt-12" aria-labelledby="concept-heading">
          <h3 id="concept-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Arena knowledge, Starillion scoring
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              Instead of multiple choice, you type answers and compete on rarity. The shared pack
              covers brawler names and aliases, modes, map features, currencies, and progression —
              with spelling normalization. Pack last verified{' '}
              <strong className="text-white">{STARILLION_CONFIG.lastVerified}</strong>.
            </p>
            <p>
              Scoring tiers are <strong className="text-white">original Starillion labels</strong>{' '}
              (Common Answer through Starillion Legend). They are not the same as official in-game
              rarity classifications. Prefer the sibling{' '}
              <Link href="/brawl-stars-krillion" className="font-semibold text-cyan-300 hover:underline">
                Brawl Stars Krillion
              </Link>{' '}
              page if you want that brand&apos;s chrome and labels.
            </p>
          </div>
        </section>

        <section id="st-how" className="mt-12 scroll-mt-24" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Starillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start the seven-round challenge.</li>
            <li>Read the question.</li>
            <li>Think of a valid Brawl Stars answer.</li>
            <li>Enter it before the {STARILLION_CONFIG.promptSeconds}-second timer runs out.</li>
            <li>Submit your answer — or Pass if you are stuck.</li>
            <li>Receive rarity points (plus streak / rare bonuses when earned).</li>
            <li>Complete all seven rounds to reveal your final Starillion rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/starillion-prompt.webp?v=1"
            alt="Starillion prompt with rarity meter, timer, answer field, Pass and Submit"
            caption="Playable interface — round counter, question card, 45s timer, answer field, Pass / Submit."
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
                className="rounded-xl border border-white/10 bg-[#0a1228]/80 px-4 py-3"
              >
                <p className="font-semibold text-sky-200">{c.title}</p>
                <p className={`${bodyFont.className} mt-1.5 text-sm text-slate-400`}>{c.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Starillion scoring tiers
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Valid answers earn curated rarity points. Incorrect answers never receive rarity credit.
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-cyan-400/20 bg-[#0a1228]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-yellow-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/starillion-reveal.webp?v=1"
            alt="Starillion reveal showing rarity tier and points"
            caption="Reveal after a hit — Starillion tier, points, and bonus breakdown."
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
                  r.name === 'Starillion Legend'
                    ? 'border-cyan-400/45 bg-cyan-500/10'
                    : 'border-white/10 bg-[#0a1228]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/starillion-results.webp?v=1"
            alt="Starillion final results with rank, score, and rundown"
            caption="Final results — rank, score, prompt rundown, and Play Again."
          />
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
            src="/screenshots/starillion-miss.webp?v=1"
            alt="Starillion miss screen with zero points"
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

        <section className="mt-12" aria-labelledby="faq-heading">
          <h3 id="faq-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Frequently asked questions
          </h3>
          <div className="mt-6 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#0a1228]/90 px-5 py-4 open:border-cyan-400/35"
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

        <section className="mt-12" aria-labelledby="disclaimer-heading">
          <h3
            id="disclaimer-heading"
            className={`${displayFont.className} text-2xl font-bold text-white`}
          >
            Fan-made disclaimer
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Starillion is an original KrillionPro mode inspired by the Brawl Stars universe. It is
            not affiliated with, endorsed by, or sponsored by Supercell. Artwork is abstract arena
            chrome only — no official logos, UI, or character art. Trademarks belong to their
            respective owners.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="more-heading">
          <h3 id="more-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Related games
          </h3>
          <ul className={`${bodyFont.className} mt-4 space-y-2 text-base text-slate-300`}>
            {MORE.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="font-semibold text-cyan-300 hover:underline">
                  {g.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
