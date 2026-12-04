import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { HG_CONFIG } from '@/lib/dive/hunger-games';

const TIERS = [
  { name: 'Common Tribute', pts: '10', note: 'The first answer most players type' },
  { name: 'Unusual Pick', pts: '20', note: 'Clever dodge many still shared' },
  { name: 'Rare Signal', pts: '40', note: 'Solid · less common' },
  { name: 'Victor Find', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Deep Arena Cut', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Mockingjay Rare', pts: '100', note: 'Top rarity · +20 rare bonus' },
] as const;

const CATEGORIES = [
  {
    title: 'Districts & places',
    body: 'Capitol, districts, and quieter setting details beyond the famous ones.',
  },
  {
    title: 'Roles & titles',
    body: 'Tributes, mentors, careers, gamemakers, and related world roles.',
  },
  {
    title: 'Arena features',
    body: 'Cornucopia, hazards, muttations, gifts, and arena systems.',
  },
  {
    title: 'Weapons & tools',
    body: 'Bows, blades, traps, and less-cited gear when the bank allows.',
  },
  {
    title: 'Symbols & culture',
    body: 'Mockingjay, reaping, Panem language, and Games traditions.',
  },
  {
    title: 'History & media',
    body: 'Books, films, named Games, and related cultural knowledge.',
  },
] as const;

const TIPS = [
  'Skip the most famous catchphrase when a quieter valid pick exists.',
  'Prefer specific places and roles over vague “arena” answers.',
  'Stay valid across books and films — correctness beats clever guesses.',
  'Use the full 45 seconds; rare beats first.',
  'Wrong answers score zero — rarity without validity never lands.',
  'Practice the same rarity muscle on Movies Krillion and Daily Dive.',
] as const;

const RANKS = [
  { name: 'Reaping Day', note: 'Beginner' },
  { name: 'Training Center', note: 'Learning the lore' },
  { name: 'Tribute Survivor', note: 'Strong world knowledge' },
  { name: 'Arena Champion', note: 'Excellent rarity performance' },
  { name: 'Mockingjay Victor', note: 'Top-level rarity explorer' },
] as const;

const FEATURES = [
  'Seven-round arena rarity challenge',
  `${HG_CONFIG.promptSeconds}-second countdown`,
  'Categories across districts, roles, arenas, symbols, media',
  'Curated validation with aliases',
  'Original rarity tiers (not official franchise labels as scoring)',
  'Rarity meter + streak / rare bonuses',
  `Database last verified: ${HG_CONFIG.lastVerified}`,
  'Fan-made — original abstract art, no official logos',
] as const;

const FAQS = [
  {
    q: 'What is Hunger Games Krillion?',
    a: 'An original fan-inspired rare-answer challenge on KrillionPro about Hunger Games districts, roles, arenas, and culture. Not affiliated with the books or films.',
  },
  {
    q: 'How many rounds are included?',
    a: `Seven rounds per dive, with ${HG_CONFIG.promptSeconds} seconds on each prompt.`,
  },
  {
    q: 'Do I need to know every book?',
    a: 'No. Prompts cover places, roles, arena features, symbols, and media culture — with curated aliases.',
  },
  {
    q: 'How are rarity points calculated?',
    a: 'Valid answers land in curated tiers from Common Tribute to Mockingjay Rare. These are KrillionPro scoring labels. Wrong answers score zero.',
  },
  {
    q: 'Is this an official Hunger Games product?',
    a: 'No. Hunger Games Krillion is independent fan-made trivia. It does not use official logos, stills, or imply endorsement. Hunger Games® and related marks belong to their owners.',
  },
  {
    q: 'Can I play on mobile?',
    a: 'Yes. Mobile, tablet, and desktop browsers are supported.',
  },
  {
    q: 'Is Hunger Games Krillion free?',
    a: 'Yes. Play free in the browser on KrillionPro — no account required for the core challenge.',
  },
] as const;

export const HUNGER_GAMES_FAQ_ITEMS = FAQS;

const MORE = [
  { href: '/fortnite-krillion', label: 'Fortnite Krillion' },
  { href: '/movies-krillion', label: 'Movies Krillion' },
  { href: '/stranger-things-krillion', label: 'Stranger Things Krillion' },
  { href: '/history-krillion', label: 'History Krillion' },
  { href: '/brawl-stars-krillion', label: 'Brawl Stars Krillion' },
  { href: '/unkrillion', label: 'Unkrillion' },
  { href: '/daily-challenge', label: 'Daily Dive' },
  { href: '/unlimited-krillion', label: 'Unlimited Krillion' },
] as const;

export default function HungerGamesSeoArticle() {
  return (
    <article
      aria-labelledby="hg-seo-heading"
      className="border-t border-rose-400/25 bg-[#0f0708] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-rose-300 sm:text-[9px]`}
        >
          Hunger Games Krillion · Enter the arena. Find the rarest valid answer.
        </p>
        <h2
          id="hg-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          What is Hunger Games Krillion?
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          How well do you know the arena world? Challenge yourself with seven rounds about
          districts, roles, arenas, and symbols. Find unusual{' '}
          <strong className="text-white">valid</strong> answers and earn rarity points.
        </p>
        <p className={`${bodyFont.className} mt-3 text-base leading-relaxed text-slate-300`}>
          Tagline:{' '}
          <em className="text-rose-200">Enter the arena. Think beyond the famous line.</em>
        </p>
        <p
          className={`${bodyFont.className} mt-4 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-50`}
        >
          Independent fan-inspired project on KrillionPro. Not affiliated with, endorsed by, or
          sponsored by the Hunger Games books, films, or any related rights holder. No official
          logos or stills. Hunger Games® and related marks belong to their owners.
        </p>
        <p className="mt-5 flex flex-wrap gap-3">
          <a
            href="#hg-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-rose-300/70 bg-gradient-to-r from-rose-300 via-amber-500 to-stone-800 px-6 py-2.5 text-sm font-bold text-slate-950`}
          >
            Play Now
          </a>
          <a
            href="#hg-how"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-rose-300/50`}
          >
            How to Play
          </a>
        </p>

        <section className="mt-12" aria-labelledby="concept-heading">
          <h3 id="concept-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Arena knowledge, rarity scoring
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              Instead of multiple choice, you type answers and compete on rarity. The bank covers
              districts and places, roles, arena features, weapons, symbols, and media culture —
              with spelling normalization. Pack last verified{' '}
              <strong className="text-white">{HG_CONFIG.lastVerified}</strong>.
            </p>
            <p>
              Scoring tiers are <strong className="text-white">original KrillionPro labels</strong>{' '}
              (Common Tribute through Mockingjay Rare). They are not official franchise rarity
              classes.
            </p>
          </div>
        </section>

        <section id="hg-how" className="mt-12 scroll-mt-24" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Hunger Games Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start the seven-round challenge.</li>
            <li>Read the question.</li>
            <li>Think of a valid Hunger Games answer.</li>
            <li>Enter it before the {HG_CONFIG.promptSeconds}-second timer runs out.</li>
            <li>Submit your answer.</li>
            <li>Receive rarity points (plus streak / rare bonuses when earned).</li>
            <li>Complete all seven rounds to reveal your final rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/hg-prompt.png?v=1"
            alt="Hunger Games Krillion prompt with rarity meter, timer, answer field, Pass and Submit"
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
                className="rounded-xl border border-rose-400/20 bg-[#1a0c0e]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-rose-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/hg-reveal.png?v=1"
            alt="Hunger Games Krillion reveal showing rarity tier and points"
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
                className="rounded-xl border border-white/10 bg-[#1a0c0e]/80 px-4 py-3"
              >
                <p className="font-semibold text-rose-200">{c.title}</p>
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
            src="/screenshots/hg-miss.png?v=1"
            alt="Hunger Games Krillion miss screen with zero points"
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
                className="rounded-xl border border-white/10 bg-[#1a0c0e]/80 px-4 py-3"
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="mt-1 block text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/hg-results.png?v=1"
            alt="Hunger Games Krillion results screen with score and rank"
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
                className="rounded-2xl border border-white/10 bg-[#1a0c0e]/80 px-5 py-4 open:border-rose-400/30"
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
                  className={`${bodyFont.className} inline-flex rounded-full border border-rose-400/30 bg-black/40 px-4 py-2 text-sm text-rose-100 hover:border-rose-300/60`}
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
