import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { UFC_CONFIG } from '@/lib/dive/ufc';

const TIERS = [
  { name: 'Common Contender', pts: '10', note: 'The first answer most fight fans type' },
  { name: 'Unusual Fighter', pts: '20', note: 'Clever dodge many still shared' },
  { name: 'Rare Discovery', pts: '40', note: 'Solid · less common' },
  { name: 'Elite Answer', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Legendary Find', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Octagon Legend', pts: '100', note: 'Top rarity · +20 rare bonus' },
] as const;

const CATEGORIES = [
  {
    title: 'Fighter Universe',
    body: 'Open prompts about MMA competitors, camps, and roles around a fight night — without requiring one branded roster.',
  },
  {
    title: 'Fighting Styles',
    body: 'Wrestling, boxing, Brazilian Jiu-Jitsu, Muay Thai, Judo, Sambo, and other disciplines that feed MMA.',
  },
  {
    title: 'Techniques and Moves',
    body: 'Strikes, submissions, takedowns, defensive tools, and fight terminology.',
  },
  {
    title: 'Championships and Titles',
    body: 'How fights end, title language, and achievement-style knowledge without official belt art.',
  },
  {
    title: 'Weight Classes',
    body: 'Flyweight through heavyweight and related division names used across MMA.',
  },
  {
    title: 'Fight History',
    body: 'Camp habits, cage details, and memorable fight-night structure — evergreen, updateable facts.',
  },
] as const;

const TIPS = [
  'Think beyond the most famous champions.',
  'Remember different martial arts disciplines, not only striking.',
  'Explore lesser-known divisions and techniques.',
  'Consider unusual but valid fight terminology.',
  'Historic rules and endings matter — draws, no contests, technical decisions.',
  'Invalid or unrelated answers never earn rarity points.',
] as const;

const RANKS = [
  { name: 'MMA Rookie', note: 'Beginner' },
  { name: 'Cage Explorer', note: 'Learning the sport' },
  { name: 'Fight Strategist', note: 'Strong MMA knowledge' },
  { name: 'Elite Contender', note: 'Excellent rarity performance' },
  { name: 'Octagon Legend', note: 'Top-level rarity champion' },
] as const;

const FEATURES = [
  'Seven-round MMA rare-answer challenge',
  `${UFC_CONFIG.promptSeconds}-second timer per round`,
  'Open-ended answers — no multiple choice',
  'Curated bank: styles, techniques, classes, cage roles',
  'Aliases and spelling normalization',
  'Rarity meter with Octagon Legend top tier',
  'Streak and rare-answer bonuses',
  'Fan-made branding — no official logos or licensed imagery',
] as const;

const FAQS = [
  {
    q: 'What is UFC Krillion?',
    a: 'An original MMA-themed rare-answer challenge on KrillionPro covering fighting styles, techniques, weight classes, and fight-night knowledge. It is fan-made and not affiliated with UFC or any promotion.',
  },
  {
    q: 'How many rounds are included?',
    a: `Seven rounds per dive, with ${UFC_CONFIG.promptSeconds} seconds on each prompt.`,
  },
  {
    q: 'Do I need to know UFC fighters to play?',
    a: 'MMA knowledge helps, but many prompts focus on techniques, rules, styles, and cage roles — not a single branded fighter list.',
  },
  {
    q: 'How are rarity points calculated?',
    a: 'Valid answers land in curated tiers from Common Contender to Octagon Legend. That keeps scoring fair — not a live crowd-count percentage. Wrong answers score zero.',
  },
  {
    q: 'Is this an official UFC product?',
    a: 'No. UFC Krillion is independent fan-made trivia on KrillionPro. It does not use official logos, trademarks as endorsement, or licensed fighter imagery. UFC® and related marks belong to their owners.',
  },
  {
    q: 'Can I play on mobile?',
    a: 'Yes. Desktop, tablet, and mobile browsers are supported.',
  },
  {
    q: 'Is UFC Krillion free?',
    a: 'Yes. Play free in the browser on KrillionPro — no account required for the core challenge.',
  },
] as const;

export const UFC_FAQ_ITEMS = FAQS;

const MORE = [
  { href: '/gridiron-krillion', label: 'Gridiron Krillion' },
  { href: '/sports-krillion', label: 'Sports Krillion' },
  { href: '/great-ape-krillion', label: 'Great Ape Krillion' },
  { href: '/krillion-animal', label: 'Animal Krillion' },
  { href: '/science-krillion', label: 'Science Krillion' },
  { href: '/doomscrolling-krillion', label: 'Doomscrolling Krillion' },
  { href: '/wordplay-krillion', label: 'Wordplay Krillion' },
  { href: '/wonderhop', label: 'WonderHop' },
  { href: '/unkrillion', label: 'Unkrillion' },
] as const;

export default function UfcSeoArticle() {
  return (
    <article
      aria-labelledby="ufc-seo-heading"
      className="border-t border-red-500/25 bg-[#080303] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-red-300 sm:text-[9px]`}
        >
          UFC Krillion · Think like a fighter. Find the rare answer.
        </p>
        <h2
          id="ufc-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          What is UFC Krillion?
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Step into mixed martial arts as a <strong className="text-white">rare-answer challenge</strong>.
          Discover fighting styles, techniques, weight classes, and fight-night roles while competing
          for uncommon valid answers — not multiple-choice trivia.
        </p>
        <p className={`${bodyFont.className} mt-3 text-base leading-relaxed text-slate-300`}>
          Tagline: <em className="text-amber-200">Enter the Octagon. Think beyond the obvious.</em>
        </p>
        <p
          className={`${bodyFont.className} mt-4 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-100`}
        >
          Fan-made independent trivia on KrillionPro. Not affiliated with, endorsed by, or sponsored
          by UFC or any fight promotion. No official logos or licensed imagery.
        </p>
        <p className="mt-5 flex flex-wrap gap-3">
          <a
            href="#ufc-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-red-300/70 bg-gradient-to-r from-red-600 via-amber-600 to-zinc-900 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Now
          </a>
          <a
            href="#ufc-how"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-red-300/50`}
          >
            How to Play
          </a>
        </p>

        <section className="mt-12" aria-labelledby="concept-heading">
          <h3 id="concept-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            MMA knowledge, rarity scoring
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              UFC Krillion uses a curated MMA answer database: disciplines, techniques, weight-class
              names, cage roles, and evergreen fight-night facts. Aliases cover common spellings.
              Historical and general knowledge stay separate from hyper-current roster gossip so the
              pack can be updated cleanly.
            </p>
            <p>
              Rarity uses <strong className="text-white">curated tiers</strong> (Common Contender
              through Octagon Legend). A rare answer must still be factually relevant — random text
              scores zero.
            </p>
          </div>
        </section>

        <section id="ufc-how" className="mt-12 scroll-mt-24" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play UFC Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start the seven-round challenge.</li>
            <li>Read the MMA question.</li>
            <li>Think of a valid answer.</li>
            <li>Enter it before the {UFC_CONFIG.promptSeconds}-second timer expires.</li>
            <li>Submit your response.</li>
            <li>Earn points based on rarity tier (plus streak / rare bonuses).</li>
            <li>Complete all rounds to reveal your final fighter rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/ufc-prompt.webp?v=1-w"
            alt="UFC Krillion prompt with rarity meter, timer, answer field, Pass and Submit"
            caption="Playable interface — round counter, MMA question, 45s timer, answer field, Pass / Submit."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Rarity scoring system
          </h3>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-red-500/20 bg-[#140808]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-red-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/ufc-reveal.webp?v=1-w"
            alt="UFC Krillion reveal showing rarity tier and points"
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
                className="rounded-xl border border-white/10 bg-[#140808]/80 px-4 py-3"
              >
                <p className="font-semibold text-amber-200">{c.title}</p>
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
            src="/screenshots/ufc-miss.webp?v=1-w"
            alt="UFC Krillion miss screen with zero points"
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
            Final results and fighter ranks
          </h3>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'Octagon Legend'
                    ? 'border-red-400/45 bg-red-500/10'
                    : 'border-white/10 bg-[#140808]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/ufc-results.webp?v=1-w"
            alt="UFC Krillion final results with rank, score, and rundown"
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
                className="rounded-2xl border border-white/10 bg-[#140808]/90 px-5 py-4 open:border-red-400/35"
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
                <Link href={g.href} className="font-semibold text-red-300 hover:underline">
                  {g.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/games" className="font-semibold text-red-300 hover:underline">
                All KrillionPro games
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
