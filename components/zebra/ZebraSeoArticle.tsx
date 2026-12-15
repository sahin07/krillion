import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { ZEBRA_CONFIG } from '@/lib/dive/zebra';

const TIERS = [
  { name: 'Common Answer', pts: '10', note: 'The first answer most players type' },
  { name: 'Unusual Discovery', pts: '20', note: 'Clever dodge many still shared' },
  { name: 'Rare Species', pts: '40', note: 'Solid · less common' },
  { name: 'Very Rare Find', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Ultra Rare Discovery', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Zebra Legend', pts: '100', note: 'Top rarity · +20 rare bonus' },
] as const;

const CATEGORIES = [
  {
    title: 'Zebra Species',
    body: 'Plains zebra, Grevy’s zebra, mountain zebra, and their subspecies.',
  },
  {
    title: 'Stripes and Appearance',
    body: 'Stripe patterns, coats, mane, ears, and physical characteristics.',
  },
  {
    title: 'Habitat and Geography',
    body: 'Grasslands, mountains, savannas, and African habitats.',
  },
  {
    title: 'Zebra Behavior',
    body: 'Herds, communication, migration, feeding, and social behavior.',
  },
  {
    title: 'African Wildlife',
    body: 'Animals sharing zebra habitats — wildebeest, giraffes, predators, and more.',
  },
  {
    title: 'Rare Zebra Discoveries',
    body: 'Conservation, unusual adaptations, subspecies, and wildlife facts.',
  },
] as const;

const TIPS = [
  'Skip “plains zebra / stripes / Kenya” when a quieter valid answer fits.',
  'Subspecies (Grant’s, Chapman’s, Hartmann’s) often score higher than the three living species.',
  'Savanna neighbors beyond wildebeest and giraffe can land rare.',
  'Habitat words like miombo, karoo, and floodplain beat “grassland” alone.',
  'Wrong or unrelated answers always score zero — pass instead of guessing wild.',
  'Rarity tracks how uncommon a valid answer is — not how rare the animal is in nature.',
] as const;

const RANKS = [
  { name: 'Zebra Rookie', note: '0–99 pts' },
  { name: 'Savanna Explorer', note: '100–199 pts' },
  { name: 'Stripe Hunter', note: '200–299 pts' },
  { name: 'Wildlife Expert', note: '300–399 pts' },
  { name: 'Zebra Legend', note: '400+ pts' },
] as const;

const FEATURES = [
  'Seven-round zebra rarity challenge',
  `${ZEBRA_CONFIG.promptSeconds}-second countdown`,
  'Species, stripes, habitats, behavior, and African wildlife',
  'Curated validation with spelling aliases',
  'Zebra Krillion scoring labels + rarity meter',
  'Streak and rare-answer bonuses',
  'Final wildlife report with rank and rundown',
] as const;

const FAQS = [
  {
    q: 'What is Zebra Krillion?',
    a: 'Zebra Krillion is an animal rarity game on KrillionPro focused on zebras and their wildlife world. Players submit valid answers and earn points based on how uncommon those answers are.',
  },
  {
    q: 'How many zebra species are there?',
    a: 'There are three living zebra species generally recognized: plains zebra, mountain zebra, and Grevy’s zebra. Subspecies and historical forms (like the quagga) can also appear as valid answers.',
  },
  {
    q: 'Is Zebra Krillion only about zebras?',
    a: 'Zebras lead the pack, but prompts also cover related African wildlife, habitats, predators, and conservation.',
  },
  {
    q: 'How many rounds are in the game?',
    a: `Seven rounds per dive, with ${ZEBRA_CONFIG.promptSeconds} seconds on each prompt.`,
  },
  {
    q: 'How are rare answers calculated?',
    a: 'Valid answers land in curated Zebra Krillion tiers from Common Answer to Zebra Legend. Wrong answers score zero. Live submission-frequency rarity is deferred; v1 uses curated rarity — not “how rare in nature.”',
  },
  {
    q: 'Can I play Zebra Krillion for free?',
    a: 'Yes. Play free in the browser on KrillionPro — no account required for the core challenge.',
  },
] as const;

export const ZEBRA_FAQ_ITEMS = FAQS;

const MORE = [
  { href: '/krillion-animal', label: 'Animal Krillion' },
  { href: '/great-ape-krillion', label: 'Great Ape Krillion' },
  { href: '/curryillion', label: 'Curryillion' },
  { href: '/geography-krillion', label: 'Geography Krillion' },
  { href: '/daily-challenge', label: 'Daily Dive' },
  { href: '/unlimited-krillion', label: 'Unlimited Krillion' },
  { href: '/games', label: 'All KrillionPro games' },
] as const;

export default function ZebraSeoArticle() {
  return (
    <article
      aria-labelledby="zebra-seo-heading"
      className="border-t border-[#D9A441]/30 bg-[#171717] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-[#D9A441] sm:text-[9px]`}
        >
          Zebra Krillion · Think wild. Find the rare answer.
        </p>
        <h2
          id="zebra-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          What is Zebra Krillion?
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Zebra Krillion is an animal-themed rarity game on KrillionPro focused on zebras and their
          wildlife world. Seven timed rounds explore zebra species, stripes, habitats, behavior, and
          African savanna ecosystems. Type a <strong className="text-white">valid</strong> answer —
          the rarer it is among good answers, the more points you earn.
        </p>
        <p className={`${bodyFont.className} mt-3 text-base leading-relaxed text-slate-300`}>
          Tagline:{' '}
          <em className="text-white">
            Think wild. Find the rare answer. Become a Zebra Legend.
          </em>
        </p>
        <p className={`${bodyFont.className} mt-3 text-base leading-relaxed text-slate-300`}>
          Unlike a conventional animal quiz, Zebra Krillion rewards valid answers that fewer players
          would submit — not simply the rarest animal in nature.
        </p>
        <p className="mt-5 flex flex-wrap gap-3">
          <a
            href="#zb-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-[#D9A441]/70 bg-gradient-to-r from-white via-[#D9A441] to-[#657A3E] px-6 py-2.5 text-sm font-bold text-[#171717]`}
          >
            Play Now
          </a>
          <a
            href="#zb-how"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-[#D9A441]/50`}
          >
            How to Play
          </a>
        </p>

        <section className="mt-12" aria-labelledby="concept-heading">
          <h3 id="concept-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Wildlife knowledge, rarity scoring
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              Instead of multiple choice, you type answers and compete on rarity. The bank covers
              zebra species and subspecies, stripe traits, African habitats, herd neighbors, and
              predators — with spelling normalization. Pack last verified{' '}
              <strong className="text-white">{ZEBRA_CONFIG.lastVerified}</strong>.
            </p>
            <p>
              Scoring tiers are <strong className="text-white">original Zebra Krillion labels</strong>{' '}
              (Common Answer through Zebra Legend). A rare wild species is not automatically 100
              points — rarity follows how uncommon a valid submission is.
            </p>
          </div>
        </section>

        <section id="zb-how" className="mt-12 scroll-mt-24" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Zebra Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start Zebra Krillion.</li>
            <li>Read the animal question.</li>
            <li>Enter one valid answer.</li>
            <li>Submit before the {ZEBRA_CONFIG.promptSeconds}-second timer expires — or Pass.</li>
            <li>Earn points according to answer rarity (plus streak / rare bonuses).</li>
            <li>Complete all seven rounds.</li>
            <li>Discover your final Zebra rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/zebra-prompt.webp?v=1"
            alt="Zebra Krillion prompt with rarity meter, timer, answer field, Pass and Submit"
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
                className="rounded-xl border border-white/10 bg-[#202020]/80 px-4 py-3"
              >
                <p className="font-semibold text-[#D9A441]">{c.title}</p>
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
            “Stripes” may be common; a less-submitted subspecies or habitat term can be rarer.
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-[#D9A441]/25 bg-[#202020]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-[#D9A441]">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/zebra-reveal.webp?v=1"
            alt="Zebra Krillion reveal showing rarity tier and points"
            caption="Reveal after a hit — Zebra Krillion tier, points, and bonus breakdown."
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
                  r.name === 'Zebra Legend'
                    ? 'border-[#D9A441]/45 bg-[#D9A441]/15'
                    : 'border-white/10 bg-[#202020]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/zebra-results.webp?v=1"
            alt="Zebra Krillion final results with rank, score, and rundown"
            caption="Final wildlife report — rank, score, prompt rundown, and Play Again."
          />
        </section>

        <section className="mt-12" aria-labelledby="why-heading">
          <h3 id="why-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Why play Zebra Krillion?
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Discover different zebra species.</li>
            <li>Learn about African wildlife.</li>
            <li>Explore animal behavior and habitats.</li>
            <li>Test your wildlife knowledge.</li>
            <li>Find unusual animal answers.</li>
            <li>Compete for the highest rarity score.</li>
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
            Species Challenge, Stripe Mystery, Daily Zebra Challenge, and live frequency rarity are
            planned expansions — v1 ships the core seven-round dive.
          </p>
          <ArticleShot
            src="/screenshots/zebra-miss.webp?v=1"
            alt="Zebra Krillion miss screen with zero points"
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
                className="rounded-2xl border border-white/10 bg-[#202020]/90 px-5 py-4 open:border-[#D9A441]/40"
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
            Related animal games
          </h3>
          <ul className={`${bodyFont.className} mt-4 space-y-2 text-base text-slate-300`}>
            {MORE.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="font-semibold text-[#D9A441] hover:underline">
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
