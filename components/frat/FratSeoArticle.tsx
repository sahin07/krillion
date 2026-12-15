import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { FRAT_CONFIG } from '@/lib/dive/frat';

const TIERS = [
  { name: 'Common Answer', pts: '10', note: 'The first answer most players type' },
  { name: 'Unusual Answer', pts: '20', note: 'Clever dodge many still shared' },
  { name: 'Rare Discovery', pts: '40', note: 'Solid · less common' },
  { name: 'Very Rare Find', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Ultra Rare Answer', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Frat Legend', pts: '100', note: 'Top rarity · +20 rare bonus' },
] as const;

const CATEGORIES = [
  {
    title: 'Fraternity Life',
    body: 'Chapter culture, recruitment, philanthropy, and brotherhood — without unsafe hazing tropes.',
  },
  {
    title: 'Greek Letters',
    body: 'The Greek alphabet and letter names used across campus organizations.',
  },
  {
    title: 'College Parties & Gatherings',
    body: 'Social events and campus gatherings focused on community, not risky drinking challenges.',
  },
  {
    title: 'Campus Traditions',
    body: 'University customs, rivalries, commencement, and local quirks.',
  },
  {
    title: 'College Organizations',
    body: 'Clubs, councils, bands, honor societies, and student groups.',
  },
  {
    title: 'American College Culture',
    body: 'Everyday campus life — dorms, events, spirit, and student experiences.',
  },
] as const;

const TIPS = [
  'Skip the first “Alpha / Beta / house” default when a quieter valid answer fits.',
  'Think campus-wide: clubs, traditions, and orgs — not only Greek life.',
  'Greek letters beyond the first few often score higher.',
  'Philanthropy, alumni, and chapter governance terms can land rare.',
  'Wrong or unrelated answers always score zero — pass instead of guessing wild.',
  'This mode rewards safe campus culture knowledge — not hazing or unsafe party tropes.',
] as const;

const RANKS = [
  { name: 'Campus Rookie', note: '0–99 pts' },
  { name: 'Fraternity Explorer', note: '100–199 pts' },
  { name: 'Greek Life Hunter', note: '200–299 pts' },
  { name: 'Campus Legend', note: '300–399 pts' },
  { name: 'Frat Krillion Legend', note: '400+ pts' },
] as const;

const FEATURES = [
  'Seven-round campus culture challenge',
  `${FRAT_CONFIG.promptSeconds}-second countdown`,
  'Greek letters, traditions, orgs, and fraternity terminology',
  'Curated validation with aliases',
  'Frat Krillion scoring labels (not official chapter ranks)',
  'Rarity meter + streak / rare bonuses',
  'Fan-made — original varsity art, no official crests',
] as const;

const FAQS = [
  {
    q: 'What is Frat Krillion?',
    a: 'Frat Krillion is a college-culture rarity challenge on KrillionPro. Seven timed rounds reward uncommon valid answers about fraternity life, Greek letters, campus traditions, and American university culture. Fan-made — not an official fraternity or university product.',
  },
  {
    q: 'How many rounds are there?',
    a: `Seven rounds per dive, with ${FRAT_CONFIG.promptSeconds} seconds on each prompt.`,
  },
  {
    q: 'Do I need to know about fraternities?',
    a: 'No. Prompts also cover general college culture, campus traditions, and student organizations.',
  },
  {
    q: 'How are rare answers scored?',
    a: 'Valid answers land in curated Frat Krillion tiers from Common Answer to Frat Legend. Wrong answers score zero. Live submission-frequency rarity is deferred; v1 uses curated rarity.',
  },
  {
    q: 'Is Frat Krillion an official fraternity game?',
    a: 'No. It is an independently developed online game on KrillionPro, not affiliated with any fraternity, sorority, or university.',
  },
  {
    q: 'Does the game promote hazing or unsafe drinking?',
    a: 'No. The curated bank and copy focus on safe campus culture. Hazing and unsafe drinking are not rewarded answers.',
  },
  {
    q: 'Is Frat Krillion free?',
    a: 'Yes. Play free in the browser on KrillionPro — no account required for the core challenge.',
  },
] as const;

export const FRAT_FAQ_ITEMS = FAQS;

const MORE = [
  { href: '/mineillion', label: 'Mineillion' },
  { href: '/starillion-brawl-stars', label: 'Starillion' },
  { href: '/too-clever-krillion', label: 'Too Clever Krillion' },
  { href: '/krillion-animal', label: 'Animal Krillion' },
  { href: '/christmas-krillion', label: 'Christmas Krillion' },
  { href: '/daily-challenge', label: 'Daily Dive' },
  { href: '/unlimited-krillion', label: 'Unlimited Krillion' },
  { href: '/games', label: 'All KrillionPro games' },
] as const;

export default function FratSeoArticle() {
  return (
    <article
      aria-labelledby="frat-seo-heading"
      className="border-t border-amber-400/25 bg-[#120e18] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-amber-300 sm:text-[9px]`}
        >
          Frat Krillion · Think like a campus legend
        </p>
        <h2
          id="frat-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          What is Frat Krillion?
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Frat Krillion is a college-culture rarity challenge on KrillionPro. Seven timed rounds ask
          about fraternity life, Greek letters, campus traditions, and student organizations. Type a{' '}
          <strong className="text-white">valid</strong> answer — the rarer it is among good answers,
          the more points you earn.
        </p>
        <p className={`${bodyFont.className} mt-3 text-base leading-relaxed text-slate-300`}>
          Tagline:{' '}
          <em className="text-amber-100">
            Think like a campus legend. Find the rare answer. Become a Frat Krillion Legend.
          </em>
        </p>
        <p
          className={`${bodyFont.className} mt-4 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-50`}
        >
          Independently developed fan-inspired game on KrillionPro. Not affiliated with any
          fraternity, sorority, or university. No official crests or chapter marks. Playful campus
          culture only — no hazing or unsafe drinking goals.
        </p>
        <p className="mt-5 flex flex-wrap gap-3">
          <a
            href="#frat-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-amber-300/70 bg-gradient-to-r from-amber-200 via-yellow-500 to-purple-800 px-6 py-2.5 text-sm font-bold text-slate-950`}
          >
            Play Now
          </a>
          <a
            href="#frat-how"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-amber-300/50`}
          >
            How to Play
          </a>
        </p>

        <section className="mt-12" aria-labelledby="concept-heading">
          <h3 id="concept-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Campus knowledge, rarity scoring
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              Instead of multiple choice, you type answers and compete on rarity. The bank covers
              Greek letters, chapter terminology, campus events, traditions, and student groups —
              with spelling normalization. Pack last verified{' '}
              <strong className="text-white">{FRAT_CONFIG.lastVerified}</strong>.
            </p>
            <p>
              Scoring tiers are <strong className="text-white">original Frat Krillion labels</strong>{' '}
              (Common Answer through Frat Legend). They are not official fraternity membership ranks.
            </p>
          </div>
        </section>

        <section id="frat-how" className="mt-12 scroll-mt-24" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Frat Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start the seven-round challenge.</li>
            <li>Read the campus-culture question.</li>
            <li>Think of a valid answer.</li>
            <li>Enter it before the {FRAT_CONFIG.promptSeconds}-second timer runs out.</li>
            <li>Submit your answer — or Pass if you are stuck.</li>
            <li>Receive rarity points (plus streak / rare bonuses when earned).</li>
            <li>Complete all seven rounds to reveal your final Frat Krillion rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/frat-prompt.webp?v=1"
            alt="Frat Krillion prompt with rarity meter, timer, answer field, Pass and Submit"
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
                className="rounded-xl border border-white/10 bg-[#1a1524]/80 px-4 py-3"
              >
                <p className="font-semibold text-amber-200">{c.title}</p>
                <p className={`${bodyFont.className} mt-1.5 text-sm text-slate-400`}>{c.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Rarity scoring tiers
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Valid answers earn curated rarity points. Incorrect answers never receive rarity credit.
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-amber-400/20 bg-[#1a1524]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-amber-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/frat-reveal.webp?v=1"
            alt="Frat Krillion reveal showing rarity tier and points"
            caption="Reveal after a hit — Frat Krillion tier, points, and bonus breakdown."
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
                  r.name === 'Frat Krillion Legend'
                    ? 'border-amber-400/45 bg-amber-500/10'
                    : 'border-white/10 bg-[#1a1524]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/frat-results.webp?v=1"
            alt="Frat Krillion final results with rank, score, and rundown"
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
            src="/screenshots/frat-miss.webp?v=1"
            alt="Frat Krillion miss screen with zero points"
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
                className="rounded-2xl border border-white/10 bg-[#1a1524]/90 px-5 py-4 open:border-amber-400/35"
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
          </ul>
        </section>
      </div>
    </article>
  );
}
