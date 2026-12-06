import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { GRIDIRON_CONFIG } from '@/lib/dive/gridiron';

const TIERS = [
  { name: 'Common Play', pts: '10', note: 'Everyone’s first answer' },
  { name: 'Unusual Play', pts: '20', note: 'Solid football recall' },
  { name: 'Rare Play', pts: '40', note: 'Specific and less shared' },
  { name: 'Very Rare', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Elite Discovery', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Gridiron Legend', pts: '100', note: 'Almost nobody else · +20 rare bonus' },
] as const;

const RANKS = [
  { name: 'Rookie Player', note: 'Beginner' },
  { name: 'Field Explorer', note: 'Learning the game' },
  { name: 'Playmaker', note: 'Good football knowledge' },
  { name: 'All-Star', note: 'Excellent answers' },
  { name: 'Gridiron Legend', note: 'Top rarity performer' },
] as const;

const FAQS = [
  {
    q: 'What is NFL Krillion?',
    a: 'NFL Krillion is the NFL-facing landing for KrillionPro’s American football rare-answer challenge. Same seven-round stadium dive as Gridiron Krillion — curated valid answers, uncommon hits score more. Fan-made recreational trivia — not affiliated with, endorsed by, or connected to the NFL or any club.',
  },
  {
    q: 'Is NFL Krillion an official NFL product?',
    a: 'No. It is an independent fan-made game on KrillionPro. We do not use official NFL logos, uniforms, or league marks.',
  },
  {
    q: 'How is NFL Krillion different from Gridiron Krillion?',
    a: 'Same playable football pack and scoring. NFL Krillion is the search-facing name and guide; Gridiron Krillion is the original brand name for the same challenge.',
  },
  {
    q: 'Is NFL Krillion free to play?',
    a: 'Yes. Play free in your browser on KrillionPro — no download required.',
  },
  {
    q: 'How do you play?',
    a: `Start the challenge, read each football prompt, type a correct answer within ${GRIDIRON_CONFIG.promptSeconds} seconds, and Submit. Complete seven rounds for your final rank.`,
  },
  {
    q: 'How does rarity scoring work?',
    a: 'Accepted answers land from Common Play (10) to Gridiron Legend (100). Very Rare and above also get rare-answer bonuses. Wrong answers never score.',
  },
  {
    q: 'What topics are included?',
    a: 'Teams, players, positions, penalties, stadiums, and Super Bowl / record-style prompts.',
  },
] as const;

export const NFL_FAQ_ITEMS = FAQS;

export default function NflSeoArticle() {
  return (
    <article
      aria-labelledby="nfl-seo-heading"
      className="border-t border-amber-500/25 bg-[#040a10] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-amber-300 sm:text-[9px]`}
        >
          NFL Krillion · Fan-made rare-answer football
        </p>
        <h2
          id="nfl-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          NFL Krillion — rare-answer football guide
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Play an NFL-style rare-answer challenge: seven football prompts, type your answers, and
          chase uncommon valid plays for higher scores. Same stadium dive as{' '}
          <Link href="/gridiron-krillion" className="font-semibold text-amber-300 hover:underline">
            Gridiron Krillion
          </Link>
          .
        </p>
        <p className={`${bodyFont.className} mt-3 text-sm leading-relaxed text-slate-400`}>
          Independent fan-made trivia on KrillionPro — not affiliated with the NFL or any team. No
          official logos or uniforms.
        </p>
        <p className="mt-5">
          <a
            href="#nfl-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-amber-300/70 bg-gradient-to-r from-lime-500 to-blue-900 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Now
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is NFL Krillion?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              A football knowledge and <strong className="text-white">rare-answer challenge</strong>{' '}
              aimed at players searching for NFL trivia with a rarity twist. Multiple answers can be
              correct; less common valid answers score more.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start the challenge above.</li>
            <li>Read each football prompt.</li>
            <li>Type a valid answer within {GRIDIRON_CONFIG.promptSeconds} seconds.</li>
            <li>Submit — rarer accepted answers earn more.</li>
            <li>Finish seven rounds for your final rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/nfl-prompt.webp?v=1-w"
            alt="NFL Krillion prompt with rarity meter, timer, answer field, and Submit"
            caption="Playable interface — football question, countdown, answer field, Submit / Pass."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Rarity scoring
          </h3>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-white/10 bg-[#071018]/80 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-amber-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/nfl-reveal.webp?v=1-w"
            alt="NFL Krillion reveal showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and bonus breakdown."
          />
        </section>

        <section className="mt-12" aria-labelledby="features-heading">
          <h3 id="features-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Features
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Seven-round football challenge</li>
            <li>Teams, players, positions, rules, stadiums, records</li>
            <li>Rare-answer scoring and streak bonuses</li>
            <li>Shared stadium chrome with Gridiron Krillion</li>
          </ul>
          <ArticleShot
            src="/screenshots/nfl-miss.webp?v=1-w"
            alt="NFL Krillion miss screen with zero points"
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
                  r.name === 'Gridiron Legend'
                    ? 'border-amber-400/40 bg-amber-500/10'
                    : 'border-white/10 bg-[#071018]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/nfl-results.webp?v=1-w"
            alt="NFL Krillion final results with rank, score, and rundown"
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
                className="rounded-2xl border border-white/10 bg-[#071018]/80 px-5 py-4 open:border-amber-400/30"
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
              <Link href="/gridiron-krillion" className="font-semibold text-amber-300 hover:underline">
                Gridiron Krillion
              </Link>
              {' — '}original brand for this same football dive
            </li>
            <li>
              <Link href="/sports-krillion" className="font-semibold text-amber-300 hover:underline">
                Sports Krillion
              </Link>
            </li>
            <li>
              <Link href="/krillion-categories" className="font-semibold text-amber-300 hover:underline">
                Krillion Categories
              </Link>
            </li>
            <li>
              <Link href="/games" className="font-semibold text-amber-300 hover:underline">
                All games
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
