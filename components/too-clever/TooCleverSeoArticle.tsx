import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { TCK_CONFIG } from '@/lib/dive/too-clever';

const TIERS = [
  { name: 'Common Thinker', pts: '10', note: 'The first obvious solve many people type' },
  { name: 'Clever Answer', pts: '20', note: 'A witty dodge that still feels familiar' },
  { name: 'Unusual Insight', pts: '40', note: 'A solid lateral angle · less shared' },
  { name: 'Rare Genius', pts: '60', note: 'Uncommon valid solve · +10 rare bonus' },
  { name: 'Brilliant Discovery', pts: '80', note: 'Niche interpretation · +15 rare bonus' },
  { name: 'Too Clever', pts: '100', note: 'Top tier on this page · +20 rare bonus' },
] as const;

const CATEGORIES = [
  {
    title: 'Lateral Thinking',
    body: 'Look at the situation from an unexpected angle — the answer hides in the wording.',
  },
  {
    title: 'Word Tricks',
    body: 'Double meanings, language puzzles, and answers that play with the letters themselves.',
  },
  {
    title: 'Logic and Numbers',
    body: 'Patterns, deductions, and clever number sense when a prompt leans that way.',
  },
  {
    title: 'Creative Thinking',
    body: 'Multiple reasonable answers — originality still has to stay valid.',
  },
  {
    title: 'Tricky Situations',
    body: 'Everyday scenarios with a surprising but logically sound solve.',
  },
  {
    title: 'Unexpected Answers',
    body: 'Challenge assumptions. The bank rewards uncommon interpretations that still fit.',
  },
] as const;

const TIPS = [
  'Burn the first two thoughts — Common Thinker and Clever Answer often live there.',
  'Ask whether the question is literal, figurative, or a word trick.',
  'Stay valid — random nonsense never earns rarity points.',
  'When several answers fit, hunt the less famous valid one.',
  'Use the full clock. Forty-five seconds is room to think sideways.',
  'Watch your Cleverness Streak — consecutive hits stack bonus points.',
] as const;

const RANKS = [
  { name: 'Curious Mind', note: '0–99 pts' },
  { name: 'Clever Thinker', note: '100–199 pts' },
  { name: 'Sharp Strategist', note: '200–299 pts' },
  { name: 'Genius Mind', note: '300–399 pts' },
  { name: 'Too Clever Legend', note: '400+ pts' },
] as const;

const FEATURES = [
  'Seven-round lateral-thinking challenge',
  `${TCK_CONFIG.promptSeconds}-second timed submissions`,
  'Riddles, word tricks, and tricky situations',
  'Curated validation with aliases and spelling variants',
  'Rarity tiers from Common Thinker to Too Clever',
  'Clever meter + streak / rare-answer bonuses',
  'Final rank reveal after seven rounds',
  'Shareable text results (copy / native share)',
] as const;

const FAQS = [
  {
    q: 'What is Too Clever Krillion?',
    a: 'Too Clever Krillion is a creative-thinking rarity game on KrillionPro. Players face riddles, word tricks, logic puzzles, and tricky situations — uncommon valid answers score more.',
  },
  {
    q: 'Is Too Clever Krillion a quiz?',
    a: 'It is a rarity-based thinking game with riddles and creative challenges — not a multiple-choice school quiz. You type your own answer.',
  },
  {
    q: 'How many rounds are there?',
    a: `Seven rounds per challenge, with ${TCK_CONFIG.promptSeconds} seconds on each prompt.`,
  },
  {
    q: 'Can a question have multiple correct answers?',
    a: 'Yes. Many prompts accept several logically valid answers. Rarer curated hits score higher.',
  },
  {
    q: 'Do clever answers earn more points?',
    a: 'Uncommon valid answers can earn more points based on curated rarity tiers. Invalid answers score zero.',
  },
  {
    q: 'Is “Too Clever” the same as the Daily Dive tier?',
    a: 'No. On Daily Dive, Too Clever is a mid-low 15-point trap (clever-but-common). On this game page, Too Clever is the top 100-point tier. See the Too Clever tips guide for Daily Dive scoring.',
  },
  {
    q: 'Is the game free?',
    a: 'Yes. Play free in the browser on KrillionPro — no account required for the core challenge.',
  },
  {
    q: 'Can I play on my phone?',
    a: 'Yes. The interface is responsive across mobile, tablet, and desktop.',
  },
  {
    q: 'Is Too Clever Krillion an official Krillion game?',
    a: 'It is an independently developed mode on KrillionPro inspired by the rare-answer format — not an affiliate of any third-party trivia brand.',
  },
] as const;

export const TCK_FAQ_ITEMS = FAQS;

const MORE = [
  { href: '/one-in-a-krillion', label: 'One in a Krillion' },
  { href: '/wordplay-krillion', label: 'Wordplay Krillion' },
  { href: '/unkrillion', label: 'Unkrillion' },
  { href: '/science-krillion', label: 'Science Krillion' },
  { href: '/doomscrolling-krillion', label: 'Doomscrolling Krillion' },
] as const;

export default function TooCleverSeoArticle() {
  return (
    <article
      aria-labelledby="tck-seo-heading"
      className="border-t border-violet-500/25 bg-[#060814] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-violet-300 sm:text-[9px]`}
        >
          Too Clever Krillion · Think smarter. Answer differently.
        </p>
        <h2
          id="tck-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          What is Too Clever Krillion?
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Too Clever Krillion is a creative-thinking rarity game where players face unusual questions,
          logic puzzles, word tricks, and tricky situations. Unlike traditional quizzes, it is not
          only about knowing a correct answer — it rewards valid answers other players may overlook.
        </p>
        <p className={`${bodyFont.className} mt-3 text-base leading-relaxed text-slate-300`}>
          Tagline:{' '}
          <em className="text-yellow-200">
            Think smarter. Answer differently. Outsmart the ordinary.
          </em>
        </p>
        <p className="mt-5 flex flex-wrap gap-3">
          <a
            href="#tck-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-yellow-300/70 bg-gradient-to-r from-yellow-400 via-violet-500 to-indigo-900 px-6 py-2.5 text-sm font-bold text-slate-950`}
          >
            Play Now
          </a>
          <a
            href="#tck-how"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-violet-300/50`}
          >
            How to Play
          </a>
        </p>

        <section className="mt-12" aria-labelledby="concept-heading">
          <h3 id="concept-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Why play Too Clever Krillion?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              Test lateral-thinking skills, solve unusual brain teasers, and compete for rare-answer
              points. This page owns <strong className="text-white">riddle / aha solves</strong> —
              distinct from Wordplay Krillion (vocabulary rules) and Unkrillion (open unusual-world
              answers).
            </p>
            <p>
              Scoring uses a <strong className="text-white">curated bank</strong> with aliases. Random
              unrelated words score zero. The top tier on this mode is labeled{' '}
              <strong className="text-yellow-200">Too Clever</strong> (100 pts) — different from the
              Daily Dive mid-tier trap of the same name (
              <Link href="/what-is-too-clever-in-krillion" className="font-semibold text-violet-300 hover:underline">
                scoring tips
              </Link>
              ).
            </p>
          </div>
        </section>

        <section id="tck-how" className="mt-12 scroll-mt-24" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Too Clever Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start Too Clever Krillion.</li>
            <li>Read the question carefully.</li>
            <li>Think beyond the obvious answer.</li>
            <li>Type one valid answer within {TCK_CONFIG.promptSeconds} seconds.</li>
            <li>Discover how rare your answer is (and any streak / rare bonuses).</li>
            <li>Complete all seven rounds.</li>
            <li>Earn your final rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/tck-prompt.webp?v=1"
            alt="Too Clever Krillion prompt with timer, clever meter, answer field, Pass and Submit"
            caption="Playable interface — round counter, riddle card, 45s timer, answer field, Pass / Submit."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Rarity scoring
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            First validate the answer, then score rarity from the curated bank. An unusual answer must
            still be correct and relevant.
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-violet-500/20 bg-[#120a24]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-yellow-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/tck-reveal.webp?v=1"
            alt="Too Clever Krillion reveal showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and bonus breakdown."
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
                className="rounded-xl border border-white/10 bg-[#120a24]/80 px-4 py-3"
              >
                <p className="font-semibold text-yellow-200">{c.title}</p>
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
            src="/screenshots/tck-miss.webp?v=1"
            alt="Too Clever Krillion miss screen with zero points"
            caption="Miss, pass, or timeout — +0, streak reset, then continue."
          />
        </section>

        <section className="mt-12" aria-labelledby="tips-heading">
          <h3 id="tips-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tips to dig past the ordinary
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
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'Too Clever Legend'
                    ? 'border-yellow-400/45 bg-violet-500/10'
                    : 'border-white/10 bg-[#120a24]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/tck-results.webp?v=1"
            alt="Too Clever Krillion final results with rank, score, and rundown"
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
                className="rounded-2xl border border-white/10 bg-[#120a24]/90 px-5 py-4 open:border-violet-400/35"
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
                <Link href={g.href} className="font-semibold text-violet-300 hover:underline">
                  {g.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/games" className="font-semibold text-violet-300 hover:underline">
                All KrillionPro games
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
