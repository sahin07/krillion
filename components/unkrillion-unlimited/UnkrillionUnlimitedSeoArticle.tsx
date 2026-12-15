import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { UNKU_CONFIG } from '@/lib/dive/unkrillion-unlimited';

const TIERS = [
  { name: 'Ordinary', pts: '10', note: 'The first answer most players type' },
  { name: 'Unusual', pts: '20', note: 'Clever dodge many still shared' },
  { name: 'Rare', pts: '40', note: 'Solid · less common' },
  { name: 'Very Rare', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Extremely Rare', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Unkrillion', pts: '100', note: 'Top rarity · +20 rare bonus' },
] as const;

const CATEGORIES = [
  { title: 'Strange Objects', body: 'Unusual things people collect, pack, or leave behind.' },
  { title: 'Food and Drinks', body: 'Rare sodas, odd foods, and unexpected flavors.' },
  { title: 'Animals', body: 'Lesser-known creatures and surprising fauna.' },
  { title: 'Places', body: 'Remote spots and unexpected locations.' },
  { title: 'Everyday Life', body: 'Habits, lost items, and ordinary mysteries.' },
  { title: 'Science & Nature', body: 'Phenomena, ocean finds, and glowing oddities.' },
  { title: 'Creative & Fiction', body: 'Dream logic, fictional inventions, mystery objects.' },
  { title: 'History & Occupations', body: 'Obscure jobs, instruments, and historical enigmas.' },
] as const;

const RANKS = [
  { name: 'Ordinary Thinker', note: '0–149 pts' },
  { name: 'Curious Explorer', note: '150–349 pts' },
  { name: 'Rare Finder', note: '350–599 pts' },
  { name: 'Unusual Genius', note: '600–899 pts' },
  { name: 'Unlimited Master', note: '900–1199 pts' },
  { name: 'Unkrillion Legend', note: '1200+ pts' },
] as const;

const FAQS = [
  {
    q: 'What is Unkrillion Unlimited?',
    a: 'An endless-style rare-answer game on KrillionPro. Keep answering open-ended questions for as long as you want, then End Run for your rank and personal best.',
  },
  {
    q: 'Is Unkrillion Unlimited endless?',
    a: 'Yes. Endless Mode has no fixed round limit. Continue through shuffled challenges until you choose End Run.',
  },
  {
    q: 'How is it different from Unkrillion?',
    a: 'Classic Unkrillion is a fixed seven-round dive. Unkrillion Unlimited is continuous play with a larger question pool, Challenge N HUD, and local personal-best tracking.',
  },
  {
    q: 'Can I play for free?',
    a: 'Yes. Free in the browser — no account required for the core endless challenge.',
  },
  {
    q: 'Are questions repeated?',
    a: 'Within a run, the pool is shuffled and recent prompts are skipped when reshuffling. The curated pool is finite (~20 prompts in v1).',
  },
  {
    q: 'How do I get the highest score?',
    a: 'Submit valid answers that land in rarer curated tiers, keep a streak, and play more challenges before ending your run.',
  },
] as const;

export const UNKRILLION_UNLIMITED_FAQ_ITEMS = FAQS;

const MORE = [
  { href: '/unkrillion', label: 'Unkrillion' },
  { href: '/unlimited-krillion', label: 'Unlimited Krillion' },
  { href: '/too-clever-krillion', label: 'Too Clever Krillion' },
  { href: '/frat-krillion', label: 'Frat Krillion' },
  { href: '/mineillion', label: 'Mineillion' },
  { href: '/daily-challenge', label: 'Daily Dive' },
  { href: '/games', label: 'All KrillionPro games' },
] as const;

export default function UnkrillionUnlimitedSeoArticle() {
  return (
    <article
      aria-labelledby="unku-seo-heading"
      className="border-t border-violet-400/25 bg-[#0c0914] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-violet-300 sm:text-[9px]`}
        >
          Unkrillion Unlimited · No limits
        </p>
        <h2
          id="unku-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          What is Unkrillion Unlimited?
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Unkrillion Unlimited is the endless sibling of{' '}
          <Link href="/unkrillion" className="font-semibold text-violet-300 hover:underline">
            Unkrillion
          </Link>
          . Open-ended questions, curated rarity scoring, and continuous Challenge N gameplay —
          keep going until you End Run.
        </p>
        <p className={`${bodyFont.className} mt-3 text-base leading-relaxed text-slate-300`}>
          Tagline:{' '}
          <em className="text-amber-100">
            No limits. No ordinary answers. How far can your imagination go?
          </em>
        </p>
        <p className="mt-5 flex flex-wrap gap-3">
          <a
            href="#unku-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-violet-300/70 bg-gradient-to-r from-amber-200 via-blue-500 to-violet-700 px-6 py-2.5 text-sm font-bold text-slate-950`}
          >
            Play Unlimited
          </a>
          <a
            href="#unku-how"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-violet-300/50`}
          >
            How to Play
          </a>
        </p>

        <section className="mt-12" aria-labelledby="diff-heading">
          <h3 id="diff-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Endless vs classic Unkrillion
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>No fixed seven-round finish — Continue or End Run.</li>
            <li>Larger shuffled pool (~20 curated prompts in v1).</li>
            <li>Personal best saved in your browser.</li>
            <li>Same rarity craft: Ordinary through Unkrillion.</li>
          </ul>
        </section>

        <section id="unku-how" className="mt-12 scroll-mt-24" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start Unlimited Mode.</li>
            <li>Read the question.</li>
            <li>Enter one valid answer before the {UNKU_CONFIG.promptSeconds}s timer ends.</li>
            <li>Discover your rarity score.</li>
            <li>Continue to the next challenge — or End Run anytime.</li>
            <li>Beat your personal best.</li>
          </ol>
          <ArticleShot
            src="/screenshots/unku-prompt.webp?v=1"
            alt="Unkrillion Unlimited prompt with challenge counter, timer, and answer field"
            caption="Endless HUD — Challenge N, timer, rarity meter, Pass / Submit."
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
                className="rounded-xl border border-white/10 bg-[#161022]/80 px-4 py-3"
              >
                <p className="font-semibold text-violet-200">{c.title}</p>
                <p className={`${bodyFont.className} mt-1.5 text-sm text-slate-400`}>{c.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Rarity scoring
          </h3>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-violet-400/20 bg-[#161022]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-amber-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/unku-reveal.webp?v=1"
            alt="Unkrillion Unlimited reveal with rarity tier and points"
            caption="Reveal — rarity tier, points, Continue or End Run."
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
                  r.name === 'Unkrillion Legend'
                    ? 'border-violet-400/45 bg-violet-500/10'
                    : 'border-white/10 bg-[#161022]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/unku-results.webp?v=1"
            alt="Unkrillion Unlimited run complete with rank and score"
            caption="Run complete — rank, score, challenges, personal best."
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
                className="rounded-2xl border border-white/10 bg-[#161022]/90 px-5 py-4 open:border-violet-400/35"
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
          <ArticleShot
            src="/screenshots/unku-miss.webp?v=1"
            alt="Unkrillion Unlimited miss with zero points"
            caption="Miss, pass, or timeout — +0, streak reset, then Continue."
          />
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
          </ul>
        </section>
      </div>
    </article>
  );
}
