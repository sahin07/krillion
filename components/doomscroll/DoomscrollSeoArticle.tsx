import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { DOOM_CONFIG } from '@/lib/dive/doomscroll';

const TIERS = [
  { name: 'Common Scroll', pts: '10', note: 'The feed’s first answer' },
  { name: 'Unusual Scroll', pts: '20', note: 'Clever dodge many scrollers still typed' },
  { name: 'Rare Find', pts: '40', note: 'Solid · less shared' },
  { name: 'Deep Scroll', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Internet Obscurity', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Doomscrolling Legend', pts: '100', note: 'Almost nobody else · +20 rare bonus' },
] as const;

const CATEGORIES = [
  {
    title: 'Meme Universe',
    body: 'Meme formats, viral jokes, image macros, and online humour — think beyond the Drake panel.',
  },
  {
    title: 'Social Media',
    body: 'Platforms, communities, quote-tweet pile-ons, Discord lurking, and digital habits.',
  },
  {
    title: 'Viral Trends',
    body: 'Challenges, flash phenomena, and internet moments that once owned every feed.',
  },
  {
    title: 'Internet Slang',
    body: 'Abbreviations, catchphrases, and chronically online language.',
  },
  {
    title: 'Late-Night Scrolling',
    body: 'Endless feeds, strange searches, ASMR spirals, and bizarre browsing behaviour.',
  },
  {
    title: 'Internet Mysteries',
    body: 'Forgotten corners, odd websites, creepypasta culture, and digital curiosities.',
  },
] as const;

const TIPS = [
  'Think beyond mainstream memes — the first viral hit is Common Scroll.',
  'Remember older internet trends that today’s feed forgot.',
  'Explore niche online communities and their habits.',
  'Consider unusual digital behaviours, not only platform names.',
  'Reach for lesser-known slang before LOL and FOMO.',
  'Avoid repeating the most obvious doomscroll topics.',
] as const;

const RANKS = [
  { name: 'Casual Scroller', note: 'Beginner' },
  { name: 'Meme Explorer', note: 'Knows internet culture' },
  { name: 'Trend Hunter', note: 'Finds unusual answers' },
  { name: 'Deep Scroller', note: 'Excellent internet knowledge' },
  { name: 'Doomscrolling Legend', note: 'Exceptional rarity score' },
] as const;

const FEATURES = [
  'Seven-round internet-culture challenge',
  `${DOOM_CONFIG.promptSeconds}-second countdown per round`,
  'Neon feed atmosphere with glitch accents',
  'Curated internet-culture answer bank (evergreen + historical)',
  'Instant validation + duplicate-aware matching via aliases',
  'Rarity meter and themed scroll tiers',
  'Streak and rare-answer bonuses',
  'Final rank from Casual Scroller to Doomscrolling Legend',
] as const;

const FAQS = [
  {
    q: 'What is Doomscrolling Krillion?',
    a: 'An original internet-culture rare-answer game on KrillionPro. Prompts cover memes, viral trends, slang, social habits, and digital curiosities. Valid uncommon answers score more.',
  },
  {
    q: 'How many rounds are included?',
    a: `Seven rounds per dive, with ${DOOM_CONFIG.promptSeconds} seconds on each prompt.`,
  },
  {
    q: 'Do I need to know internet memes to play?',
    a: 'Internet knowledge helps, but questions span slang, habits, mysteries, and older trends — not only today’s viral clip.',
  },
  {
    q: 'How are rarity points calculated?',
    a: 'KrillionPro uses curated answer banks with rarity tiers (Common Scroll through Doomscrolling Legend). That keeps scoring fair and consistent — not a live crowd-count percentage mid-dive.',
  },
  {
    q: 'Is Doomscrolling Krillion the same as doomscrillion?',
    a: 'Same mode. Doomscrillion and “doom scroll Krillion” searches land on this internet-culture rarity challenge.',
  },
  {
    q: 'Can I play on mobile?',
    a: 'Yes. Play in a mobile, tablet, or desktop browser — type answers with the on-screen keyboard.',
  },
  {
    q: 'Is the game free?',
    a: 'Yes. Doomscrolling Krillion is free to play in the browser on KrillionPro — no account required for the core dive.',
  },
] as const;

export const DOOMSCROLL_FAQ_ITEMS = FAQS;

const MORE = [
  { href: '/one-in-a-krillion', label: 'One in a Krillion' },
  { href: '/wordplay-krillion', label: 'Wordplay Krillion' },
  { href: '/krillion-animal', label: 'Animal Krillion' },
  { href: '/science-krillion', label: 'Science Krillion' },
  { href: '/wonderhop', label: 'WonderHop' },
  { href: '/gridiron-krillion', label: 'Gridiron Krillion' },
  { href: '/great-ape-krillion', label: 'Great Ape Krillion' },
] as const;

export default function DoomscrollSeoArticle() {
  return (
    <article
      aria-labelledby="doom-seo-heading"
      className="border-t border-fuchsia-500/25 bg-[#080412] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-fuchsia-300 sm:text-[9px]`}
        >
          Doomscrolling Krillion · Keep scrolling. Think differently.
        </p>
        <h2
          id="doom-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          What is Doomscrolling Krillion?
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          From forgotten internet trends to bizarre viral moments, explore online culture as a{' '}
          <strong className="text-white">rare-answer challenge</strong>. Answer seven prompts and
          discover whether your internet knowledge is truly uncommon — not just chronically online.
        </p>
        <p className={`${bodyFont.className} mt-3 text-base leading-relaxed text-slate-300`}>
          Tagline: <em className="text-fuchsia-200">Keep scrolling. Think differently. Find the rare
          answer.</em>
        </p>
        <p className="mt-5 flex flex-wrap gap-3">
          <a
            href="#doom-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-fuchsia-300/70 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-700 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Now
          </a>
          <a
            href="#doom-how"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-fuchsia-300/50`}
          >
            How to Play
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-body-heading">
          <h3
            id="what-body-heading"
            className={`${displayFont.className} text-2xl font-bold text-white`}
          >
            Internet culture, rarity scoring
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              Doomscrolling Krillion is an original KrillionPro mode. Players get questions about
              online trends, memes, digital habits, internet slang, viral phenomena, and social media
              culture. Multiple answers can be valid — uncommon accepted ones score more.
            </p>
            <p>
              Scoring uses a <strong className="text-white">curated internet-culture bank</strong>{' '}
              with themed tiers from Common Scroll to Doomscrolling Legend. Banks mix evergreen
              culture, historical memes, slang, and digital habits. Time-sensitive trends are kept
              general so the pack stays fair without copying copyrighted posts or clips into the
              game.
            </p>
          </div>
        </section>

        <section id="doom-how" className="mt-12 scroll-mt-24" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Doomscrolling Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start the seven-round challenge.</li>
            <li>Read the internet-themed question.</li>
            <li>Think of an unusual but valid answer.</li>
            <li>Enter your answer before the {DOOM_CONFIG.promptSeconds}-second timer expires.</li>
            <li>Submit to check validity against the curated bank.</li>
            <li>Earn points based on rarity tier (plus streak / rare bonuses).</li>
            <li>Complete all seven rounds to reveal your final rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/doom-prompt.webp?v=1-w"
            alt="Doomscrolling Krillion prompt with rarity meter, timer, answer field, Pass and Submit"
            caption="Playable interface — round counter, question card, 45s timer, answer field, Pass / Submit."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Rarity scoring system
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Proposed scroll tiers map to curated rarity — a valid but less common bank entry earns
            more. After a hit you see the accepted label, tier name, and points.
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-fuchsia-500/20 bg-[#12081f]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-fuchsia-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/doom-reveal.webp?v=1-w"
            alt="Doomscrolling Krillion reveal showing rarity tier and points"
            caption="Reveal after a rare hit — scroll tier, points, and bonus breakdown."
          />
        </section>

        <section className="mt-12" aria-labelledby="categories-heading">
          <h3
            id="categories-heading"
            className={`${displayFont.className} text-2xl font-bold text-white`}
          >
            Game categories
          </h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <li
                key={c.title}
                className="rounded-xl border border-white/10 bg-[#12081f]/80 px-4 py-3"
              >
                <p className="font-semibold text-fuchsia-200">{c.title}</p>
                <p className={`${bodyFont.className} mt-1.5 text-sm text-slate-400`}>{c.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="features-heading">
          <h3 id="features-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Special game features
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            {FEATURES.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/doom-miss.webp?v=1-w"
            alt="Doomscrolling Krillion miss screen with zero points"
            caption="Miss, pass, or timeout — +0, streak reset, then continue the feed."
          />
        </section>

        <section className="mt-12" aria-labelledby="tips-heading">
          <h3 id="tips-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tips to find rare answers
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            {TIPS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Final results and player ranks
          </h3>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'Doomscrolling Legend'
                    ? 'border-fuchsia-400/45 bg-fuchsia-500/10'
                    : 'border-white/10 bg-[#12081f]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/doom-results.webp?v=1-w"
            alt="Doomscrolling Krillion final results with rank, score, and rundown"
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
                className="rounded-2xl border border-white/10 bg-[#12081f]/90 px-5 py-4 open:border-fuchsia-400/35"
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
            {MORE.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="font-semibold text-fuchsia-300 hover:underline">
                  {g.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/games" className="font-semibold text-fuchsia-300 hover:underline">
                All KrillionPro games
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
