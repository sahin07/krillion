import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { UNK_CONFIG } from '@/lib/dive/unkrillion';

const TIERS = [
  { name: 'Ordinary', pts: '10', note: 'The answer everyone reaches first' },
  { name: 'Unusual', pts: '20', note: 'A clever dodge many still typed' },
  { name: 'Rare', pts: '40', note: 'Solid · less shared' },
  { name: 'Very Rare', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Extremely Rare', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Unkrillion', pts: '100', note: 'Exceptionally uncommon · +20 rare bonus' },
] as const;

const CATEGORIES = [
  {
    title: 'Unexpected Objects',
    body: 'Unusual objects, everyday items, and surprising pack-list possibilities.',
  },
  {
    title: 'Strange Places',
    body: 'Unusual locations, remote destinations, and unexpected places to find things.',
  },
  {
    title: 'Rare Discoveries',
    body: 'Lesser-known animals, obscure finds, and interesting real-world discoveries.',
  },
  {
    title: 'Creative Thinking',
    body: 'Unexpected ideas, imaginative possibilities, and unusual solutions.',
  },
  {
    title: 'Hidden Knowledge',
    body: 'Forgotten inventions, obscure discoveries, and lesser-known information.',
  },
  {
    title: 'Wild Possibilities',
    body: 'Strange scenarios, unconventional uses, and answers that still have to be valid.',
  },
] as const;

const TIPS = [
  'Don’t always choose the first obvious answer.',
  'Think of less familiar but real possibilities.',
  'Explore different categories — objects, places, inventions, habits.',
  'Consider unusual real-world examples, not fantasy nonsense.',
  'Avoid random unrelated answers — invalid picks score zero.',
  'Balance creativity with correctness.',
] as const;

const RANKS = [
  { name: 'Ordinary Thinker', note: 'Beginner' },
  { name: 'Curious Explorer', note: 'Developing creativity' },
  { name: 'Rare Finder', note: 'Finds unusual answers' },
  { name: 'Unusual Genius', note: 'Excellent rarity performance' },
  { name: 'Unkrillion Legend', note: 'Exceptional rarity champion' },
] as const;

const FEATURES = [
  'Seven-round unusual-answer challenge',
  `${UNK_CONFIG.promptSeconds}-second timed submissions`,
  'Open-ended questions — type your own answer',
  'Curated validation with aliases and spelling variants',
  'Rarity tiers from Ordinary to Unkrillion',
  'Rarity meter + streak / rare-answer bonuses',
  'Final rank reveal after seven rounds',
  'Own visual identity — not a reskin of ocean Daily Dive',
] as const;

const FAQS = [
  {
    q: 'What is Unkrillion?',
    a: 'Unkrillion is an original open-ended rarity challenge on KrillionPro. Players type unusual but valid answers to unexpected questions and earn points by rarity tier.',
  },
  {
    q: 'How many rounds are in Unkrillion?',
    a: `Seven rounds per challenge, with ${UNK_CONFIG.promptSeconds} seconds on each prompt.`,
  },
  {
    q: 'How do I earn more points?',
    a: 'Submit answers that are valid for the prompt and land in higher curated rarity tiers. Ordinary answers still count — Unkrillion-tier hits pay most.',
  },
  {
    q: 'Is Unkrillion a trivia game?',
    a: 'It uses open knowledge-style prompts, but it is not multiple-choice trivia. The focus is typing your own answer and scoring rarity, not picking A/B/C/D.',
  },
  {
    q: 'How does rarity scoring work?',
    a: 'KrillionPro uses curated answer banks with tiers (Ordinary through Unkrillion). That keeps scoring fair and consistent — not a live crowd-count percentage mid-dive. Invalid answers never earn rarity points.',
  },
  {
    q: 'Can I play Unkrillion on mobile?',
    a: 'Yes. Unkrillion supports mobile, tablet, and desktop browsers.',
  },
  {
    q: 'Is Unkrillion free?',
    a: 'Yes. Play free in the browser on KrillionPro — no account required for the core challenge.',
  },
] as const;

export const UNKRILLION_FAQ_ITEMS = FAQS;

const MORE = [
  { href: '/unkrillion-unlimited', label: 'Unkrillion Unlimited' },
  { href: '/one-in-a-krillion', label: 'One in a Krillion' },
  { href: '/wordplay-krillion', label: 'Wordplay Krillion' },
  { href: '/krillion-animal', label: 'Animal Krillion' },
  { href: '/science-krillion', label: 'Science Krillion' },
  { href: '/wonderhop', label: 'WonderHop' },
  { href: '/doomscrolling-krillion', label: 'Doomscrolling Krillion' },
  { href: '/gridiron-krillion', label: 'Gridiron Krillion' },
] as const;

export default function UnkrillionSeoArticle() {
  return (
    <article
      aria-labelledby="unk-seo-heading"
      className="border-t border-lime-500/25 bg-[#050a08] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-lime-300 sm:text-[9px]`}
        >
          Unkrillion · Think beyond ordinary. Discover the unexpected.
        </p>
        <h2
          id="unk-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          What is Unkrillion?
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Challenge your imagination with Unkrillion. Explore unexpected questions, think beyond the
          obvious, and discover answers other players might overlook — as long as they stay{' '}
          <strong className="text-white">valid</strong>.
        </p>
        <p className={`${bodyFont.className} mt-3 text-base leading-relaxed text-slate-300`}>
          Tagline: <em className="text-amber-200">The answer everyone knows isn&apos;t always the
          answer worth finding.</em>{' '}
          Want endless challenges? Play{' '}
          <Link href="/unkrillion-unlimited" className="font-semibold text-lime-300 hover:underline">
            Unkrillion Unlimited
          </Link>
          .
        </p>
        <p className="mt-5 flex flex-wrap gap-3">
          <a
            href="#unk-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-lime-300/70 bg-gradient-to-r from-lime-500 via-amber-500 to-teal-800 px-6 py-2.5 text-sm font-bold text-slate-950`}
          >
            Play Now
          </a>
          <a
            href="#unk-how"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-lime-300/50`}
          >
            How to Play
          </a>
        </p>

        <section className="mt-12" aria-labelledby="concept-heading">
          <h3 id="concept-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Unexpected answers to unexpected questions
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              Unkrillion is built around unusual, unexpected, rarely considered answers — not another
              themed trivia reskin. You do not pick from multiple choice. You type your own response
              and compete on rarity.
            </p>
            <p>
              Scoring uses a <strong className="text-white">curated bank</strong> with aliases and
              relevance checks. Random nonsense scores zero. The Unkrillion tier is reserved for valid
              answers that sit at the top of the bank&apos;s rarity ladder.
            </p>
          </div>
        </section>

        <section id="unk-how" className="mt-12 scroll-mt-24" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Unkrillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start a seven-round challenge.</li>
            <li>Read the question carefully.</li>
            <li>Think of an unusual but valid answer.</li>
            <li>Enter it before the {UNK_CONFIG.promptSeconds}-second timer expires.</li>
            <li>Submit your response.</li>
            <li>Receive your rarity score (and any streak / rare bonuses).</li>
            <li>Complete all seven rounds and reveal your final rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/unk-prompt.webp?v=1-w"
            alt="Unkrillion prompt with rarity meter, timer, answer field, Pass and Submit"
            caption="Playable interface — round counter, question card, 45s timer, answer field, Pass / Submit."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Unkrillion rarity scoring
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            An unusual answer must still be correct and relevant. Invalid answers never receive rarity
            points.
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-lime-500/20 bg-[#0a1610]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-lime-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/unk-reveal.webp?v=1-w"
            alt="Unkrillion reveal showing rarity tier and points"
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
                className="rounded-xl border border-white/10 bg-[#0a1610]/80 px-4 py-3"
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
            src="/screenshots/unk-miss.webp?v=1-w"
            alt="Unkrillion miss screen with zero points"
            caption="Miss, pass, or timeout — +0, streak reset, then continue."
          />
        </section>

        <section className="mt-12" aria-labelledby="tips-heading">
          <h3 id="tips-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tips to find unusual answers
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
                  r.name === 'Unkrillion Legend'
                    ? 'border-lime-400/45 bg-lime-500/10'
                    : 'border-white/10 bg-[#0a1610]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/unk-results.webp?v=1-w"
            alt="Unkrillion final results with rank, score, and rundown"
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
                className="rounded-2xl border border-white/10 bg-[#0a1610]/90 px-5 py-4 open:border-lime-400/35"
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
                <Link href={g.href} className="font-semibold text-lime-300 hover:underline">
                  {g.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/games" className="font-semibold text-lime-300 hover:underline">
                All KrillionPro games
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
