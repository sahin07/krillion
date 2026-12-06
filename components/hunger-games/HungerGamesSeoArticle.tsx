import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { HG_CONFIG } from '@/lib/dive/hunger-games';

const TIERS = [
  { name: 'Common Tribute', pts: '10', note: 'The line everyone quotes' },
  { name: 'Unusual Pick', pts: '20', note: 'Smart, still shared' },
  { name: 'Rare Signal', pts: '40', note: 'You left the famous district alone' },
  { name: 'Victor Find', pts: '60', note: 'Quieter lore · +10 rare bonus' },
  { name: 'Deep Arena Cut', pts: '80', note: 'Niche · +15' },
  { name: 'Mockingjay Rare', pts: '100', note: 'Valid and almost solitary · +20' },
] as const;

const FAQS = [
  {
    q: 'What is Hunger Games Krillion?',
    a: 'Fan-made rare-answer trivia on KrillionPro about districts, roles, arenas, and symbols. You type answers; uncommon correct ones score more. Not an official franchise game.',
  },
  {
    q: 'Books or movies?',
    a: 'Both show up in the bank when they fit. Validity still wins — don’t invent scenes to sound clever.',
  },
  {
    q: 'How many rounds?',
    a: `Seven prompts at ${HG_CONFIG.promptSeconds} seconds each.`,
  },
  {
    q: 'Official Hunger Games product?',
    a: 'No. Independent fan trivia. No logos or film stills. Marks belong to their owners.',
  },
  {
    q: 'Free to play?',
    a: 'Yes, in the browser on KrillionPro.',
  },
] as const;

export const HUNGER_GAMES_FAQ_ITEMS = FAQS;

export default function HungerGamesSeoArticle() {
  return (
    <article
      aria-labelledby="hg-seo-heading"
      className="border-t border-rose-400/25 bg-[#0f0708] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-rose-300 sm:text-[9px]`}
        >
          Fan arena dive · bank checked {HG_CONFIG.lastVerified}
        </p>
        <h2
          id="hg-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          Hunger Games Krillion rewards the quiet detail
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Everyone remembers the catchphrase. This dive asks whether you also remember the awkward
          place name, the job title nobody quotes, the arena quirk that isn’t the Cornucopia. Seven
          typed rounds. Points for being right <em>and</em> uncommon.
        </p>
        <p
          className={`${bodyFont.className} mt-4 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-50`}
        >
          Fan-made on KrillionPro. Not affiliated with the books, films, or rights holders. No
          official art.
        </p>
        <p className="mt-5 flex flex-wrap gap-3">
          <a
            href="#hg-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-rose-300/70 bg-gradient-to-r from-rose-300 via-amber-500 to-stone-800 px-6 py-2.5 text-sm font-bold text-slate-950`}
          >
            Back to the arena
          </a>
          <a
            href="#hg-how"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-rose-300/50`}
          >
            How a round works
          </a>
        </p>

        <section id="hg-how" className="mt-12 scroll-mt-24">
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>
            One round, no multiple choice
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Prompt appears. You type. Timer runs ({HG_CONFIG.promptSeconds}s). Submit lands you on a
            tier if the bank knows your answer; Pass or garbage input is zero. After seven of those
            you get a rank — Reaping Day through Mockingjay Victor — based on average depth, not
            whether you “main” a favorite tribute.
          </p>
          <ArticleShot
            src="/screenshots/hg-prompt.webp?v=1-w"
            alt="Hunger Games Krillion prompt UI"
            caption="Timer, prompt, answer box, Pass / Submit — that’s the whole cockpit."
          />
        </section>

        <section className="mt-12">
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>
            Scoring without spoilers
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            We never publish today’s Daily Dive answers here, and this mode’s bank stays behind the
            judge. What we <em>can</em> show is the ladder names — ours, not the Capitol’s:
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-rose-400/20 bg-[#1a0c0e]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-rose-300">{t.pts}</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/hg-reveal.webp?v=1-w"
            alt="Hunger Games Krillion reveal"
            caption="When something lands — tier, points, any bonus crumbs."
          />
        </section>

        <section className="mt-12">
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>
            What the prompts care about
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Places that aren’t only District 12. Jobs beyond “tribute.” Arena bits, weapons, symbols,
            a little media history. If your first instinct is the movie poster quote, good — now
            name the thing sitting two shelves over.
          </p>
          <ArticleShot
            src="/screenshots/hg-miss.webp?v=1-w"
            alt="Hunger Games Krillion miss screen"
            caption="Missed or passed. Zero for the round. Next prompt still waiting."
          />
        </section>

        <section className="mt-12">
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>
            Advice that isn’t a spoiler dump
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Prefer a specific place or role over a vague “arena.” Keep books and films straight when
            they disagree. And if the clock is eating you, Pass — blank bravado scores the same as a
            miss.
          </p>
          <ArticleShot
            src="/screenshots/hg-results.webp?v=1-w"
            alt="Hunger Games Krillion results"
            caption="Final board — score, rank, what each round did."
          />
        </section>

        <section className="mt-12">
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>FAQ</h3>
          <div className="mt-4 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#1a0c0e]/80 px-5 py-4 open:border-rose-400/30"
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
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>If you want more</h3>
          <p className={`${bodyFont.className} mt-3 text-sm text-slate-400`}>
            <Link href="/movies-krillion" className="text-rose-300 hover:underline">
              Movies Krillion
            </Link>
            {' · '}
            <Link href="/stranger-things-krillion" className="text-rose-300 hover:underline">
              Stranger Things
            </Link>
            {' · '}
            <Link href="/fortnite-krillion" className="text-rose-300 hover:underline">
              Fortnite
            </Link>
            {' · '}
            <Link href="/history-krillion" className="text-rose-300 hover:underline">
              History
            </Link>
            {' · '}
            <Link href="/daily-challenge" className="text-rose-300 hover:underline">
              Daily Dive
            </Link>
          </p>
        </section>
      </div>
    </article>
  );
}
