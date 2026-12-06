import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { FN_CONFIG } from '@/lib/dive/fortnite';

const TIERS = [
  { name: 'Common Drop', pts: '10', note: 'Whatever the lobby screams first' },
  { name: 'Uncommon Find', pts: '20', note: 'Clever, still crowded' },
  { name: 'Rare Loot', pts: '40', note: 'You had to think once' },
  { name: 'Epic Discovery', pts: '60', note: 'Quieter — and +10 rare bonus' },
  { name: 'Legendary Dig', pts: '80', note: 'Niche island knowledge · +15' },
  { name: 'Mythic Victory', pts: '100', note: 'Almost nobody’s first keystrokes · +20' },
] as const;

const FAQS = [
  {
    q: 'What is Fortnite Krillion?',
    a: 'A fan-made rare-answer dive on KrillionPro about island knowledge — weapons, POIs, modes, mobility. Type answers; uncommon correct ones score more. Not an Epic product.',
  },
  {
    q: 'How long is a run?',
    a: `Seven prompts, ${FN_CONFIG.promptSeconds} seconds each. Pass if you’re stuck; zero for that round, keep going.`,
  },
  {
    q: 'Do your tiers match Fortnite’s loot rarities?',
    a: 'No. Common Drop → Mythic Victory are our scoring labels only. They are not the game’s official rarity colors.',
  },
  {
    q: 'Is this affiliated with Epic Games?',
    a: 'No. Independent trivia. No official logos or character art. Fortnite® belongs to its owners.',
  },
  {
    q: 'Is it free?',
    a: 'Yes — browser, no account needed for the core challenge.',
  },
] as const;

export const FORTNITE_FAQ_ITEMS = FAQS;

export default function FortniteSeoArticle() {
  return (
    <article
      aria-labelledby="fn-seo-heading"
      className="border-t border-sky-400/25 bg-[#050b14] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-sky-300 sm:text-[9px]`}
        >
          Fan-made island dive · {FN_CONFIG.lastVerified} bank check
        </p>
        <h2
          id="fn-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          Fortnite Krillion is not a hot-drop contest
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          You already know the loud answers. This mode is for the quieter ones that are still true —
          classic POIs, awkward mobility items, playlist names that aren’t just “solo.” Seven
          rounds. Typed answers. Points for rarity, not for screaming first.
        </p>
        <p
          className={`${bodyFont.className} mt-4 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-50`}
        >
          Fan-made on KrillionPro. Not affiliated with Epic Games. No official logos or character
          art.
        </p>
        <p className="mt-5 flex flex-wrap gap-3">
          <a
            href="#fn-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-sky-300/70 bg-gradient-to-r from-sky-300 via-indigo-500 to-violet-800 px-6 py-2.5 text-sm font-bold text-slate-950`}
          >
            Jump back to play
          </a>
          <a
            href="#fn-how"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-sky-300/50`}
          >
            Rules in plain English
          </a>
        </p>

        <section id="fn-how" className="mt-12 scroll-mt-24">
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>
            The loop (45 seconds, then decide)
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Read the prompt. Type something the island would recognize. Submit before the clock dies,
            or Pass and take the zero. After seven rounds you get a rank — Bus Rookie up through
            Mythic Victor — based on how deep those hits went, not how sweaty your build fights are.
          </p>
          <ArticleShot
            src="/screenshots/fn-prompt.webp?v=1-w"
            alt="Fortnite Krillion prompt with timer and answer field"
            caption="Round counter, question, timer, Pass / Submit — the whole playable surface."
          />
        </section>

        <section className="mt-12">
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>
            What “rarity” means here
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            The bank is curated. Misspellings get some mercy via aliases; made-up nonsense does not.
            Hitting a deep tier can add a rare bonus; chaining hits adds streak crumbs. Official
            Fortnite loot colors are irrelevant — we named our own ladder:
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-sky-400/20 bg-[#0c1424]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-sky-300">{t.pts}</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/fn-reveal.webp?v=1-w"
            alt="Fortnite Krillion reveal with tier and points"
            caption="A landed hit — tier name, points, bonuses if you earned them."
          />
        </section>

        <section className="mt-12">
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>
            Prompts wander the whole island
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            One round might ask for a weapon type. The next wants a named location that isn’t Tilted
            for the thousandth time. Modes, mobility toys, Battle Pass language, match culture —
            evergreen stuff where possible, so we’re not chasing every weekly patch note.
          </p>
          <ArticleShot
            src="/screenshots/fn-miss.webp?v=1-w"
            alt="Fortnite Krillion miss / pass screen"
            caption="Pass or whiff? Zero for the round. The dive continues."
          />
        </section>

        <section className="mt-12">
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tiny habits that help
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            If the first word in your head is also the trailer’s favorite word, spend three seconds
            looking for a cousin. Systems beat celebrity skins. Older map names still count when the
            bank says so. And if you’re blanking, Pass — empty heroics help nobody.
          </p>
          <ArticleShot
            src="/screenshots/fn-results.webp?v=1-w"
            alt="Fortnite Krillion results with rank"
            caption="End screen — score, rank, rundown of what landed."
          />
        </section>

        <section className="mt-12">
          <h3 className={`${displayFont.className} text-2xl font-bold text-white`}>FAQ</h3>
          <div className="mt-4 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#07122b]/80 px-5 py-4 open:border-sky-400/30"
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
            <Link href="/brawl-stars-krillion" className="text-sky-300 hover:underline">
              Brawl Stars
            </Link>
            {' · '}
            <Link href="/minecraft-krillion-game" className="text-sky-300 hover:underline">
              Minecraft
            </Link>
            {' · '}
            <Link href="/hunger-games-krillion" className="text-sky-300 hover:underline">
              Hunger Games
            </Link>
            {' · '}
            <Link href="/unlimited-krillion" className="text-sky-300 hover:underline">
              Unlimited
            </Link>
            {' · '}
            <Link href="/daily-challenge" className="text-sky-300 hover:underline">
              Daily Dive
            </Link>
          </p>
        </section>
      </div>
    </article>
  );
}
