import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { VARIANT_DAILY_CONFIG } from '@/lib/dive/variant-daily';

const TIERS = [
  { name: 'Common Answer', pts: '10', note: 'Valid but widely expected' },
  { name: 'Unusual Answer', pts: '20', note: 'Solid sideways thinking' },
  { name: 'Rare Answer', pts: '40', note: 'Specific and less shared' },
  { name: 'Very Rare Answer', pts: '60', note: 'Uncommon valid pick' },
  { name: 'Ultra Rare Answer', pts: '80', note: 'Niche but correct' },
  { name: 'Variant Legend', pts: '100', note: 'Top-tier rarity for the day' },
] as const;

const RANKS = [
  { name: 'Daily Beginner', note: 'Starting player' },
  { name: 'Curious Thinker', note: 'Exploring unusual answers' },
  { name: 'Rare Finder', note: 'Finding uncommon answers' },
  { name: 'Variant Master', note: 'High-scoring player' },
  { name: 'Variant Legend', note: 'Top-level player' },
] as const;

const CATEGORIES = [
  {
    title: 'Everyday Objects',
    body: 'Unusual things, household items, and unexpected objects.',
  },
  {
    title: 'Places & Travel',
    body: 'Countries, cities, destinations, landmarks, and unusual places.',
  },
  {
    title: 'Animals & Nature',
    body: 'Animals, plants, habitats, and nature discoveries.',
  },
  {
    title: 'Food & Culture',
    body: 'Foods, ingredients, traditions, and cultural discoveries.',
  },
  {
    title: 'Science & Discovery',
    body: 'Scientific concepts, planets, inventions, and unusual facts.',
  },
  {
    title: 'Random & Creative',
    body: 'Imagination, unexpected situations, and open-ended questions.',
  },
] as const;

const FAQS = [
  {
    q: 'What is Variant Daily Game?',
    a: 'Variant Daily Game is an original daily rarity challenge on KrillionPro. Each UTC day brings one fresh question. You get one official attempt to submit a valid unusual answer and earn curated rarity points.',
  },
  {
    q: 'Is Variant Daily Game free?',
    a: 'Yes. Play free in your browser on KrillionPro — no download or account required for the core daily challenge.',
  },
  {
    q: 'How often does the question change?',
    a: 'Once per day at UTC midnight. A countdown on the page shows when the next challenge unlocks.',
  },
  {
    q: 'Can I play more than once per day?',
    a: 'You get one official attempt per UTC day on this device. After you submit (or pass / time out), your result is saved and the streak updates. Come back tomorrow for a new question.',
  },
  {
    q: 'How are rarity points calculated?',
    a: 'First the answer must match today’s curated valid bank (including aliases). Then rarity tiers award 10–100 points. Rare nonsense never scores — relevance comes before rarity. KrillionPro uses curated rarity bands for fairness rather than live global frequency.',
  },
  {
    q: 'Can I see previous daily questions?',
    a: 'Archive metadata (dates and categories) rotates with the challenge bank. Official scoring remains tied to today’s one-attempt rule. For multi-round daily practice, try Daily Dive.',
  },
  {
    q: 'Does the game have a leaderboard?',
    a: 'Yes — a device leaderboard stores local high scores for the day, and a personal streak tracks consecutive participation. Broader boards expand via the site leaderboards hub.',
  },
  {
    q: 'Can I maintain a daily streak?',
    a: 'Yes. Completing today’s official attempt continues your streak if you played yesterday (UTC). Missing a day resets the current streak; your best streak is kept.',
  },
] as const;

export const VARIANT_DAILY_FAQ_ITEMS = FAQS;

export default function VariantDailySeoArticle() {
  return (
    <article
      aria-labelledby="vdg-seo-heading"
      className="border-t border-teal-400/25 bg-[#061018] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-teal-300 sm:text-[9px]`}
        >
          Variant Daily Game · Daily rarity challenge
        </p>
        <h2
          id="vdg-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          One New Challenge. Countless Possible Answers.
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Unlike themed packs such as Baseball Krillion or Marvel Krillion, Variant Daily Game rotates
          categories every day. One question. One attempt. Chase the rarest valid answer before the
          UTC reset.
        </p>
        <p className="mt-5">
          <a
            href="#vdg-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-teal-300/70 bg-gradient-to-r from-teal-500 to-cyan-700 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Today&apos;s Challenge
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is Variant Daily Game?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              Variant Daily Game is a standalone daily destination on KrillionPro — not a seven-round
              reskin. Each UTC day publishes one prompt across rotating categories: objects, places,
              animals, food, science, and creative prompts.
            </p>
            <p>
              You submit one answer under a {VARIANT_DAILY_CONFIG.promptSeconds}-second timer. Valid
              answers earn curated rarity points. Share your result card, keep a streak, and return
              when the next challenge unlocks.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Variant Daily Game
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Visit the daily game page.</li>
            <li>Read today&apos;s question.</li>
            <li>Think of an unusual but valid answer.</li>
            <li>Submit your answer within {VARIANT_DAILY_CONFIG.promptSeconds} seconds.</li>
            <li>Discover your rarity score.</li>
            <li>Compare your result on the device leaderboard.</li>
            <li>Return tomorrow for a new challenge.</li>
          </ol>
          <ArticleShot
            src="/screenshots/vdg-prompt.webp?v=1"
            alt="Variant Daily Game prompt with timer, answer field, Pass and Submit"
            caption="Playable interface — daily question, countdown, answer field, Pass / Submit."
          />
        </section>

        <section className="mt-12" aria-labelledby="categories-heading">
          <h3 id="categories-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Daily game categories
          </h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <li
                key={c.title}
                className="rounded-2xl border border-teal-400/20 bg-[#071820]/90 p-4"
              >
                <h4 className={`${displayFont.className} text-base font-bold text-teal-200`}>
                  {c.title}
                </h4>
                <p className={`${bodyFont.className} mt-2 text-sm leading-relaxed text-slate-400`}>
                  {c.body}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Rarity scoring system
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Points follow original Variant Daily tiers. An answer must be relevant and accepted
            before rarity applies. Spelling aliases count when they match the bank.
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-white/10 bg-[#071820]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-teal-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/vdg-reveal.webp?v=1"
            alt="Variant Daily Game reveal showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and rank preview."
          />
        </section>

        <section className="mt-12" aria-labelledby="rarity-how-heading">
          <h3 id="rarity-how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How daily rarity works
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              The game checks answer relevance first against today&apos;s curated bank. Only then do
              rarity tiers apply. A rare answer is not a random answer — it still has to make sense
              for the question.
            </p>
            <p>
              Scores shown after your attempt are your personal result for the day. Because this is a
              one-attempt daily, you cannot keep retrying to game the board. Streaks reward showing
              up tomorrow, not farming the same prompt.
            </p>
          </div>
          <ArticleShot
            src="/screenshots/vdg-miss.webp?v=1"
            alt="Variant Daily Game miss screen with zero points"
            caption="Miss, pass, or timeout — +0 for the day, then results and tomorrow’s countdown."
          />
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Daily player ranks
          </h3>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'Variant Legend'
                    ? 'border-amber-400/40 bg-amber-500/10'
                    : 'border-white/10 bg-[#071820]/90'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/vdg-results.webp?v=1"
            alt="Variant Daily Game results with rank, score, and streak"
            caption="Results — rank, score, streak, share card, device leaderboard."
          />
        </section>

        <section className="mt-12" aria-labelledby="features-heading">
          <h3 id="features-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Special features
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>New daily question at a fixed UTC reset</li>
            <li>One official attempt per day</li>
            <li>{VARIANT_DAILY_CONFIG.promptSeconds}-second countdown</li>
            <li>Daily streak counter</li>
            <li>Device leaderboard + personal stats</li>
            <li>Shareable result text</li>
            <li>Category rotation across six themes</li>
            <li>Mobile-friendly gameplay</li>
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="lifecycle-heading">
          <h3 id="lifecycle-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Daily challenge lifecycle
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>New question published at the daily reset.</li>
            <li>Player submits one answer against that day&apos;s challenge.</li>
            <li>Relevance is validated, then rarity points are awarded.</li>
            <li>Results show points, rank, streak, and leaderboard position.</li>
            <li>The next challenge unlocks at the following UTC midnight.</li>
          </ol>
        </section>

        <section className="mt-12" aria-labelledby="faq-heading">
          <h3 id="faq-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Frequently asked questions
          </h3>
          <div className="mt-6 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#071820]/90 px-5 py-4 open:border-teal-400/30"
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
            <li>
              <Link href="/one-in-a-krillion" className="font-semibold text-teal-300 hover:underline">
                One in a Krillion
              </Link>
            </li>
            <li>
              <Link href="/unkrillion" className="font-semibold text-teal-300 hover:underline">
                Unkrillion
              </Link>
            </li>
            <li>
              <Link href="/wordplay-krillion" className="font-semibold text-teal-300 hover:underline">
                Wordplay Krillion
              </Link>
            </li>
            <li>
              <Link href="/krillion-animal" className="font-semibold text-teal-300 hover:underline">
                Animal Krillion
              </Link>
            </li>
            <li>
              <Link href="/science-krillion" className="font-semibold text-teal-300 hover:underline">
                Science Krillion
              </Link>
            </li>
            <li>
              <Link href="/wonderhop" className="font-semibold text-teal-300 hover:underline">
                WonderHop
              </Link>
            </li>
            <li>
              <Link href="/daily-challenge" className="font-semibold text-teal-300 hover:underline">
                Daily Dive
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
