import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { CURRYILLION_CONFIG } from '@/lib/dive/curryillion';

const TIERS = [
  { name: 'Common Curry', pts: '10', note: 'The first curry most players type' },
  { name: 'Unusual Dish', pts: '20', note: 'Clever dodge many still shared' },
  { name: 'Rare Curry', pts: '40', note: 'Solid · less common' },
  { name: 'Very Rare Recipe', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Ultra Rare Discovery', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Curryillion Legend', pts: '100', note: 'Top rarity · +20 rare bonus' },
] as const;

const CATEGORIES = [
  {
    title: 'Indian Curries',
    body: 'Butter chicken, rogan josh, korma, vindaloo, and regional Indian curry varieties.',
  },
  {
    title: 'Asian Curries',
    body: 'Thai, Japanese, Malaysian, Sri Lankan, and other Asian curry traditions.',
  },
  {
    title: 'Spices and Ingredients',
    body: 'Turmeric, cumin, coriander, cardamom, curry leaves, and unusual spices.',
  },
  {
    title: 'Vegetarian Curries',
    body: 'Dal, paneer dishes, vegetable curries, chickpea dishes, and lentil recipes.',
  },
  {
    title: 'Meat and Seafood Curries',
    body: 'Chicken, lamb, fish, prawn, and regional preparations.',
  },
  {
    title: 'Global Curry Culture',
    body: 'British curry-house classics, Japanese curry rice, Caribbean curry, and more.',
  },
] as const;

const TIPS = [
  'Skip butter chicken / tikka masala when a quieter regional curry fits.',
  'South Indian and Bengali dishes often land rarer than north-Indian defaults.',
  'Thai curries beyond green and red (massaman, panang, jungle) score higher.',
  'Spice answers like asafoetida, kalonji, and Kashmiri chili beat turmeric alone.',
  'Wrong or unrelated answers always score zero — pass instead of guessing wild.',
  'Rarity tracks how uncommon a valid answer is — not how spicy or expensive the dish is.',
] as const;

const RANKS = [
  { name: 'Curry Rookie', note: '0–99 pts' },
  { name: 'Spice Explorer', note: '100–199 pts' },
  { name: 'Curry Hunter', note: '200–299 pts' },
  { name: 'Master Chef', note: '300–399 pts' },
  { name: 'Curryillion Legend', note: '400+ pts' },
] as const;

const FEATURES = [
  'Seven-round global curry challenge',
  `${CURRYILLION_CONFIG.promptSeconds}-second countdown`,
  'Indian-led bank with Thai, Japanese, and world curry culture',
  'Spices, vegetarian dishes, and coconut-milk classics',
  'Curated validation with spelling aliases',
  'Curryillion scoring labels + rarity meter',
  'Streak and rare-answer bonuses',
] as const;

const FAQS = [
  {
    q: 'What is Curryillion?',
    a: 'Curryillion is a curry-themed rarity game on KrillionPro. Players submit food-related answers about curries, spices, and culinary traditions and earn points based on how uncommon those valid answers are.',
  },
  {
    q: 'Is Curryillion only about Indian curry?',
    a: 'No. Indian curries lead the pack, but prompts also cover Thai, Japanese, Malaysian, Sri Lankan, Caribbean, and other curry traditions.',
  },
  {
    q: 'How many rounds are there?',
    a: `The standard game has seven rounds of ${CURRYILLION_CONFIG.promptSeconds} seconds each.`,
  },
  {
    q: 'Can I submit any curry dish?',
    a: 'You can submit a dish that correctly matches the question. The game checks validity against the curated bank (with aliases) before awarding rarity points.',
  },
  {
    q: 'How are rare answers scored?',
    a: 'Valid answers land in curated Curryillion tiers from Common Curry to Curryillion Legend. Wrong answers score zero. Live submission-frequency rarity is deferred; v1 uses curated rarity.',
  },
  {
    q: 'Is Curryillion free?',
    a: 'Yes. Play free in the browser on KrillionPro — no account required for the core challenge.',
  },
] as const;

export const CURRYILLION_FAQ_ITEMS = FAQS;

const MORE = [
  { href: '/food-krillion', label: 'Food Krillion' },
  { href: '/asian-food-krillion', label: 'Asian Food Krillion' },
  { href: '/east-asian-food-krillion', label: 'East Asian Food Krillion' },
  { href: '/frat-krillion', label: 'Frat Krillion' },
  { href: '/mineillion', label: 'Mineillion' },
  { href: '/daily-challenge', label: 'Daily Dive' },
  { href: '/unlimited-krillion', label: 'Unlimited Krillion' },
  { href: '/games', label: 'All KrillionPro games' },
] as const;

export default function CurryillionSeoArticle() {
  return (
    <article
      aria-labelledby="curryillion-seo-heading"
      className="border-t border-[#D97724]/30 bg-[#2a1015] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-[#E7B83F] sm:text-[9px]`}
        >
          Curryillion · Think spicy. Answer differently.
        </p>
        <h2
          id="curryillion-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          What is Curryillion?
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Curryillion is an online food-themed rarity game on KrillionPro. Seven timed rounds explore
          Indian curries, global curry dishes, spices, ingredients, and culinary traditions. Type a{' '}
          <strong className="text-white">valid</strong> answer — the rarer it is among good answers,
          the more points you earn.
        </p>
        <p className={`${bodyFont.className} mt-3 text-base leading-relaxed text-slate-300`}>
          Tagline:{' '}
          <em className="text-[#FFF3DD]">
            Think spicy. Answer differently. Become a Curryillion Legend.
          </em>
        </p>
        <p className={`${bodyFont.className} mt-3 text-base leading-relaxed text-slate-300`}>
          Unlike a conventional food quiz, Curryillion rewards valid answers that fewer players
          would submit — not the hottest chili or the most famous restaurant dish.
        </p>
        <p className="mt-5 flex flex-wrap gap-3">
          <a
            href="#cy-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-[#E7B83F]/70 bg-gradient-to-r from-[#FFF3DD] via-[#D97724] to-[#A52A2A] px-6 py-2.5 text-sm font-bold text-[#35151B]`}
          >
            Play Curryillion
          </a>
          <a
            href="#cy-how"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-[#E7B83F]/50`}
          >
            How to Play
          </a>
        </p>

        <section className="mt-12" aria-labelledby="concept-heading">
          <h3 id="concept-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Curry knowledge, rarity scoring
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              Instead of multiple choice, you type answers and compete on rarity. The bank covers
              Indian regional curries, Thai and Japanese classics, spices, vegetarian dishes, and
              coconut-milk preparations — with spelling normalization. Pack last verified{' '}
              <strong className="text-white">{CURRYILLION_CONFIG.lastVerified}</strong>.
            </p>
            <p>
              Scoring tiers are <strong className="text-white">original Curryillion labels</strong>{' '}
              (Common Curry through Curryillion Legend). Rarity is about how uncommon a valid answer
              is — not how spicy or expensive the dish is.
            </p>
          </div>
        </section>

        <section id="cy-how" className="mt-12 scroll-mt-24" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Curryillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start Curryillion.</li>
            <li>Read the curry-related question.</li>
            <li>Type one valid answer.</li>
            <li>Submit within {CURRYILLION_CONFIG.promptSeconds} seconds — or Pass if stuck.</li>
            <li>Earn points according to answer rarity (plus streak / rare bonuses).</li>
            <li>Complete seven rounds.</li>
            <li>See your final Curryillion rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/curryillion-prompt.webp?v=1"
            alt="Curryillion prompt with rarity meter, timer, answer field, Pass and Submit"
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
                className="rounded-xl border border-white/10 bg-[#35151B]/80 px-4 py-3"
              >
                <p className="font-semibold text-[#E7B83F]">{c.title}</p>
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
            Butter chicken may be common; a less-submitted regional curry can be rarer.
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-[#D97724]/25 bg-[#35151B]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-[#E7B83F]">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/curryillion-reveal.webp?v=1"
            alt="Curryillion reveal showing rarity tier and points"
            caption="Reveal after a hit — Curryillion tier, points, and bonus breakdown."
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
                  r.name === 'Curryillion Legend'
                    ? 'border-[#E7B83F]/45 bg-[#D97724]/15'
                    : 'border-white/10 bg-[#35151B]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/curryillion-results.webp?v=1"
            alt="Curryillion final results with rank, score, and rundown"
            caption="Final results — rank, score, prompt rundown, and Play Again."
          />
        </section>

        <section className="mt-12" aria-labelledby="why-heading">
          <h3 id="why-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Why play Curryillion?
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Discover Indian regional curries.</li>
            <li>Explore Asian and international curry dishes.</li>
            <li>Test your food knowledge.</li>
            <li>Learn about unusual spices and ingredients.</li>
            <li>Compete for rare-answer scores.</li>
            <li>Discover dishes you may never have heard of.</li>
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
          <p className={`${bodyFont.className} mt-4 text-sm text-slate-400`}>
            Spice Challenge, Regional Curry, Mystery Curry, Daily Curryillion, and live frequency
            rarity are planned expansions — v1 ships the core seven-round dive.
          </p>
          <ArticleShot
            src="/screenshots/curryillion-miss.webp?v=1"
            alt="Curryillion miss screen with zero points"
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
                className="rounded-2xl border border-white/10 bg-[#35151B]/90 px-5 py-4 open:border-[#D97724]/40"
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
            Related food games
          </h3>
          <ul className={`${bodyFont.className} mt-4 space-y-2 text-base text-slate-300`}>
            {MORE.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="font-semibold text-[#E7B83F] hover:underline">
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
