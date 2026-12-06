import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { WONDERHOP_CONFIG } from '@/lib/dive/wonderhop';

const TIERS = [
  { name: 'Common Discovery', pts: '10', note: 'The first obvious answer' },
  { name: 'Unusual Discovery', pts: '20', note: 'A slight swerve many still share' },
  { name: 'Rare Discovery', pts: '40', note: 'Solid and specific' },
  { name: 'Very Rare Discovery', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Magical Discovery', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'WonderHop Legend', pts: '100', note: 'Almost nobody else · +20 rare bonus' },
] as const;

const RANKS = [
  { name: 'Curious Hopper', note: 'Beginner explorer' },
  { name: 'Forest Wanderer', note: 'Growing explorer' },
  { name: 'Sky Island Seeker', note: 'Unusual answer finder' },
  { name: 'Magic Pathfinder', note: 'Rare discovery expert' },
  { name: 'WonderHop Legend', note: 'Top-level rarity explorer' },
] as const;

const CATEGORIES = [
  {
    title: 'Enchanted Forest',
    body: 'Magical plants, mysterious creatures, hidden objects, and forest discoveries.',
  },
  {
    title: 'Floating Worlds',
    body: 'Imaginary destinations, unusual landscapes, sky islands, and magical places.',
  },
  {
    title: 'Magical Creatures',
    body: 'Mythical animals, legendary beings, fantasy creatures, and unusual abilities.',
  },
  {
    title: 'Hidden Treasures',
    body: 'Rare objects, precious stones, mysterious artefacts, and secret discoveries.',
  },
  {
    title: 'Portal Mysteries',
    body: 'Strange dimensions, magical powers, mysterious events, and impossible worlds.',
  },
] as const;

const FAQS = [
  {
    q: 'What is WonderHop?',
    a: 'WonderHop is an original fantasy-themed rare-answer challenge with seven rounds on KrillionPro. Ordinary answers earn fewer points; valid and less common answers can earn more.',
  },
  {
    q: 'How many rounds does WonderHop have?',
    a: `Seven rounds, ${WONDERHOP_CONFIG.promptSeconds} seconds each.`,
  },
  {
    q: 'How much time do I get for each question?',
    a: `${WONDERHOP_CONFIG.promptSeconds} seconds per round.`,
  },
  {
    q: 'How do I earn more points?',
    a: 'Submit valid answers that are less commonly given. Correctness and rarity are separate — wrong answers never score, even if they sound obscure.',
  },
  {
    q: 'Is WonderHop a platform game?',
    a: 'The fantasy world provides the visual theme, but the core gameplay is a rare-answer challenge rather than a traditional jumping platformer.',
  },
  {
    q: 'Can I play WonderHop on mobile?',
    a: 'Yes — responsive on mobile, tablet, and desktop browsers. No separate app is required.',
  },
  {
    q: 'Is WonderHop free to play?',
    a: 'Yes. Play WonderHop free in your browser on KrillionPro.',
  },
] as const;

export const WONDERHOP_FAQ_ITEMS = FAQS;

export default function WonderHopSeoArticle() {
  return (
    <article
      aria-labelledby="wh-seo-heading"
      className="border-t border-violet-500/25 bg-[#0b1020] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-amber-300 sm:text-[9px]`}
        >
          WonderHop · Hop into the unknown
        </p>
        <h2
          id="wh-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          WonderHop
        </h2>
        <p className={`${bodyFont.className} mt-3 text-lg font-medium text-violet-100`}>
          Hop into the unknown. Find the rare path!
        </p>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Welcome to WonderHop, a magical world where ordinary answers won&apos;t always lead to
          extraordinary scores. Take on seven exciting rounds, discover unusual answers, and see how
          rare your thinking can be.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="#wh-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-amber-300/70 bg-gradient-to-r from-amber-400 via-violet-500 to-indigo-800 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Now
          </a>
          <a
            href="#wh-how"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-100 hover:border-violet-300/50`}
          >
            How to Play
          </a>
        </div>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is WonderHop?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              WonderHop is an original fantasy-themed{' '}
              <strong className="text-white">rare-answer game</strong>. Players explore a magical
              world through seven question rounds. Each challenge encourages them to think beyond the
              obvious and find unusual answers.
            </p>
            <p>
              Common answers earn fewer points, while valid and less frequently submitted answers can
              earn more.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="wh-how">
          <h3 id="wh-how" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play WonderHop
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Open WonderHop and start the challenge.</li>
            <li>Read the question carefully.</li>
            <li>Think of an unusual answer that fits.</li>
            <li>Enter your answer before time runs out ({WONDERHOP_CONFIG.promptSeconds}s).</li>
            <li>Submit and see your rarity result.</li>
            <li>Collect points across seven rounds.</li>
            <li>Discover your final WonderHop rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/wonderhop-prompt.webp?v=1-w"
            alt="WonderHop prompt with rarity meter, timer, answer field, and Submit"
            caption="Playable interface — round islands, question card, timer, score, rarity meter."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            WonderHop rarity scoring system
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Correctness and rarity are separate. Only curated valid answers score — obscure-sounding
            wrong answers earn nothing. Accepted answers land in these bands:
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-white/10 bg-[#141a2e]/80 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-amber-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/wonderhop-reveal.webp?v=1-w"
            alt="WonderHop reveal showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and bonus breakdown."
          />
        </section>

        <section className="mt-12" aria-labelledby="categories-heading">
          <h3 id="categories-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            WonderHop challenge categories
          </h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <li
                key={c.title}
                className="rounded-2xl border border-violet-500/25 bg-[#141a2e]/80 p-5"
              >
                <h4 className={`${displayFont.className} text-base font-bold text-violet-200`}>
                  {c.title}
                </h4>
                <p className={`${bodyFont.className} mt-2 text-sm leading-relaxed text-slate-300`}>
                  {c.body}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="features-heading">
          <h3 id="features-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Special gameplay features
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Seven-round challenge</li>
            <li>45-second timer per round</li>
            <li>Different fantasy-themed questions</li>
            <li>Instant answer validation</li>
            <li>Rarity-based point system</li>
            <li>Animated rarity meter</li>
            <li>Island journey progress dots</li>
            <li>Final score and rank screen</li>
            <li>Responsive mobile and desktop interface</li>
          </ul>
          <ArticleShot
            src="/screenshots/wonderhop-miss.webp?v=1-w"
            alt="WonderHop miss screen with zero points"
            caption="Miss, pass, or timeout — +0, streak reset, then hop to the next island."
          />
        </section>

        <section className="mt-12" aria-labelledby="tips-heading">
          <h3 id="tips-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tips to find rare answers
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Avoid choosing the first obvious answer.</li>
            <li>Think about unusual creatures and objects.</li>
            <li>Explore different fantasy categories.</li>
            <li>Consider less familiar but valid answers.</li>
            <li>Read each question carefully.</li>
            <li>Keep an eye on the timer.</li>
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Final results and WonderHop ranks
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            After the final round, see your total score, answer rundown, and final player rank.
          </p>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'WonderHop Legend'
                    ? 'border-amber-400/40 bg-amber-500/10'
                    : 'border-white/10 bg-[#141a2e]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/wonderhop-results.webp?v=1-w"
            alt="WonderHop final results with rank, score, and rundown"
            caption="Final results — WonderHop rank, score, prompt rundown, and Play Again."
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
                className="rounded-2xl border border-white/10 bg-[#141a2e]/80 px-5 py-4 open:border-violet-400/30"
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
            <li>
              <Link href="/one-in-a-krillion" className="font-semibold text-violet-300 hover:underline">
                One in a Krillion
              </Link>
            </li>
            <li>
              <Link href="/krillion-animal" className="font-semibold text-violet-300 hover:underline">
                Animal Krillion
              </Link>
            </li>
            <li>
              <Link href="/wordplay-krillion" className="font-semibold text-violet-300 hover:underline">
                Wordplay Krillion
              </Link>
            </li>
            <li>
              <Link href="/science-krillion" className="font-semibold text-violet-300 hover:underline">
                Science Krillion
              </Link>
            </li>
            <li>
              <Link href="/farflung" className="font-semibold text-violet-300 hover:underline">
                Farflung
              </Link>
            </li>
            <li>
              <Link href="/great-ape-krillion" className="font-semibold text-violet-300 hover:underline">
                Great Ape Krillion
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
