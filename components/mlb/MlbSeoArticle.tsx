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
  {
    title: 'Championships & awards',
    body: 'World Series and MVP are crowded. Trophy names, older crowns, and quieter honors climb the meter.',
  },
  {
    title: 'History & culture',
    body: 'Negro leagues lore, forgotten parks, and diamond jargon beyond “home run” plankton.',
  },
] as const;

const TIPS = [
  {
    title: 'Burn the first two thoughts',
    body: 'Yankees, home run, pitcher — those are Common Play traps. Spend the clock on a third valid idea.',
  },
  {
    title: 'Prefer quieter clubs and parks',
    body: 'Mega-market teams and iconic stadiums are crowded. Smaller markets and less-televised parks often score higher when they fit.',
  },
  {
    title: 'Get specific on roles',
    body: '“Pitcher” is safe. Closer, setup man, utility infielder, or designated hitter can dig deeper when the prompt allows.',
  },
  {
    title: 'Rules beat highlight reels',
    body: 'When the board asks for a rule or situation, balk / infield fly / dropped third beat “strikeout” every time.',
  },
] as const;

const RELATED = [
  { href: '/baseball-krillion', label: 'Baseball Krillion', note: 'Original brand for this same diamond dive' },
  { href: '/sports-krillion', label: 'Sports Krillion', note: 'Sports hub directory' },
  { href: '/nfl-krillion', label: 'NFL Krillion', note: 'American football rarity' },
  { href: '/gridiron-krillion', label: 'Gridiron Krillion', note: 'Original gridiron brand' },
  { href: '/soccer-krillion', label: 'Soccer Krillion', note: 'Pitch rare-answer mode' },
  { href: '/basketball-krillion', label: 'Basketball Krillion', note: 'Hoops beyond NBA naming' },
  { href: '/ufc-krillion', label: 'UFC Krillion', note: 'MMA rarity challenge' },
  { href: '/long-shot-krillion', label: 'Long Shot Krillion', note: 'Hoops long-shot mode' },
  { href: '/daily-challenge', label: 'Daily Dive', note: 'Shared UTC daily board' },
  { href: '/unlimited-krillion', label: 'Unlimited Krillion', note: 'Practice without the daily clock' },
  { href: '/krillion-categories', label: 'Krillion Categories', note: 'All themed packs' },
  { href: '/games', label: 'All games', note: 'Full KrillionPro catalog' },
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
    a: 'Yes. Play free in your browser on KrillionPro — no download or account required for the core challenge.',
  },
  {
    q: 'How do you play MLB Krillion?',
    a: `Start the challenge, read each baseball prompt, type a correct answer within ${BASEBALL_CONFIG.promptSeconds} seconds, and Submit. Complete seven rounds for your final rank — Baseball Rookie through Baseball Legend.`,
  },
  {
    q: 'How does rarity scoring work?',
    a: 'Accepted answers land from Common Play (10) to Baseball Legend (100). Very Rare Find and above also get rare-answer bonuses. Streaks add small extras. Wrong answers never score. This release uses curated rarity bands, not a live crowd percentage feed.',
  },
  {
    q: 'What topics are included?',
    a: 'Teams, players, positions, rules, stadiums, equipment, championships, and history — the shared Baseball bank, not an MLB-only spoiler sheet.',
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
    q: 'Can I play on mobile?',
    a: 'Yes in a mobile browser. Type with the on-screen keyboard. No separate app is required.',
  },
  {
    q: 'Are the questions updated?',
    a: `The evergreen bank was last reviewed ${BASEBALL_CONFIG.lastVerified}. We refresh packs when teams, parks, or terminology shift.`,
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
          — teams, players, positions, rules, stadiums, and history with a rarity twist.
        </p>
        <p
          className={`${bodyFont.className} mt-4 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-50`}
        >
          Independent fan-made trivia on KrillionPro — not affiliated with Major League Baseball,
          MLB Advanced Media, or any club. No official logos or team marks.
        </p>
        <p className="mt-5 flex flex-wrap gap-3">
          <a
            href="#mlb-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-emerald-300/70 bg-gradient-to-r from-emerald-400 via-lime-500 to-amber-600 px-6 py-2.5 text-sm font-bold text-slate-950`}
          >
            Play MLB Krillion
          </a>
          <a
            href="#mlb-how"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-emerald-300/50`}
          >
            How to play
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
              . Looking for the sports directory? Jump to{' '}
              <Link href="/sports-krillion" className="font-semibold text-emerald-300 hover:underline">
                Sports Krillion
              </Link>
              .
            </p>
          </div>
        </section>

        <section id="mlb-how" className="mt-12 scroll-mt-24" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play MLB Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start the challenge above (Play Now).</li>
            <li>Read each baseball prompt carefully.</li>
            <li>Type one valid answer before the {BASEBALL_CONFIG.promptSeconds}s clock dies.</li>
            <li>Submit — rarer accepted answers earn more points and depth.</li>
            <li>Pass only when you are stuck — a pass scores zero for that round.</li>
            <li>Complete all seven rounds for your final rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/mlb-prompt.webp?v=2"
            alt="MLB Krillion prompt with timer, answer field, Pass and Submit"
            caption="Prompt state — round counter, diamond question, countdown, answer field, Pass / Submit."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How rarity scoring works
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
                className="rounded-xl border border-white/10 bg-[#06140f]/80 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-emerald-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/mlb-reveal.webp?v=2"
            alt="MLB Krillion reveal showing rarity tier, points, and depth"
            caption="Reveal after a valid hit — rarity tier, points, and bonus breakdown."
          />
        </section>

        <section className="mt-12" aria-labelledby="miss-heading">
          <h3 id="miss-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Misses, passes, and timeouts
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Wrong answers, Pass, and clock expiry all score{' '}
            <strong className="text-white">+0</strong> for that round and reset your streak. The dive
            continues — you still finish all seven prompts for a final rank.
          </p>
          <ArticleShot
            src="/screenshots/mlb-miss.webp?v=2"
            alt="MLB Krillion miss screen with zero points and continue"
            caption="Miss / pass / timeout — +0 for the round, streak reset, then continue."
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

        <section className="mt-12" aria-labelledby="tips-heading">
          <h3 id="tips-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tips to dig past Common Play
          </h3>
          <ul className="mt-6 space-y-3">
            {TIPS.map((t) => (
              <li
                key={t.title}
                className="rounded-xl border border-emerald-400/20 bg-[#06140f]/80 px-4 py-3"
              >
                <span className="font-semibold text-emerald-200">{t.title}</span>
                <p className={`${bodyFont.className} mt-1 text-sm text-slate-400`}>{t.body}</p>
              </li>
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
            src="/screenshots/mlb-results.webp?v=2"
            alt="MLB Krillion final results with rank, score, and rundown"
            caption="Results — final rank, score, prompt rundown, and Play Again."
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
            Related games
          </h3>
          <ul className={`${bodyFont.className} mt-4 space-y-2 text-base text-slate-300`}>
            {RELATED.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="font-semibold text-emerald-300 hover:underline">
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
