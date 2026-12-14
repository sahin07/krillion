import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { SPORTS_CONFIG } from '@/lib/dive/sports';

const TIERS = [
  { name: 'Plankton / Common', pts: '10–15', note: 'Crowd favorites — Lakers, LeBron, dunk' },
  { name: 'Schooler', pts: '30', note: 'Solid, less obvious basketball recall' },
  { name: 'Rare', pts: '60', note: 'Uncommon knowledge' },
  { name: 'Deep Cut', pts: '85', note: 'Niche or specialist picks' },
  { name: 'One in a Krillion', pts: '100', note: 'Deepest hits almost nobody types first' },
] as const;

const CATEGORIES = [
  {
    title: 'Franchises & arenas',
    body: 'NBA clubs and buildings. Mega markets are crowded; quieter franchises and less-shouted arenas dig deeper when they fit.',
  },
  {
    title: 'Players & legends',
    body: 'Stars, role players, and retired greats — the first highlight-reel name is rarely the deep hit.',
  },
  {
    title: 'Awards & records',
    body: 'MVP and Finals are loud. Older trophies, niche stats, and quieter crowns climb the meter.',
  },
  {
    title: 'Positions & play styles',
    body: 'Point guard is safe. Stretch bigs, 3-and-D wings, and quieter roles score more when the prompt allows.',
  },
  {
    title: 'History & culture',
    body: 'Dynasties, rivalries, draft lore, and basketball jargon beyond dunk / three-pointer plankton.',
  },
] as const;

const TIPS = [
  {
    title: 'Burn Lakers / LeBron first',
    body: 'Crowd picks float. Niche franchises, role players, and metrics sink deeper.',
  },
  {
    title: 'Read the prompt category',
    body: 'Award ≠ player; arena ≠ city only when the bank allows both. Match the ask.',
  },
  {
    title: 'Prefer quieter markets',
    body: 'When the board asks for a team or arena, skip the first two blue-blood names.',
  },
  {
    title: 'Use Daily vs Unlimited',
    body: 'Daily Challenge shares one UTC set. Unlimited lets you practice rarer hits without waiting.',
  },
] as const;

const RELATED = [
  { href: '/sports-krillion', label: 'Sports Krillion', note: 'Sports games listing hub' },
  { href: '/basketball-krillion', label: 'Basketball Krillion', note: 'Broader court pack beyond NBA naming' },
  { href: '/long-shot-krillion', label: 'Long Shot Krillion', note: 'Longer-clock sports rarity' },
  { href: '/mlb-krillion', label: 'MLB Krillion', note: 'American baseball rarity' },
  { href: '/nfl-krillion', label: 'NFL Krillion', note: 'American football rarity' },
  { href: '/gridiron-krillion', label: 'Gridiron Krillion', note: 'Original gridiron brand' },
  { href: '/ufc-krillion', label: 'UFC Krillion', note: 'MMA rarity challenge' },
  { href: '/daily-challenge', label: 'Daily Dive', note: 'Shared UTC daily board' },
  { href: '/unlimited-krillion', label: 'Unlimited Krillion', note: 'Practice without the daily clock' },
  { href: '/games', label: 'All games', note: 'Full KrillionPro catalog' },
] as const;

const FAQS = [
  {
    q: 'What is NBA Krillion?',
    a: 'NBA Krillion on KrillionPro is basketball rare-answer trivia with NBA flavour. Seven prompts, twenty-five seconds each — uncommon correct answers score more. Listed under Sports Krillion. Fan-made recreational trivia — not affiliated with or endorsed by the NBA or its teams.',
  },
  {
    q: 'Is NBA Krillion an official NBA product?',
    a: 'No. It is an independent fan-made game on KrillionPro. We do not use official NBA logos, team marks, or league branding.',
  },
  {
    q: 'What is Sports Krillion?',
    a: 'Sports Krillion is the sports games listing page on KrillionPro. NBA Krillion is one of the American sports packs you can open from that directory.',
  },
  {
    q: 'How is NBA Krillion different from Basketball Krillion?',
    a: 'NBA Krillion is the NBA-facing basketball pack (Daily + Unlimited on this page). Basketball Krillion is a broader court mode covering WNBA, college, and international flavour.',
  },
  {
    q: 'Is there an NBA Krillion unlimited mode?',
    a: 'Yes. Switch to Unlimited on this page for a fresh basketball prompt set with no daily cap. Daily Challenge keeps a shared set for the UTC day.',
  },
  {
    q: 'Is NBA Krillion free to play?',
    a: 'Yes. Play free in your browser on KrillionPro — no download required.',
  },
  {
    q: 'How do you play NBA Krillion?',
    a: `Pick Daily Challenge or Unlimited, then begin. Read each basketball prompt, type a correct answer within ${SPORTS_CONFIG.promptSeconds} seconds, and Submit. Complete seven rounds for your catch.`,
  },
  {
    q: 'How does rarity scoring work?',
    a: 'Correct answers score; miss, pass, and timeout score zero. Among hits, rarity maps from Plankton/Common up to One in a Krillion (100). Deeper hits sink you further.',
  },
  {
    q: 'What topics are included?',
    a: 'Franchises, players, awards, arenas, stats, positions, play styles, and basketball history — curated valid answers with a rarity twist.',
  },
  {
    q: 'Can I play on mobile?',
    a: 'Yes in a mobile browser. Type with the on-screen keyboard. No separate app is required.',
  },
] as const;

export const NBA_FAQ_ITEMS = FAQS;

export default function NbaSeoArticle() {
  return (
    <article
      aria-labelledby="nba-seo-heading"
      className="border-t border-orange-400/20 bg-[#0c0a08] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-orange-300 sm:text-[9px]`}
        >
          NBA Krillion · Fan-made rare-answer basketball
        </p>
        <h2
          id="nba-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          NBA Krillion — rare-answer basketball guide
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Play an NBA-style rare-answer challenge: seven basketball prompts,{' '}
          {SPORTS_CONFIG.promptSeconds} seconds each, type your answers, and chase uncommon valid
          hits for higher scores. Listed under{' '}
          <Link href="/sports-krillion" className="font-semibold text-orange-300 hover:underline">
            Sports Krillion
          </Link>
          . Want a broader court pack? Open{' '}
          <Link
            href="/basketball-krillion"
            className="font-semibold text-orange-300 hover:underline"
          >
            Basketball Krillion
          </Link>
          .
        </p>
        <p
          className={`${bodyFont.className} mt-4 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-50`}
        >
          Independent fan-made trivia on KrillionPro — not affiliated with the NBA or its teams. No
          official logos or club marks.
        </p>
        <p className="mt-5 flex flex-wrap gap-3">
          <a
            href="#nba-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-orange-300/70 bg-gradient-to-r from-orange-400 via-amber-500 to-yellow-500 px-6 py-2.5 text-sm font-bold text-slate-950`}
          >
            Play NBA Krillion
          </a>
          <a
            href="#nba-how"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-orange-300/50`}
          >
            How to play
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is NBA Krillion?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              A basketball knowledge and <strong className="text-white">rare-answer challenge</strong>{' '}
              aimed at players searching for NBA trivia with a rarity twist. Multiple answers can be
              correct; less common valid answers score more. Daily Challenge shares one set for the
              UTC day; Unlimited lets you dive again without waiting.
            </p>
            <p>
              Browse the full American sports directory on{' '}
              <Link href="/sports-krillion" className="font-semibold text-orange-300 hover:underline">
                Sports Krillion
              </Link>
              .
            </p>
          </div>
        </section>

        <section id="nba-how" className="mt-12 scroll-mt-24" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play NBA Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Pick Daily Challenge or Unlimited above.</li>
            <li>Begin the descent and read each basketball prompt.</li>
            <li>Type one valid answer before the {SPORTS_CONFIG.promptSeconds}s clock dies.</li>
            <li>Submit — rarer accepted answers earn more points and depth.</li>
            <li>Pass only when stuck — a pass scores zero for that round.</li>
            <li>Finish all seven rounds, then review your catch.</li>
          </ol>
          <ArticleShot
            src="/screenshots/nba-prompt.webp?v=2"
            alt="NBA Krillion prompt with timer, answer field, Pass and Submit"
            caption="Prompt state — basketball question, countdown, answer field, Pass / Dive."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How rarity scoring works
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Correct answers score; miss, pass, and timeout score zero. Among hits, rarity maps to
            points — loud crowd picks share the shallow end; quieter valid answers sink deeper.
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-white/10 bg-[#1a1208]/70 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-orange-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/nba-reveal.webp?v=2"
            alt="NBA Krillion reveal showing rarity tier, points, and depth"
            caption="Reveal after a valid hit — rarity tier, points, and depth."
          />
        </section>

        <section className="mt-12" aria-labelledby="miss-heading">
          <h3 id="miss-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Misses, passes, and timeouts
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Wrong answers, Pass, and clock expiry all score{' '}
            <strong className="text-white">+0</strong> for that round. The dive continues — finish
            all seven prompts for your final catch.
          </p>
          <ArticleShot
            src="/screenshots/nba-miss.webp?v=2"
            alt="NBA Krillion miss screen with zero points and continue"
            caption="Miss / pass / timeout — +0 for the round, then continue."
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
                className="rounded-xl border border-white/10 bg-[#1a1208]/70 px-4 py-3"
              >
                <span className="font-semibold text-white">{c.title}</span>
                <p className={`${bodyFont.className} mt-1 text-sm text-slate-400`}>{c.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="tips-heading">
          <h3 id="tips-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tips to dig past Common
          </h3>
          <ul className="mt-6 space-y-3">
            {TIPS.map((t) => (
              <li
                key={t.title}
                className="rounded-xl border border-orange-400/20 bg-[#1a1208]/70 px-4 py-3"
              >
                <span className="font-semibold text-orange-200">{t.title}</span>
                <p className={`${bodyFont.className} mt-1 text-sm text-slate-400`}>{t.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="results-heading">
          <h3 id="results-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Results & replay
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            After seven rounds you get depth, score, and a rundown of what landed. Replay Unlimited
            anytime, or jump back to the sports hub for NFL, MLB, and more American packs.
          </p>
          <ArticleShot
            src="/screenshots/nba-results.webp?v=2"
            alt="NBA Krillion dive complete results with score and rundown"
            caption="Results — dive complete with depth, score, and rundown."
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
                className="rounded-2xl border border-white/10 bg-[#1a1208]/70 px-5 py-4 open:border-orange-400/30"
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
            NBA Krillion is an unofficial fan-made trivia mode. It is not affiliated with, endorsed
            by, or connected to the National Basketball Association or any NBA team. League and team
            names are used for descriptive, recreational purposes only.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="more-heading">
          <h3 id="more-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Related American sports & more
          </h3>
          <ul className={`${bodyFont.className} mt-4 space-y-2 text-base text-slate-300`}>
            {RELATED.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="font-semibold text-orange-300 hover:underline">
                  {item.label}
                </Link>
                {' — '}
                {item.note}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
