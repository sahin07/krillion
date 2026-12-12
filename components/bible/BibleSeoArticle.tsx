import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { BIBLE_CONFIG } from '@/lib/dive/bible';

const TIERS = [
  { name: 'Common', pts: '10', note: 'The first famous biblical answer many players type' },
  { name: 'Unusual', pts: '20', note: 'Still well-known, but a step past the first reflex' },
  { name: 'Rare', pts: '40', note: 'Solid scripture knowledge · less shared' },
  { name: 'Very Rare', pts: '60', note: 'Uncommon valid pick · +10 rare bonus' },
  { name: 'Ultra Rare', pts: '80', note: 'Lesser-known figure or detail · +15 rare bonus' },
  { name: 'Bible Legend', pts: '100', note: 'Top tier · +20 rare bonus' },
] as const;

const CATEGORIES = [
  {
    title: 'Biblical People',
    body: 'Prophets, kings, apostles, judges, disciples, patriarchs, and quieter figures.',
  },
  {
    title: 'Biblical Places',
    body: 'Cities, kingdoms, mountains, rivers, regions, and journey stops.',
  },
  {
    title: 'Books of the Bible',
    body: 'Old and New Testament books — famous titles and shorter, quieter ones.',
  },
  {
    title: 'Stories and Events',
    body: 'Journeys, miracles, battles, and pivotal moments across scripture.',
  },
  {
    title: 'Biblical Objects',
    body: 'Tools, instruments, clothing, and symbolic items from biblical accounts.',
  },
  {
    title: 'Animals and Nature',
    body: 'Creatures, plants, and natural images mentioned in biblical passages.',
  },
  {
    title: 'Teachings and Parables',
    body: 'Parables, commandments, and teachings that reward precise recall.',
  },
] as const;

const TIPS = [
  'Burn the first famous name — Common answers often live there.',
  'Think across both Old and New Testament when the prompt allows.',
  'Aliases and alternate spellings count when they match the bank.',
  'Stay factual — invented names never earn rarity points.',
  'Use the full clock. Forty-five seconds is room to dig quieter names.',
  'Watch your streak — consecutive valid hits stack bonus points.',
] as const;

const RANKS = [
  { name: 'Bible Beginner', note: '0–99 pts' },
  { name: 'Scripture Explorer', note: '100–199 pts' },
  { name: 'Biblical Scholar', note: '200–299 pts' },
  { name: 'Wisdom Seeker', note: '300–399 pts' },
  { name: 'Bible Legend', note: '400+ pts' },
] as const;

const FEATURES = [
  'Seven-round Bible knowledge challenge',
  `${BIBLE_CONFIG.promptSeconds}-second timed submissions`,
  'People, places, books, parables, animals, and worship objects',
  'Curated validation with aliases and spelling variants',
  'Rarity tiers from Common to Bible Legend',
  'Scripture Meter + streak / rare-answer bonuses',
  'Selected scripture reference notes on reveal',
  'Final rank reveal after seven rounds',
] as const;

const FAQS = [
  {
    q: 'What is Bible Krillion?',
    a: 'Bible Krillion is a Bible-themed rarity game on KrillionPro. Players submit valid answers about biblical people, places, books, stories, and objects — uncommon correct answers score more.',
  },
  {
    q: 'Is Bible Krillion a Bible quiz?',
    a: 'It is similar to Bible trivia, but its main feature is rarity-based scoring rather than multiple-choice testing alone. You type your own answer.',
  },
  {
    q: 'How many rounds are there?',
    a: `Seven rounds per challenge, with ${BIBLE_CONFIG.promptSeconds} seconds on each prompt.`,
  },
  {
    q: 'Can I answer questions about the Old and New Testaments?',
    a: 'Yes. The starter pack includes both Old and New Testament topics.',
  },
  {
    q: 'Are lesser-known biblical people included?',
    a: 'Yes. Famous names score lower; quieter valid figures can land Ultra Rare or Bible Legend tiers.',
  },
  {
    q: 'Does the game show Bible verses?',
    a: 'Selected hits show short scripture references (book and chapter ranges). We do not paste large copyrighted translation text.',
  },
  {
    q: 'Which Bible canon does Bible Krillion use?',
    a: 'v1 scoring uses the 66-book Protestant canon. That choice is disclosed here so players know the bank’s boundaries.',
  },
  {
    q: 'Is Bible Krillion free?',
    a: 'Yes. Play free in the browser on KrillionPro — no account required for the core challenge.',
  },
  {
    q: 'Is Bible Krillion an official Krillion game?',
    a: 'It is an independently developed mode on KrillionPro inspired by rare-answer gameplay — not a test of religious belief or church affiliation.',
  },
] as const;

export const BIBLE_FAQ_ITEMS = FAQS;

const MORE = [
  { href: '/science-krillion', label: 'Science Krillion' },
  { href: '/medical-krillion', label: 'Medical Krillion' },
  { href: '/wordplay-krillion', label: 'Wordplay Krillion' },
  { href: '/too-clever-krillion', label: 'Too Clever Krillion' },
  { href: '/one-in-a-krillion', label: 'One in a Krillion' },
] as const;

export default function BibleSeoArticle() {
  return (
    <article
      aria-labelledby="bible-seo-heading"
      className="border-t border-amber-500/25 bg-[#0c0708] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-amber-300 sm:text-[9px]`}
        >
          Bible Krillion · Know the Bible. Discover uncommon answers.
        </p>
        <h2
          id="bible-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          What is Bible Krillion?
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Bible Krillion is an online Bible knowledge and rare-answer game. Players answer questions
          about biblical people, places, books, stories, events, teachings, and objects — then score
          on rarity, not just correctness.
        </p>
        <p className={`${bodyFont.className} mt-3 text-base leading-relaxed text-slate-300`}>
          Tagline:{' '}
          <em className="text-amber-200">
            Test your Bible knowledge. Discover rare answers. Become a Bible Legend.
          </em>
        </p>
        <p className="mt-5 flex flex-wrap gap-3">
          <a
            href="#bible-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-amber-300/70 bg-gradient-to-r from-amber-400 via-rose-700 to-stone-900 px-6 py-2.5 text-sm font-bold text-slate-950`}
          >
            Play Now
          </a>
          <a
            href="#bible-categories"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-amber-300/50`}
          >
            Explore Categories
          </a>
        </p>

        <section className="mt-12" aria-labelledby="concept-heading">
          <h3 id="concept-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Why play Bible Krillion?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              Test Bible knowledge, discover lesser-known people and places, and explore both
              Testaments without a multiple-choice sheet. This is a{' '}
              <strong className="text-white">knowledge-discovery game</strong>, not a test of belief.
            </p>
            <p>
              Scoring uses a curated bank with aliases. Invented names score zero. v1 uses the{' '}
              <strong className="text-amber-200">66-book Protestant canon</strong> and short scripture
              references where available — never large copyrighted translation dumps.
            </p>
          </div>
        </section>

        <section id="bible-how" className="mt-12 scroll-mt-24" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Bible Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start Bible Krillion.</li>
            <li>Read the question.</li>
            <li>Enter one biblical answer.</li>
            <li>Submit before the {BIBLE_CONFIG.promptSeconds}-second timer ends.</li>
            <li>Discover its rarity, score, and any scripture note.</li>
            <li>Complete all seven rounds.</li>
            <li>See your final Bible Krillion rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/bible-prompt.webp?v=1"
            alt="Bible Krillion prompt with timer, scripture meter, answer field, Pass and Submit"
            caption="Playable interface — round counter, Bible prompt, 45s timer, answer field, Pass / Submit."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Rarity scoring
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            First validate the answer against the curated Bible bank, then score rarity. A rare answer
            must still be correct.
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-amber-500/20 bg-[#241014]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-amber-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/bible-reveal.webp?v=1"
            alt="Bible Krillion reveal showing rarity tier, points, and scripture note"
            caption="Reveal after a hit — rarity tier, points, bonuses, and a short scripture reference when available."
          />
        </section>

        <section
          id="bible-categories"
          className="mt-12 scroll-mt-24"
          aria-labelledby="categories-heading"
        >
          <h3
            id="categories-heading"
            className={`${displayFont.className} text-2xl font-bold text-white`}
          >
            Bible categories
          </h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <li
                key={c.title}
                className="rounded-xl border border-white/10 bg-[#241014]/80 px-4 py-3"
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
            src="/screenshots/bible-miss.webp?v=1"
            alt="Bible Krillion miss screen with zero points"
            caption="Miss, pass, or timeout — +0, streak reset, then continue."
          />
        </section>

        <section className="mt-12" aria-labelledby="tips-heading">
          <h3 id="tips-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tips for rarer valid answers
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            {TIPS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Final player ranks
          </h3>
          <p className={`${bodyFont.className} mt-3 text-sm text-slate-400`}>
            Proposed game ranks — not religious or academic qualifications.
          </p>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'Bible Legend'
                    ? 'border-amber-400/45 bg-rose-900/20'
                    : 'border-white/10 bg-[#241014]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/bible-results.webp?v=1"
            alt="Bible Krillion final results with rank, score, and rundown"
            caption="Final results — rank, score, prompt rundown, Play Again, and Share."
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
                className="rounded-2xl border border-white/10 bg-[#241014]/90 px-5 py-4 open:border-amber-400/35"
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
            {MORE.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="font-semibold text-amber-300 hover:underline">
                  {g.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/games" className="font-semibold text-amber-300 hover:underline">
                All KrillionPro games
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
