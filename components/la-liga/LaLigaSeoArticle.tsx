import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { SOCCER_CONFIG } from '@/lib/dive/soccer';

const TIERS = [
  { name: 'Common Kick', pts: '10', note: 'Everyone’s first answer' },
  { name: 'Unusual Kick', pts: '20', note: 'Solid football recall' },
  { name: 'Rare Strike', pts: '40', note: 'Specific and less shared' },
  { name: 'Very Rare', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Elite Discovery', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Soccer Legend', pts: '100', note: 'Almost nobody else · +20 rare bonus' },
] as const;

const RANKS = [
  { name: 'Rookie Player', note: 'Beginner' },
  { name: 'Pitch Explorer', note: 'Learning the game' },
  { name: 'Playmaker', note: 'Good football knowledge' },
  { name: 'International Star', note: 'Excellent answers' },
  { name: 'Soccer Legend', note: 'Top rarity performer' },
] as const;

const CATEGORIES = [
  {
    title: 'Clubs and grounds',
    body: 'Spanish clubs and famous pitches sit in the same bank as wider football — the mega brand is rarely the rarest kick.',
  },
  {
    title: 'Players and legends',
    body: 'Modern stars and historic greats. Skip the first Ballon d’Or name everyone types.',
  },
  {
    title: 'Positions and tactics',
    body: 'Keepers, wing-backs, false nines, formations, and quieter pitch jobs.',
  },
  {
    title: 'Competitions and trophies',
    body: 'Domestic titles, cups, continental nights, and individual awards — Spanish flavour welcome when the prompt allows.',
  },
] as const;

const FAQS = [
  {
    q: 'What is La Liga Krillion?',
    a: 'La Liga Krillion is the La Liga–facing landing for KrillionPro’s soccer / football rare-answer challenge. Same seven-round pitch dive as Soccer Krillion — curated valid answers, uncommon hits score more. Fan-made recreational trivia — not affiliated with, endorsed by, or connected to LaLiga, Liga Nacional de Fútbol Profesional, or any club.',
  },
  {
    q: 'Is La Liga Krillion an official La Liga product?',
    a: 'No. It is an independent fan-made game on KrillionPro. We do not use official La Liga logos, club crests, or league marks.',
  },
  {
    q: 'How is La Liga Krillion different from Soccer Krillion?',
    a: 'Same playable soccer pack and scoring. La Liga Krillion is the search-facing name and Spanish-league guide; Soccer Krillion is the original brand name for the same challenge.',
  },
  {
    q: 'Is La Liga Krillion free to play?',
    a: 'Yes. Play free in your browser on KrillionPro — no download required.',
  },
  {
    q: 'How do you play?',
    a: `Start the challenge, read each football prompt, type a correct answer within ${SOCCER_CONFIG.promptSeconds} seconds, and Submit. Complete seven rounds for your final rank.`,
  },
  {
    q: 'How does rarity scoring work?',
    a: 'Accepted answers land from Common Kick (10) to Soccer Legend (100). Very Rare and above also get rare-answer bonuses. Wrong answers never score.',
  },
  {
    q: 'What topics are included?',
    a: 'Clubs, players, positions, competitions, stadiums, tactics, and rules — the shared Soccer bank, not a Spain-only pack.',
  },
  {
    q: 'Can I play on mobile?',
    a: 'Yes in a mobile browser. Type with the on-screen keyboard. No separate app is required.',
  },
] as const;

export const LA_LIGA_FAQ_ITEMS = FAQS;

export default function LaLigaSeoArticle() {
  return (
    <article
      aria-labelledby="laliga-seo-heading"
      className="border-t border-emerald-500/25 bg-[#030a08] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-emerald-300 sm:text-[9px]`}
        >
          La Liga Krillion · Fan-made rare-answer football
        </p>
        <h2
          id="laliga-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          La Liga Krillion — Spanish football rarity guide
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Play a La Liga–style rare-answer challenge: seven football prompts, type your answers, and
          chase uncommon valid kicks for higher scores. Same pitch dive as{' '}
          <Link href="/soccer-krillion" className="font-semibold text-emerald-300 hover:underline">
            Soccer Krillion
          </Link>
          .
        </p>
        <p className={`${bodyFont.className} mt-3 text-sm leading-relaxed text-slate-400`}>
          Independent fan-made trivia on KrillionPro — not affiliated with LaLiga, Liga Nacional de
          Fútbol Profesional, or any club. No official logos or crests.
        </p>
        <p className="mt-5">
          <a
            href="#laliga-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-emerald-300/70 bg-gradient-to-r from-emerald-500 to-cyan-900 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Now
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is La Liga Krillion?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              A football knowledge and <strong className="text-white">rare-answer challenge</strong>{' '}
              aimed at players searching for La Liga trivia with a rarity twist. Multiple answers can
              be correct; less common valid answers score more. The playable bank is the shared Soccer
              pack — Spanish clubs and legends appear alongside wider football topics.
            </p>
            <p>
              Prefer the original brand name? Open{' '}
              <Link href="/soccer-krillion" className="font-semibold text-emerald-300 hover:underline">
                Soccer Krillion
              </Link>
              . Want a dedicated Premier League or Champions League bank? Try those original packs
              instead.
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
            <li>Type a valid answer within {SOCCER_CONFIG.promptSeconds} seconds.</li>
            <li>Submit — rarer accepted answers earn more.</li>
            <li>Finish seven rounds for your final rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/soccer-prompt.webp?v=1-w"
            alt="La Liga Krillion gameplay (shared Soccer pack) — prompt, timer, answer field, Submit"
            caption="Shared Soccer pack UI — football question, countdown, answer field, Submit / Pass (La Liga–facing landing)."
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
            src="/screenshots/soccer-reveal.webp?v=1-w"
            alt="La Liga Krillion reveal (shared Soccer pack) showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and bonus breakdown (same Soccer dive)."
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
            <li>Seven-round football challenge</li>
            <li>Clubs, players, positions, tactics, stadiums, competitions</li>
            <li>Rare-answer scoring and streak bonuses</li>
            <li>Shared pitch chrome with Soccer Krillion</li>
          </ul>
          <ArticleShot
            src="/screenshots/soccer-miss.webp?v=1-w"
            alt="La Liga Krillion miss screen (shared Soccer pack) with zero points"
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
                  r.name === 'Soccer Legend'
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
            src="/screenshots/soccer-results.webp?v=1-w"
            alt="La Liga Krillion final results (shared Soccer pack) with rank, score, and rundown"
            caption="Final results — rank, score, prompt rundown, and Play Again (shared Soccer pack)."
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
            La Liga Krillion is an unofficial fan-made trivia mode. It is not affiliated with,
            endorsed by, or connected to LaLiga, Liga Nacional de Fútbol Profesional, any Spanish
            football club, or any broadcast partner. All league and club names are used for
            descriptive, recreational purposes only.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="more-heading">
          <h3 id="more-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            More games to explore
          </h3>
          <ul className={`${bodyFont.className} mt-4 space-y-2 text-base text-slate-300`}>
            <li>
              <Link href="/soccer-krillion" className="font-semibold text-emerald-300 hover:underline">
                Soccer Krillion
              </Link>
              {' — '}original brand for this same football dive
            </li>
            <li>
              <Link
                href="/premier-league-krillion"
                className="font-semibold text-emerald-300 hover:underline"
              >
                Premier League Krillion
              </Link>
              {' — '}original PL-flavoured rarity pack
            </li>
            <li>
              <Link
                href="/champions-league-krillion"
                className="font-semibold text-emerald-300 hover:underline"
              >
                Champions League Krillion
              </Link>
              {' — '}original European Cup / UCL pack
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
