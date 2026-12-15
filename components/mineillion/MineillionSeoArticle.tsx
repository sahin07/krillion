import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { MINEILLION_CONFIG } from '@/lib/dive/mineillion';

const TIERS = [
  { name: 'Common Block', pts: '10', note: 'The first answer most players type' },
  { name: 'Unusual Find', pts: '20', note: 'Clever dodge many still shared' },
  { name: 'Rare Discovery', pts: '40', note: 'Solid · less common' },
  { name: 'Very Rare', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Ultra Rare', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Mineillion Legend', pts: '100', note: 'Top rarity · +20 rare bonus' },
] as const;

const CATEGORIES = [
  {
    title: 'Blocks and Materials',
    body: 'Natural blocks, ores, building blocks, decorative blocks, and materials.',
  },
  {
    title: 'Mobs and Creatures',
    body: 'Hostile, passive, neutral, aquatic creatures, and bosses.',
  },
  {
    title: 'Items and Equipment',
    body: 'Weapons, armor, tools, food, transportation, and rare items.',
  },
  {
    title: 'Biomes and Dimensions',
    body: 'Overworld biomes, Nether environments, End locations, and special terrain.',
  },
  {
    title: 'Structures and Locations',
    body: 'Generated structures, villages, dungeons, and special locations.',
  },
  {
    title: 'Crafting, Redstone, Mechanics',
    body: 'Recipes, potions, redstone components, enchantments, and survival systems.',
  },
] as const;

const TIPS = [
  'Skip the first obvious mob or block that pops into your head.',
  'Remember biomes, structures, and dimensions — not only combat mobs.',
  'Newer updates hide rare valid answers many players forget.',
  'Crafting stations and redstone parts often score higher than dirt and stone.',
  'Historical / older features can still count when the prompt allows.',
  'Wrong or unrelated answers always score zero — pass instead of guessing wild.',
] as const;

const RANKS = [
  { name: 'New Miner', note: '0–99 pts' },
  { name: 'Cave Explorer', note: '100–199 pts' },
  { name: 'Diamond Hunter', note: '200–299 pts' },
  { name: 'Nether Adventurer', note: '300–399 pts' },
  { name: 'Mineillion Legend', note: '400+ pts' },
] as const;

const FEATURES = [
  'Seven-round Mineillion challenge',
  `${MINEILLION_CONFIG.promptSeconds}-second countdown`,
  'Categories across blocks, mobs, items, biomes, structures',
  'Curated validation with aliases',
  'Mineillion scoring labels (not official Minecraft item rarities)',
  'Rarity meter + streak / rare bonuses',
  'Fan-made — original voxel art, no official logos',
] as const;

const FAQS = [
  {
    q: 'What is Mineillion?',
    a: 'Mineillion is a Minecraft-themed rarity-answer challenge on KrillionPro. Seven timed rounds reward uncommon valid answers about blocks, mobs, items, biomes, and more. Also searched as mineillion krillion or minellion. Fan-made — not affiliated with Mojang or Microsoft.',
  },
  {
    q: 'Is Mineillion the same as Minecraft Krillion?',
    a: 'Both use the same curated Minecraft answer bank. Mineillion is the Mineillion-branded adventure with its own tier labels (Common Block through Mineillion Legend), 45-second rounds, and voxel chrome. Minecraft Krillion remains a sibling page with Daily/Unlimited modes.',
  },
  {
    q: 'How many rounds are there?',
    a: `Seven rounds per dive, with ${MINEILLION_CONFIG.promptSeconds} seconds on each prompt.`,
  },
  {
    q: 'Does Mineillion use Minecraft’s official rarity system?',
    a: 'No. Mineillion has its own rarity scoring based on curated uncommon-valid answers. Official Minecraft item rarity labels are a separate system.',
  },
  {
    q: 'Is Mineillion an official Minecraft game?',
    a: 'No. It is an independently developed fan-inspired game on KrillionPro. Not affiliated with Mojang, Microsoft, or Minecraft. No official logos or textures as branding.',
  },
  {
    q: 'Can I play on mobile?',
    a: 'Yes. Mobile, tablet, and desktop browsers are supported.',
  },
  {
    q: 'Is Mineillion free?',
    a: 'Yes. Play free in the browser on KrillionPro — no account required for the core challenge.',
  },
] as const;

export const MINEILLION_FAQ_ITEMS = FAQS;

const MORE = [
  { href: '/minecraft-krillion-game', label: 'Minecraft Krillion' },
  { href: '/starillion-brawl-stars', label: 'Starillion' },
  { href: '/krillion-animal', label: 'Animal Krillion' },
  { href: '/science-krillion', label: 'Science Krillion' },
  { href: '/too-clever-krillion', label: 'Too Clever Krillion' },
  { href: '/one-in-a-krillion', label: 'One in a Krillion' },
  { href: '/daily-challenge', label: 'Daily Dive' },
  { href: '/unlimited-krillion', label: 'Unlimited Krillion' },
  { href: '/games', label: 'All KrillionPro games' },
] as const;

export default function MineillionSeoArticle() {
  return (
    <article
      aria-labelledby="mil-seo-heading"
      className="border-t border-emerald-400/25 bg-[#07110c] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-emerald-300 sm:text-[9px]`}
        >
          Mineillion · Mine deeper. Think rarer.
        </p>
        <h2
          id="mil-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          What is Mineillion?
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Mineillion is a Minecraft rarity challenge on KrillionPro. Seven timed rounds ask about
          blocks, mobs, items, biomes, structures, and mechanics. Type a{' '}
          <strong className="text-white">valid</strong> answer — the rarer it is among good
          answers, the more points you earn.
        </p>
        <p className={`${bodyFont.className} mt-3 text-base leading-relaxed text-slate-300`}>
          Tagline:{' '}
          <em className="text-cyan-200">Mine deeper. Think rarer. Become a Mineillion Legend.</em>
        </p>
        <p
          className={`${bodyFont.className} mt-4 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-50`}
        >
          Independent fan-inspired project on KrillionPro. Not affiliated with, endorsed by, or
          sponsored by Mojang or Microsoft. No official logos or textures. Minecraft® and related
          marks belong to their owners.
        </p>
        <p className="mt-5 flex flex-wrap gap-3">
          <a
            href="#mil-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-emerald-300/70 bg-gradient-to-r from-lime-300 via-emerald-500 to-cyan-600 px-6 py-2.5 text-sm font-bold text-slate-950`}
          >
            Play Now
          </a>
          <a
            href="#mil-how"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-emerald-300/50`}
          >
            How to Play
          </a>
        </p>

        <section className="mt-12" aria-labelledby="concept-heading">
          <h3 id="concept-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Minecraft knowledge, Mineillion scoring
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              Instead of multiple choice, you type answers and compete on rarity. The shared pack
              covers mobs, items, potions, updates, plants, dimensions, and tool materials — with
              spelling normalization.
            </p>
            <p>
              Scoring tiers are <strong className="text-white">original Mineillion labels</strong>{' '}
              (Common Block through Mineillion Legend). Prefer the sibling{' '}
              <Link
                href="/minecraft-krillion-game"
                className="font-semibold text-emerald-300 hover:underline"
              >
                Minecraft Krillion
              </Link>{' '}
              page if you want Daily/Unlimited modes on the same knowledge bank.
            </p>
          </div>
        </section>

        <section id="mil-how" className="mt-12 scroll-mt-24" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Mineillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start the seven-round challenge.</li>
            <li>Read the Minecraft question.</li>
            <li>Think of a valid answer.</li>
            <li>Enter it before the {MINEILLION_CONFIG.promptSeconds}-second timer runs out.</li>
            <li>Submit your answer — or Pass if you are stuck.</li>
            <li>Receive rarity points (plus streak / rare bonuses when earned).</li>
            <li>Complete all seven rounds to reveal your final Mineillion rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/mineillion-prompt.webp?v=1"
            alt="Mineillion prompt with rarity meter, timer, answer field, Pass and Submit"
            caption="Playable interface — round counter, question card, 45s timer, answer field, Pass / Submit."
          />
        </section>

        <section className="mt-12" aria-labelledby="categories-heading">
          <h3
            id="categories-heading"
            className={`${displayFont.className} text-2xl font-bold text-white`}
          >
            Question categories
          </h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <li
                key={c.title}
                className="rounded-xl border border-white/10 bg-[#0c1a14]/80 px-4 py-3"
              >
                <p className="font-semibold text-cyan-200">{c.title}</p>
                <p className={`${bodyFont.className} mt-1.5 text-sm text-slate-400`}>{c.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Mineillion scoring tiers
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Valid answers earn curated rarity points. Incorrect answers never receive rarity credit.
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-emerald-400/20 bg-[#0c1a14]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-lime-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/mineillion-reveal.webp?v=1"
            alt="Mineillion reveal showing rarity tier and points"
            caption="Reveal after a hit — Mineillion tier, points, and bonus breakdown."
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
                  r.name === 'Mineillion Legend'
                    ? 'border-emerald-400/45 bg-emerald-500/10'
                    : 'border-white/10 bg-[#0c1a14]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/mineillion-results.webp?v=1"
            alt="Mineillion final results with rank, score, and rundown"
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
            src="/screenshots/mineillion-miss.webp?v=1"
            alt="Mineillion miss screen with zero points"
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
                className="rounded-2xl border border-white/10 bg-[#0c1a14]/90 px-5 py-4 open:border-emerald-400/35"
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
            Mineillion is an original KrillionPro mode inspired by Minecraft knowledge. It is not
            affiliated with, endorsed by, or sponsored by Mojang or Microsoft. Artwork is original
            voxel collage only — no official logos, UI, or texture packs. Trademarks belong to their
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
                <Link href={g.href} className="font-semibold text-emerald-300 hover:underline">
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
