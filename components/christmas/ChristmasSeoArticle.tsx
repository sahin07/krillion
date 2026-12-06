import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { XM_CONFIG } from '@/lib/dive/christmas';

const TIERS = [
  { name: 'Stocking Stuffer', pts: '10', note: 'Mall-default — everyone types it first' },
  { name: 'Tinsel Trick', pts: '20', note: 'A little clever, still crowded' },
  { name: 'Hearth Hit', pts: '40', note: 'You had to think past the commercial' },
  { name: 'Ornament Oddity', pts: '60', note: 'Quieter tradition · +10 rare bonus' },
  { name: 'Midnight Mass Rare', pts: '80', note: 'Niche festive knowledge · +15' },
  { name: 'One in a Yule', pts: '100', note: 'Almost nobody’s first keystrokes · +20' },
] as const;

const FAQS = [
  {
    q: 'What is Christmas Krillion?',
    a: 'A seasonal rare-answer dive on KrillionPro — food, decorations, carols, traditions, winter customs. Type valid answers; uncommon ones score more. Original mode, not a licensed holiday product.',
  },
  {
    q: 'How long is a run?',
    a: `Seven prompts, ${XM_CONFIG.promptSeconds} seconds each. Pass if you’re stuck; zero for that round, keep going.`,
  },
  {
    q: 'Is this the same as krillion.cc Christmas?',
    a: 'No. Separate site, separate curated bank, separate art. KrillionPro’s Christmas Krillion is our own holiday rarity mode.',
  },
  {
    q: 'Do you use official Santa or movie artwork?',
    a: 'No. Abstract hearth/snow atmosphere only. Folklore names may appear in the answer bank as text — no character art or logos.',
  },
  {
    q: 'Is it free?',
    a: 'Yes — browser, no account required for the core challenge.',
  },
] as const;

export const CHRISTMAS_FAQ_ITEMS = FAQS;

export default function ChristmasSeoArticle() {
  return (
    <article
      aria-labelledby="xm-seo-heading"
      className="border-t border-emerald-400/25 bg-[#070b09] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-emerald-300 sm:text-[9px]`}
        >
          Seasonal dive · {XM_CONFIG.lastVerified} bank check
        </p>
        <h2
          id="xm-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          Christmas Krillion is not a mall playlist quiz
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          You already know cookies, Santa, and Jingle Bells. This mode pays when you reach past the
          commercial loop — quieter carols, regional customs, foods that aren’t on every flyer. Seven
          rounds. Typed answers. Points for rarity, not for finishing first.
        </p>
        <p
          className={`${bodyFont.className} mt-4 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-50`}
        >
          Original seasonal mode on KrillionPro. Not affiliated with any holiday brand, studio, or
          retailer. No official character art.
        </p>
        <p className="mt-5 flex flex-wrap gap-3">
          <a
            href="#xm-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-emerald-300/70 bg-gradient-to-r from-emerald-400 via-rose-500 to-amber-600 px-6 py-2.5 text-sm font-bold text-slate-950`}
          >
            Jump back to play
          </a>
          <a
            href="#xm-how"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-emerald-300/50`}
          >
            Rules in plain English
          </a>
        </p>

        <section id="xm-how" className="mt-12 scroll-mt-24">
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>
            The loop (45 seconds, then decide)
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Read the prompt. Type something the holiday bank recognizes. Submit before the clock
            dies, or Pass and take the zero. After seven rounds you get a rank — Stocking Rookie up
            through Yule Legend — based on how uncommon those hits were.
          </p>
          <ArticleShot
            src="/screenshots/xm-prompt.webp?v=1"
            alt="Christmas Krillion prompt with timer and answer field"
            caption="Round counter, question, timer, Pass / Submit — the whole playable surface."
          />
        </section>

        <section className="mt-12">
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>
            What “rarity” means here
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            The bank is curated. Aliases catch spelling variants; invented nonsense does not. Deep
            tiers can add a rare bonus; chaining hits adds streak crumbs. Our ladder:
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
            src="/screenshots/xm-reveal.webp?v=1"
            alt="Christmas Krillion reveal with tier and points"
            caption="A landed hit — tier name, points, bonuses if you earned them."
          />
        </section>

        <section className="mt-12">
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>
            Prompts wander the whole season
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Food and drink, decorations, carols, traditions, folklore figures, winter weather, gift
            culture — evergreen holiday knowledge, not a single movie franchise quiz.
          </p>
          <ArticleShot
            src="/screenshots/xm-miss.webp?v=1"
            alt="Christmas Krillion miss / pass screen"
            caption="Pass or whiff? Zero for the round. The dive continues."
          />
        </section>

        <section className="mt-12">
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tiny habits that help
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            If the first word in your head is also on every storefront, spend three seconds on a
            cousin tradition. Regional customs beat celebrity specials. Older carols still count when
            the bank says so. Blanking? Pass — empty heroics help nobody.
          </p>
          <ArticleShot
            src="/screenshots/xm-results.webp?v=1"
            alt="Christmas Krillion results with rank"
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
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>Also nearby</h3>
          <p className={`${bodyFont.className} mt-3 text-sm text-slate-400`}>
            <Link href="/food-krillion" className="text-emerald-300 hover:underline">
              Food Krillion
            </Link>
            {' · '}
            <Link href="/music-krillion" className="text-emerald-300 hover:underline">
              Music Krillion
            </Link>
            {' · '}
            <Link href="/unlimited-krillion" className="text-emerald-300 hover:underline">
              Unlimited
            </Link>
            {' · '}
            <Link href="/daily-challenge" className="text-emerald-300 hover:underline">
              Daily Dive
            </Link>
            {' · '}
            <Link href="/opposite-of-krillion" className="text-emerald-300 hover:underline">
              Opposite of Krillion
            </Link>
          </p>
        </section>
      </div>
    </article>
  );
}
