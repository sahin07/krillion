import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { FN_CONFIG } from '@/lib/dive/fortnite';

const TIERS = [
  { name: 'Common Drop', pts: '10', note: 'The first answer most players type' },
  { name: 'Uncommon Find', pts: '20', note: 'Clever dodge many still shared' },
  { name: 'Rare Loot', pts: '40', note: 'Solid · less common' },
  { name: 'Epic Discovery', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Legendary Dig', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Mythic Victory', pts: '100', note: 'Top rarity · +20 rare bonus' },
] as const;

const CATEGORIES = [
  {
    title: 'Weapons & items',
    body: 'Guns, heals, utility — beyond the default AR everyone names first.',
  },
  {
    title: 'Named locations',
    body: 'Classic POIs and quieter landmarks from island history.',
  },
  {
    title: 'Modes & playlists',
    body: 'Battle Royale, Zero Build, Creative, LTMs, and more.',
  },
  {
    title: 'Mobility & traversal',
    body: 'Pads, rifts, vehicles, grapples, and other movement tools.',
  },
  {
    title: 'Progression & cosmetics',
    body: 'Battle Pass, skins, emotes, wraps, and related reward language.',
  },
  {
    title: 'Match & culture',
    body: 'Rotations, third-parties, live events, and island history.',
  },
] as const;

const TIPS = [
  'Skip the hottest drop answer when a quieter valid pick exists.',
  'Think systems and modes, not only famous skins.',
  'Older POIs and retired loops can score higher when accepted.',
  'Stay valid — rarity without correctness scores zero.',
  'Use the full 45 seconds; rare beats first.',
  'Practice the rarity muscle on Daily Dive and Unlimited too.',
] as const;

const RANKS = [
  { name: 'Bus Rookie', note: 'Beginner' },
  { name: 'Island Scout', note: 'Learning the map' },
  { name: 'Storm Survivor', note: 'Strong island knowledge' },
  { name: 'Champion Looter', note: 'Excellent rarity performance' },
  { name: 'Mythic Victor', note: 'Top-level rarity explorer' },
] as const;

const FEATURES = [
  'Seven-round island rarity challenge',
  `${FN_CONFIG.promptSeconds}-second countdown`,
  'Categories across weapons, POIs, modes, mobility, culture',
  'Curated validation with aliases',
  'Original rarity tiers (not official Fortnite rarity labels as scoring)',
  'Rarity meter + streak / rare bonuses',
  `Database last verified: ${FN_CONFIG.lastVerified}`,
  'Fan-made — original abstract art, no official logos',
] as const;

const FAQS = [
  {
    q: 'What is Fortnite Krillion?',
    a: 'An original fan-inspired rare-answer challenge on KrillionPro about Fortnite weapons, locations, modes, and island culture. Not affiliated with Epic Games.',
  },
  {
    q: 'How many rounds are included?',
    a: `Seven rounds per dive, with ${FN_CONFIG.promptSeconds} seconds on each prompt.`,
  },
  {
    q: 'Do I need to know every season?',
    a: 'No. Prompts cover evergreen weapons, classic POIs, modes, mobility, and culture — not only the newest patch.',
  },
  {
    q: 'How are rarity points calculated?',
    a: 'Valid answers land in curated tiers from Common Drop to Mythic Victory. These are KrillionPro scoring labels — not official in-game rarity classes. Wrong answers score zero.',
  },
  {
    q: 'Is this an official Epic Games product?',
    a: 'No. Fortnite Krillion is independent fan-made trivia. It does not use official logos, character illustrations, or imply Epic endorsement. Fortnite® and related marks belong to their owners.',
  },
  {
    q: 'Can I play on mobile?',
    a: 'Yes. Mobile, tablet, and desktop browsers are supported.',
  },
  {
    q: 'Is Fortnite Krillion free?',
    a: 'Yes. Play free in the browser on KrillionPro — no account required for the core challenge.',
  },
] as const;

export const FORTNITE_FAQ_ITEMS = FAQS;

const MORE = [
  { href: '/brawl-stars-krillion', label: 'Brawl Stars Krillion' },
  { href: '/minecraft-krillion-game', label: 'Minecraft Krillion' },
  { href: '/hunger-games-krillion', label: 'Hunger Games Krillion' },
  { href: '/movies-krillion', label: 'Movies Krillion' },
  { href: '/doomscrolling-krillion', label: 'Doomscrolling Krillion' },
  { href: '/unkrillion', label: 'Unkrillion' },
  { href: '/ufc-krillion', label: 'UFC Krillion' },
  { href: '/daily-challenge', label: 'Daily Dive' },
  { href: '/unlimited-krillion', label: 'Unlimited Krillion' },
] as const;

export default function FortniteSeoArticle() {
  return (
    <article
      aria-labelledby="fn-seo-heading"
      className="border-t border-sky-400/25 bg-[#050b14] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-sky-300 sm:text-[9px]`}
        >
          Fortnite Krillion · Drop in. Find the rarest valid answer.
        </p>
        <h2
          id="fn-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          What is Fortnite Krillion?
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          How well do you know the island? Challenge yourself with seven rounds about weapons,
          locations, modes, and mobility. Find unusual{' '}
          <strong className="text-white">valid</strong> answers and earn rarity points.
        </p>
        <p className={`${bodyFont.className} mt-3 text-base leading-relaxed text-slate-300`}>
          Tagline: <em className="text-sky-200">Drop in. Think beyond the hot drop.</em>
        </p>
        <p
          className={`${bodyFont.className} mt-4 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-50`}
        >
          Independent fan-inspired project on KrillionPro. Not affiliated with, endorsed by, or
          sponsored by Epic Games. No official logos or character illustrations. Fortnite® and
          related marks belong to their owners.
        </p>
        <p className="mt-5 flex flex-wrap gap-3">
          <a
            href="#fn-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-sky-300/70 bg-gradient-to-r from-sky-300 via-indigo-500 to-violet-800 px-6 py-2.5 text-sm font-bold text-slate-950`}
          >
            Play Now
          </a>
          <a
            href="#fn-how"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-sky-300/50`}
          >
            How to Play
          </a>
        </p>

        <section className="mt-12" aria-labelledby="concept-heading">
          <h3 id="concept-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Island knowledge, rarity scoring
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              Instead of multiple choice, you type answers and compete on rarity. The bank covers
              weapons, classic POIs, modes, mobility tools, cosmetics language, and match culture —
              with spelling normalization. Pack last verified{' '}
              <strong className="text-white">{FN_CONFIG.lastVerified}</strong>.
            </p>
            <p>
              Scoring tiers are <strong className="text-white">original KrillionPro labels</strong>{' '}
              (Common Drop through Mythic Victory). They are not the same as official in-game rarity
              classifications.
            </p>
          </div>
        </section>

        <section id="fn-how" className="mt-12 scroll-mt-24" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Fortnite Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start the seven-round challenge.</li>
            <li>Read the question.</li>
            <li>Think of a valid Fortnite answer.</li>
            <li>Enter it before the {FN_CONFIG.promptSeconds}-second timer runs out.</li>
            <li>Submit your answer.</li>
            <li>Receive rarity points (plus streak / rare bonuses when earned).</li>
            <li>Complete all seven rounds to reveal your final rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/fn-prompt.png?v=1"
            alt="Fortnite Krillion prompt with rarity meter, timer, answer field, Pass and Submit"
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
                className="rounded-xl border border-sky-400/20 bg-[#0c1424]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-sky-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/fn-reveal.png?v=1"
            alt="Fortnite Krillion reveal showing rarity tier and points"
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
            src="/screenshots/fn-miss.png?v=1"
            alt="Fortnite Krillion miss screen with zero points"
            caption="Miss / pass / timeout — zero points for that round, then continue."
          />
        </section>

        <section className="mt-12" aria-labelledby="tips-heading">
          <h3 id="tips-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tips for rarer answers
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            {TIPS.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Final ranks
          </h3>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className="rounded-xl border border-white/10 bg-[#0c1424]/80 px-4 py-3"
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="mt-1 block text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/fn-results.png?v=1"
            alt="Fortnite Krillion results screen with score and rank"
            caption="Dive complete — total score, depth, rank, and round rundown."
          />
        </section>

        <section className="mt-12" aria-labelledby="faq-heading">
          <h3 id="faq-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            FAQ
          </h3>
          <div className="mt-4 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#07122b]/80 px-5 py-4 open:border-sky-400/30"
              >
                <summary className="cursor-pointer list-none font-semibold text-white">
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
          <ul className="mt-4 flex flex-wrap gap-2">
            {MORE.map((g) => (
              <li key={g.href}>
                <Link
                  href={g.href}
                  className={`${bodyFont.className} inline-flex rounded-full border border-sky-400/30 bg-black/40 px-4 py-2 text-sm text-sky-100 hover:border-sky-300/60`}
                >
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
