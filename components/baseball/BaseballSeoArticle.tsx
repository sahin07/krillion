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
    body: 'MLB clubs and ballparks. Famous parks score; less-shouted homes often score more.',
  },
  {
    title: 'Positions & roles',
    body: 'Pitcher and catcher are safe. Utility, DH, and quieter gloves dig deeper.',
  },
  {
    title: 'Rules & techniques',
    body: 'Home runs and Ks are loud. Balks, infield flies, and dropped thirds are rarer.',
  },
  {
    title: 'Championships & records',
    body: 'World Series and MVP are crowded. Trophy names and obscure crowns climb the meter.',
  },
  {
    title: 'Equipment & history',
    body: 'Bats and gloves are plankton. Fungoes, pine tar, and gear jargon go elite.',
  },
] as const;

const FAQS = [
  {
    q: 'What is Baseball Krillion?',
    a: 'Baseball Krillion is an original baseball rare-answer challenge on KrillionPro. Seven typed rounds covering teams, players, positions, rules, stadiums, equipment, and history. Uncommon valid answers score more. Independent fan-made mode — not affiliated with MLB or any club.',
  },
  {
    q: 'Can I play Baseball Krillion for free?',
    a: 'Yes. Play free in your browser on KrillionPro — no download or account required for the core challenge.',
  },
  {
    q: 'How many rounds are in the game?',
    a: `Seven rounds, ${BASEBALL_CONFIG.promptSeconds} seconds each.`,
  },
  {
    q: 'How does baseball answer rarity work?',
    a: 'Answers are checked for correctness against a curated bank first. Accepted hits land in tiers from Common Play (10) to Baseball Legend (100). Deeper tiers can add rare bonuses; streaks add small extras. Wrong answers never score. This release uses curated rarity bands, not a live crowd percentage feed.',
  },
  {
    q: 'Do I need to know professional baseball?',
    a: 'Helpful, not required. You need a valid answer the bank recognizes. Casual fans can still climb with quieter but correct picks.',
  },
  {
    q: 'Can I replay the challenge?',
    a: 'Yes. Finish a run and hit Play Again anytime.',
  },
  {
    q: 'Are the questions updated?',
    a: `The evergreen bank was last reviewed ${BASEBALL_CONFIG.lastVerified}. We refresh packs when teams, parks, or terminology shift.`,
  },
  {
    q: 'Is this an official MLB game?',
    a: 'No. Baseball Krillion is an independent KrillionPro mode. No official logos, club marks, or league endorsement.',
  },
] as const;

export const BASEBALL_FAQ_ITEMS = FAQS;

export default function BaseballSeoArticle() {
  return (
    <article
      aria-labelledby="bb-seo-heading"
      className="border-t border-emerald-500/25 bg-[#030a08] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-emerald-300 sm:text-[9px]`}
        >
          Baseball Krillion · Enter the ballpark
        </p>
        <h2
          id="bb-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          Enter the ballpark. Find the rare answer.
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Think you know baseball? Go beyond Yankees-and-home-run defaults. Discover unusual but
          valid diamond facts and compete for the highest rarity score across seven timed rounds.
        </p>
        <p
          className={`${bodyFont.className} mt-4 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-50`}
        >
          Original mode on KrillionPro. Not affiliated with MLB, MiLB, or any club. No official
          logos or team marks.
        </p>
        <p className="mt-5 flex flex-wrap gap-3">
          <a
            href="#bb-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-emerald-300/70 bg-gradient-to-r from-emerald-400 via-lime-500 to-amber-600 px-6 py-2.5 text-sm font-bold text-slate-950`}
          >
            Play Baseball Krillion
          </a>
          <a
            href="#bb-how"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-emerald-300/50`}
          >
            How to play
          </a>
        </p>

        <section id="bb-how" className="mt-12 scroll-mt-24">
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Baseball Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-2 pl-5 text-slate-300`}>
            <li>Start a new diamond dive.</li>
            <li>Read the baseball prompt.</li>
            <li>Type one valid answer before the {BASEBALL_CONFIG.promptSeconds}s clock dies.</li>
            <li>Earn points from answer rarity (and bonuses when you chain hits).</li>
            <li>Complete all seven rounds.</li>
            <li>See your final rank — Baseball Rookie through Baseball Legend.</li>
          </ol>
          <ArticleShot
            src="/screenshots/bb-prompt.webp?v=1"
            alt="Baseball Krillion prompt with timer and answer field"
            caption="Round counter, question, timer, Pass / Submit — typed answers only."
          />
        </section>

        <section className="mt-12">
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>
            How the rarity system works
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Correctness comes first. Then the hit lands in a curated rarity band. Loud answers share
            the bottom tiers; quieter valid answers climb. Deep tiers can add a rare bonus; streaks
            add crumbs. Invented nonsense scores zero.
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-emerald-400/20 bg-[#0c1a12]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-emerald-300">{t.pts}</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/bb-reveal.webp?v=1"
            alt="Baseball Krillion reveal with tier and points"
            caption="A landed hit — tier name, points, bonuses if you earned them."
          />
        </section>

        <section className="mt-12">
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>
            Baseball categories in the bank
          </h3>
          <ul className="mt-6 space-y-3">
            {CATEGORIES.map((c) => (
              <li
                key={c.title}
                className="rounded-xl border border-white/10 bg-[#07122b]/80 px-4 py-3"
              >
                <p className="font-semibold text-amber-200">{c.title}</p>
                <p className={`${bodyFont.className} mt-1.5 text-sm text-slate-400`}>{c.body}</p>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/bb-miss.webp?v=1"
            alt="Baseball Krillion miss / pass screen"
            caption="Pass or whiff? Zero for the round. The dive continues."
          />
        </section>

        <section className="mt-12">
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>Player ranks</h3>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className="rounded-xl border border-emerald-400/15 bg-black/40 px-4 py-3"
              >
                <p className="font-semibold text-white">{r.name}</p>
                <p className="mt-1 text-sm text-slate-400">{r.note}</p>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/bb-results.webp?v=1"
            alt="Baseball Krillion results with rank"
            caption="End screen — score, rank, rundown of what landed."
          />
        </section>

        <section className="mt-12">
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>FAQ</h3>
          <div className="mt-4 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#07122b]/80 px-5 py-4 open:border-emerald-400/30"
              >
                <summary className="cursor-pointer list-none font-semibold text-white">
                  {item.q}
                </summary>
                <p className={`${bodyFont.className} mt-3 text-sm text-slate-300`}>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>Related games</h3>
          <p className={`${bodyFont.className} mt-3 text-sm text-slate-400`}>
            <Link href="/mlb-krillion" className="text-emerald-300 hover:underline">
              MLB Krillion
            </Link>
            {' · '}
            <Link href="/one-in-a-krillion" className="text-emerald-300 hover:underline">
              One in a Krillion
            </Link>
            {' · '}
            <Link href="/krillion-animal" className="text-emerald-300 hover:underline">
              Animal Krillion
            </Link>
            {' · '}
            <Link href="/nfl-krillion" className="text-emerald-300 hover:underline">
              NFL Krillion
            </Link>
            {' · '}
            <Link href="/science-krillion" className="text-emerald-300 hover:underline">
              Science Krillion
            </Link>
            {' · '}
            <Link href="/great-ape-krillion" className="text-emerald-300 hover:underline">
              Great Ape Krillion
            </Link>
            {' · '}
            <Link href="/ufc-krillion" className="text-emerald-300 hover:underline">
              UFC Krillion
            </Link>
            {' · '}
            <Link href="/sports-krillion" className="text-emerald-300 hover:underline">
              Sports hub
            </Link>
          </p>
        </section>
      </div>
    </article>
  );
}
