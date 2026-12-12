import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { BASEBALL_CONFIG } from '@/lib/dive/baseball';

const TIERS = [
  { name: 'Common Play', pts: '10', note: 'Dugout-default — everyone types it first' },
  { name: 'Unusual Play', pts: '20', note: 'Solid baseball recall' },
  { name: 'Rare Discovery', pts: '40', note: 'You had to think past the highlight reel' },
  { name: 'Very Rare Find', pts: '60', note: 'Quieter knowledge · +10 rare bonus' },
  { name: 'Elite Answer', pts: '80', note: 'Niche diamond lore · +15' },
  { name: 'Baseball Legend', pts: '100', note: 'Almost nobody’s first keystrokes · +20' },
] as const;

const RANKS = [
  { name: 'Baseball Rookie', note: 'Beginner' },
  { name: 'Ballpark Explorer', note: 'Getting familiar' },
  { name: 'Diamond Hunter', note: 'Finding unusual answers' },
  { name: 'All-Star Thinker', note: 'High-scoring player' },
  { name: 'Baseball Legend', note: 'Top-level rarity' },
] as const;

const CATEGORIES = [
  {
    title: 'Players & legends',
    body: 'Current stars, retired greats, and quieter legends — the first Hall of Fame name is rarely the deep hit.',
  },
  {
    title: 'Teams & stadiums',
    body: 'MLB clubs and ballparks sit in the shared bank. Famous parks score; less-shouted homes often score more.',
  },
  {
    title: 'Positions & roles',
    body: 'Pitcher and catcher are safe. Utility, DH, and quieter gloves dig deeper.',
  },
  {
    title: 'Rules, records & gear',
    body: 'Balks, infield flies, World Series lore, and equipment jargon climb the meter when the prompt allows.',
  },
] as const;

const FAQS = [
  {
    q: 'What is MLB Krillion?',
    a: 'MLB Krillion is the MLB-facing landing for KrillionPro’s baseball rare-answer challenge. Same seven-round diamond dive as Baseball Krillion — curated valid answers, uncommon hits score more. Fan-made recreational trivia — not affiliated with, endorsed by, or connected to Major League Baseball, MLB Advanced Media, or any club.',
  },
  {
    q: 'Is MLB Krillion an official MLB product?',
    a: 'No. It is an independent fan-made game on KrillionPro. We do not use official MLB logos, club marks, or league trademarks as branding.',
  },
  {
    q: 'How is MLB Krillion different from Baseball Krillion?',
    a: 'Same playable baseball pack and scoring. MLB Krillion is the search-facing name and league guide; Baseball Krillion is the original brand name for the same challenge.',
  },
  {
    q: 'Is MLB Krillion free to play?',
    a: 'Yes. Play free in your browser on KrillionPro — no download required.',
  },
  {
    q: 'How do you play?',
    a: `Start the challenge, read each baseball prompt, type a correct answer within ${BASEBALL_CONFIG.promptSeconds} seconds, and Submit. Complete seven rounds for your final rank.`,
  },
  {
    q: 'How does rarity scoring work?',
    a: 'Accepted answers land from Common Play (10) to Baseball Legend (100). Very Rare Find and above also get rare-answer bonuses. Wrong answers never score.',
  },
  {
    q: 'What topics are included?',
    a: 'Teams, players, positions, rules, stadiums, equipment, and history — the shared Baseball bank, not an MLB-only spoiler sheet.',
  },
  {
    q: 'Can I play on mobile?',
    a: 'Yes in a mobile browser. Type with the on-screen keyboard. No separate app is required.',
  },
] as const;

export const MLB_FAQ_ITEMS = FAQS;

export default function MlbSeoArticle() {
  return (
    <article
      aria-labelledby="mlb-seo-heading"
      className="border-t border-emerald-500/25 bg-[#030a08] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-emerald-300 sm:text-[9px]`}
        >
          MLB Krillion · Fan-made rare-answer baseball
        </p>
        <h2
          id="mlb-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          MLB Krillion — rare-answer baseball guide
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Play an MLB-style rare-answer challenge: seven baseball prompts, type your answers, and
          chase uncommon valid plays for higher scores. Same diamond dive as{' '}
          <Link href="/baseball-krillion" className="font-semibold text-emerald-300 hover:underline">
            Baseball Krillion
          </Link>
          .
        </p>
        <p className={`${bodyFont.className} mt-3 text-sm leading-relaxed text-slate-400`}>
          Independent fan-made trivia on KrillionPro — not affiliated with Major League Baseball,
          MLB Advanced Media, or any club. No official logos or team marks.
        </p>
        <p className="mt-5">
          <a
            href="#mlb-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-emerald-300/70 bg-gradient-to-r from-emerald-400 via-lime-500 to-amber-600 px-6 py-2.5 text-sm font-bold text-slate-950`}
          >
            Play Now
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is MLB Krillion?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              A baseball knowledge and <strong className="text-white">rare-answer challenge</strong>{' '}
              aimed at players searching for MLB trivia with a rarity twist. Multiple answers can be
              correct; less common valid answers score more. The playable bank is the shared Baseball
              pack — MLB clubs and legends appear alongside wider diamond topics.
            </p>
            <p>
              Prefer the original brand name? Open{' '}
              <Link
                href="/baseball-krillion"
                className="font-semibold text-emerald-300 hover:underline"
              >
                Baseball Krillion
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start the challenge above.</li>
            <li>Read each baseball prompt.</li>
            <li>Type a valid answer within {BASEBALL_CONFIG.promptSeconds} seconds.</li>
            <li>Submit — rarer accepted answers earn more.</li>
            <li>Finish seven rounds for your final rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/bb-prompt.webp?v=1"
            alt="MLB Krillion gameplay (shared Baseball pack) — prompt, timer, answer field, Submit"
            caption="Shared Baseball pack UI — diamond question, countdown, answer field, Submit / Pass (MLB-facing landing)."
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
                className="rounded-xl border border-white/10 bg-[#06140f]/80 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-emerald-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/bb-reveal.webp?v=1"
            alt="MLB Krillion reveal (shared Baseball pack) showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and bonus breakdown (same Baseball dive)."
          />
        </section>

        <section className="mt-12" aria-labelledby="categories-heading">
          <h3
            id="categories-heading"
            className={`${displayFont.className} text-2xl font-bold text-white`}
          >
            What you might face
          </h3>
          <ul className="mt-6 space-y-3">
            {CATEGORIES.map((c) => (
              <li
                key={c.title}
                className="rounded-xl border border-white/10 bg-[#06140f]/80 px-4 py-3"
              >
                <span className="font-semibold text-white">{c.title}</span>
                <p className={`${bodyFont.className} mt-1 text-sm text-slate-400`}>{c.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="features-heading">
          <h3 id="features-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Features
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Seven-round baseball challenge</li>
            <li>Teams, players, positions, rules, stadiums, equipment, history</li>
            <li>Rare-answer scoring and streak bonuses</li>
            <li>Shared diamond chrome with Baseball Krillion</li>
          </ul>
          <ArticleShot
            src="/screenshots/bb-miss.webp?v=1"
            alt="MLB Krillion miss screen (shared Baseball pack) with zero points"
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
                  r.name === 'Baseball Legend'
                    ? 'border-emerald-400/40 bg-emerald-500/10'
                    : 'border-white/10 bg-[#06140f]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/bb-results.webp?v=1"
            alt="MLB Krillion final results (shared Baseball pack) with rank, score, and rundown"
            caption="Final results — rank, score, prompt rundown, and Play Again (shared Baseball pack)."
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
                className="rounded-2xl border border-white/10 bg-[#06140f]/80 px-5 py-4 open:border-emerald-400/30"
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

        <section className="mt-12" aria-labelledby="disclaimer-heading">
          <h3
            id="disclaimer-heading"
            className={`${displayFont.className} text-2xl font-bold text-white`}
          >
            Fan-made disclaimer
          </h3>
          <p className={`${bodyFont.className} mt-4 text-sm leading-relaxed text-slate-400`}>
            MLB Krillion is an unofficial fan-made trivia mode. It is not affiliated with, endorsed
            by, or connected to Major League Baseball, MLB Advanced Media, any MLB club, or any
            broadcast partner. League and club names are used for descriptive, recreational purposes
            only.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="more-heading">
          <h3 id="more-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            More games to explore
          </h3>
          <ul className={`${bodyFont.className} mt-4 space-y-2 text-base text-slate-300`}>
            <li>
              <Link
                href="/baseball-krillion"
                className="font-semibold text-emerald-300 hover:underline"
              >
                Baseball Krillion
              </Link>
              {' — '}original brand for this same diamond dive
            </li>
            <li>
              <Link href="/sports-krillion" className="font-semibold text-emerald-300 hover:underline">
                Sports Krillion
              </Link>
            </li>
            <li>
              <Link href="/nfl-krillion" className="font-semibold text-emerald-300 hover:underline">
                NFL Krillion
              </Link>
            </li>
            <li>
              <Link href="/gridiron-krillion" className="font-semibold text-emerald-300 hover:underline">
                Gridiron Krillion
              </Link>
            </li>
            <li>
              <Link href="/ufc-krillion" className="font-semibold text-emerald-300 hover:underline">
                UFC Krillion
              </Link>
            </li>
            <li>
              <Link href="/krillion-categories" className="font-semibold text-emerald-300 hover:underline">
                Krillion Categories
              </Link>
            </li>
            <li>
              <Link href="/games" className="font-semibold text-emerald-300 hover:underline">
                All games
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
