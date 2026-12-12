import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { CHAMPIONS_LEAGUE_CONFIG } from '@/lib/dive/champions-league';

const TIERS = [
  { name: 'Common Answer', pts: '10', note: 'Everyone’s first answer' },
  { name: 'Unusual Answer', pts: '20', note: 'Solid European recall' },
  { name: 'Rare Discovery', pts: '40', note: 'Specific and less shared' },
  { name: 'Very Rare Find', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Elite Answer', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Champions League Legend', pts: '100', note: 'Almost nobody else · +20 rare bonus' },
] as const;

const RANKS = [
  { name: 'Football Rookie', note: 'Beginner' },
  { name: 'Group-Stage Explorer', note: 'Knows the giants' },
  { name: 'Knockout Thinker', note: 'Finding unusual answers' },
  { name: 'European All-Star', note: 'High-scoring player' },
  { name: 'Champions League Legend', note: 'Top-level European rarity' },
] as const;

const CATEGORIES = [
  {
    title: 'Winners & Giants',
    body: 'Clubs that lifted the Champions League or European Cup — from Real Madrid to quieter historic winners.',
  },
  {
    title: 'Finals & Venues',
    body: 'Famous final stadiums, host cities, and nights that defined European football.',
  },
  {
    title: 'Legends & Stars',
    body: 'Players forever tied to European nights — scorers, captains, and deep-cut icons.',
  },
  {
    title: 'Managers & Tactics',
    body: 'Winning coaches, famous systems, and touchline names from European Cup history.',
  },
  {
    title: 'Formats & Terms',
    body: 'Group stage, knockout rounds, away goals era, league phase, and competition language.',
  },
  {
    title: 'Records & History',
    body: 'Awards, milestones, first finals, and lasting European Cup moments.',
  },
] as const;

const FAQS = [
  {
    q: 'What is Champions League Krillion?',
    a: 'Champions League Krillion is an original European football rarity challenge on KrillionPro. You answer seven Champions League–flavoured prompts; uncommon valid answers score more. Fan-made recreational trivia — not affiliated with UEFA, the Champions League, or any club.',
  },
  {
    q: 'Can I play Champions League Krillion for free?',
    a: 'Yes. Play free in your browser on KrillionPro — no download or account required for the core challenge.',
  },
  {
    q: 'How many rounds are included?',
    a: `Seven rounds, ${CHAMPIONS_LEAGUE_CONFIG.promptSeconds} seconds each.`,
  },
  {
    q: 'Does it include European Cup history as well as the modern Champions League?',
    a: 'Yes. The curated bank covers Champions League and European Cup winners, venues, legends, managers, formats, records, and history when those answers fit the prompt.',
  },
  {
    q: 'Can I enter historic or one-time winners?',
    a: 'Yes when the prompt allows it. The bank includes famous giants and quieter historic winners — skip the first mega-club if you want depth.',
  },
  {
    q: 'How are rare answers calculated?',
    a: 'An answer must be correct first (matched against the curated bank, including aliases). Among valid answers, rarer curated tiers score more. KrillionPro uses curated rarity bands for fairness — not a live “how many players typed this today” percentage.',
  },
  {
    q: 'Can I replay the game?',
    a: 'Yes. Finish a run and use Play Again for another seven-round challenge from the same Champions League pack.',
  },
  {
    q: 'Is this an official UEFA or Champions League product?',
    a: 'No. Independent fan-made trivia on KrillionPro. No official logos, club crests, or competition marks as branding.',
  },
] as const;

export const CHAMPIONS_LEAGUE_FAQ_ITEMS = FAQS;

export default function ChampionsLeagueSeoArticle() {
  return (
    <article
      aria-labelledby="ucl-seo-heading"
      className="border-t border-amber-400/25 bg-[#020617] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-amber-300 sm:text-[9px]`}
        >
          Champions League Krillion · European rarity challenge
        </p>
        <h2
          id="ucl-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          Enter Europe’s biggest nights. Find the Rare Answer.
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Think you know European football? Go beyond the obvious giants — seven rounds of winners,
          finals, legends, managers, formats, records, and Champions League history.
        </p>
        <p
          className={`${bodyFont.className} mt-4 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-50`}
        >
          Original fan-made game on KrillionPro. Not affiliated with, endorsed by, or connected to
          UEFA, the UEFA Champions League, FIFA, or any club. No official logos or crests.
        </p>
        <p className="mt-5">
          <a
            href="#ucl-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-amber-300/70 bg-gradient-to-r from-amber-300 via-yellow-500 to-indigo-950 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Champions League Krillion
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is Champions League Krillion?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              An original <strong className="text-white">European football rarity challenge</strong>{' '}
              inspired by Champions League and European Cup knowledge — not a single-correct quiz and
              not an official competition product. Type one valid answer per round. Correct answers
              earn rarity points; uncommon valid answers score more.
            </p>
            <p>
              Example energy: “Name a club that has won the Champions League or European Cup.” Real
              Madrid counts. So can Red Star Belgrade or Nottingham Forest when the bank knows them.
              Skip the first mega-club if you want depth.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Champions League Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start a new challenge.</li>
            <li>Read the European football question.</li>
            <li>Enter one valid answer within {CHAMPIONS_LEAGUE_CONFIG.promptSeconds} seconds.</li>
            <li>Discover its rarity score.</li>
            <li>Complete all seven rounds.</li>
            <li>See your final rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/ucl-prompt.webp?v=1"
            alt="Champions League Krillion prompt with timer, answer field, Pass and Submit"
            caption="Playable interface — European question, countdown, answer field, Pass / Submit."
          />
        </section>

        <section className="mt-12" aria-labelledby="categories-heading">
          <h3 id="categories-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Champions League Krillion categories
          </h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <li
                key={c.title}
                className="rounded-2xl border border-amber-400/20 bg-[#0a1228]/90 p-4"
              >
                <h4 className={`${displayFont.className} text-base font-bold text-amber-200`}>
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
            These are original game tiers — not official UEFA classifications. An answer must be
            correct before rarity applies. Spelling aliases are accepted when they match the bank.
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-white/10 bg-[#0a1228]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-amber-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/ucl-reveal.webp?v=1"
            alt="Champions League Krillion reveal showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and bonus breakdown."
          />
        </section>

        <section className="mt-12" aria-labelledby="rarity-how-heading">
          <h3 id="rarity-how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How the rarity system works
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              You submit one answer. The judge normalizes spelling and checks aliases against the
              curated Champions League pack. Wrong answers score zero for that round only.
            </p>
            <p>
              If most players would enter a famous giant, that answer sits in a lower rarity band. A
              less commonly chosen but still correct historic winner, quieter final venue, or deep-cut
              manager can earn more. Correctness and rarity stay separate: rare nonsense never scores.
            </p>
          </div>
          <ArticleShot
            src="/screenshots/ucl-miss.webp?v=1"
            alt="Champions League Krillion miss screen with zero points"
            caption="Miss, pass, or timeout — +0, then continue. Earlier score stays."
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
                  r.name === 'Champions League Legend'
                    ? 'border-amber-400/40 bg-amber-500/10'
                    : 'border-white/10 bg-[#0a1228]/90'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/ucl-results.webp?v=1"
            alt="Champions League Krillion results with rank, score, and rundown"
            caption="Final results — rank, score, prompt rundown, Play Again."
          />
        </section>

        <section className="mt-12" aria-labelledby="features-heading">
          <h3 id="features-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Special game features
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Seven-round European football challenge</li>
            <li>{CHAMPIONS_LEAGUE_CONFIG.promptSeconds}-second countdown</li>
            <li>Live score tracking</li>
            <li>Rarity meter after every answer</li>
            <li>Final score and rank screen</li>
            <li>Replay challenge</li>
            <li>Champions League and European Cup knowledge in the curated bank</li>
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
                className="rounded-2xl border border-white/10 bg-[#0a1228]/90 px-5 py-4 open:border-amber-400/30"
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
              <Link href="/soccer-krillion" className="font-semibold text-amber-300 hover:underline">
                Soccer Krillion
              </Link>
            </li>
            <li>
              <Link href="/la-liga-krillion" className="font-semibold text-amber-300 hover:underline">
                La Liga Krillion
              </Link>
            </li>
            <li>
              <Link
                href="/premier-league-krillion"
                className="font-semibold text-amber-300 hover:underline"
              >
                Premier League Krillion
              </Link>
            </li>
            <li>
              <Link href="/nfl-krillion" className="font-semibold text-amber-300 hover:underline">
                NFL Krillion
              </Link>
            </li>
            <li>
              <Link href="/gridiron-krillion" className="font-semibold text-amber-300 hover:underline">
                Gridiron Krillion
              </Link>
            </li>
            <li>
              <Link href="/baseball-krillion" className="font-semibold text-amber-300 hover:underline">
                Baseball Krillion
              </Link>
            </li>
            <li>
              <Link href="/ufc-krillion" className="font-semibold text-amber-300 hover:underline">
                UFC Krillion
              </Link>
            </li>
            <li>
              <Link
                href="/basketball-krillion"
                className="font-semibold text-amber-300 hover:underline"
              >
                Basketball Krillion
              </Link>
            </li>
            <li>
              <Link href="/sports-krillion" className="font-semibold text-amber-300 hover:underline">
                Sports Krillion
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
