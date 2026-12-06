import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { PLAIN_CONFIG } from '@/lib/dive/plain';

const TIERS = [
  { name: 'Plankton', pts: '10', note: 'Everyone’s first answer' },
  { name: 'Too Clever', pts: '20', note: 'Clever dodge many still typed' },
  { name: 'Schooler', pts: '40', note: 'Solid and less shared' },
  { name: 'Rare', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Deep Cut', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'One in a Krillion', pts: '100', note: 'Almost nobody else · +20 rare bonus' },
] as const;

const RANKS = [
  { name: 'Rookie', note: 'Beginner' },
  { name: 'Shallow Explorer', note: 'Learning the format' },
  { name: 'Steady Player', note: 'Good classic play' },
  { name: 'Deep Diver', note: 'Excellent answers' },
  { name: 'One in a Krillion', note: 'Top rarity performer' },
] as const;

const FAQS = [
  {
    q: 'What is Plain Game?',
    a: 'Plain Game on KrillionPro is the simple classic rare-answer dive — open general prompts (colors, fruit, animals, countries, and more) with curated banks. Uncommon correct answers score more. No heavy theme dressing.',
  },
  {
    q: 'Is Plain Game the same as Unlimited Krillion?',
    a: 'Related idea, different pack. Unlimited rotates classic charted dives. Plain Game is a dedicated simple classic challenge with its own seven-round set and thirty-second clock.',
  },
  {
    q: 'Is plane game the same page?',
    a: 'Yes. Searches for “plane game” soft-land on Plain Game — same mode, common misspelling.',
  },
  {
    q: 'How do you play Plain Game?',
    a: `Start the dive, read each prompt, type a correct answer within ${PLAIN_CONFIG.promptSeconds} seconds, and Submit. Complete seven rounds for your final rank.`,
  },
  {
    q: 'How does Plain Game scoring work?',
    a: 'Accepted answers land in classic tiers from Plankton (10) to One in a Krillion (100). Rare and above can earn rare-answer bonuses. Consecutive hits add streak bonuses.',
  },
  {
    q: 'Is Plain Game free?',
    a: 'Yes. Play free in the browser on KrillionPro — no download required.',
  },
] as const;

export const PLAIN_FAQ_ITEMS = FAQS;

export default function PlainSeoArticle() {
  return (
    <article
      aria-labelledby="pln-seo-heading"
      className="border-t border-slate-500/30 bg-[#060a12] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-cyan-300 sm:text-[9px]`}
        >
          Plain Game · Think rarer. Keep it simple.
        </p>
        <h2
          id="pln-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          Plain Game — simple classic rare-answer guide
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          No stadium skin. No fantasy world. Just open prompts, a short clock, and rarity scoring —
          the core Krillion idea in its plainest form.
        </p>
        <p className="mt-5">
          <a
            href="#pln-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-cyan-300/70 bg-gradient-to-r from-slate-200 to-cyan-800 px-6 py-2.5 text-sm font-bold text-slate-950`}
          >
            Play Now
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is Plain Game?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              A <strong className="text-white">simple classic rare-answer challenge</strong>. Multiple
              answers may be correct; uncommon accepted ones score more.
            </p>
            <p>
              Seven rounds, {PLAIN_CONFIG.promptSeconds} seconds each. General topics — colors, fruit,
              animals, countries, sports, instruments, kitchen finds.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Plain Game
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start your plain dive.</li>
            <li>Read the open prompt.</li>
            <li>Type a valid answer before the timer ends.</li>
            <li>Submit and see its rarity tier.</li>
            <li>Finish all seven rounds for your rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/plain-prompt.webp?v=1-w"
            alt="Plain Game prompt with rarity meter, timer, answer field, and Submit"
            caption="Playable interface — question card, countdown, answer field, Submit / Pass."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Classic rarity scoring
          </h3>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-white/10 bg-[#0b1220]/80 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-cyan-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/plain-reveal.webp?v=1-w"
            alt="Plain Game reveal showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and bonus breakdown."
          />
        </section>

        <section className="mt-12" aria-labelledby="features-heading">
          <h3 id="features-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Features
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Seven-round classic dive</li>
            <li>{PLAIN_CONFIG.promptSeconds}-second timer per prompt</li>
            <li>Classic Plankton → One in a Krillion tiers</li>
            <li>Streak and rare-answer bonuses</li>
            <li>Minimal UI — plain on purpose</li>
          </ul>
          <ArticleShot
            src="/screenshots/plain-miss.webp?v=1-w"
            alt="Plain Game miss screen with zero points"
            caption="Miss, pass, or timeout — +0, streak reset, then continue."
          />
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Final ranks
          </h3>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'One in a Krillion'
                    ? 'border-cyan-400/40 bg-cyan-500/10'
                    : 'border-white/10 bg-[#0b1220]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/plain-results.webp?v=1-w"
            alt="Plain Game final results with rank, score, and rundown"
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
                className="rounded-2xl border border-white/10 bg-[#0b1220]/80 px-5 py-4 open:border-cyan-400/30"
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
            More games
          </h3>
          <ul className={`${bodyFont.className} mt-4 space-y-2 text-base text-slate-300`}>
            <li>
              <Link href="/daily-challenge" className="font-semibold text-cyan-300 hover:underline">
                Daily Dive
              </Link>
            </li>
            <li>
              <Link href="/unlimited-krillion" className="font-semibold text-cyan-300 hover:underline">
                Unlimited Krillion
              </Link>
            </li>
            <li>
              <Link href="/how-to-play-krillion" className="font-semibold text-cyan-300 hover:underline">
                How to play Krillion
              </Link>
            </li>
            <li>
              <Link href="/games" className="font-semibold text-cyan-300 hover:underline">
                All games
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
