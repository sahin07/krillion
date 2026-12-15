import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { bodyFont, pixelFont } from '@/lib/fonts';

export const metadata: Metadata = {
  title: 'Krillion Guides | Scoring Tips & Fair Play | KrillionPro',
  description:
    'KrillionPro guides: Too Clever scoring tips, how rarity works, and hints for today’s dive — never spoilers.',
  keywords: [
    'krillion guides',
    'one in a krillion',
    'krillion too clever',
    'krillion answers today',
    'krillion answers',
    'krillion scoring tips',
  ],
  alternates: { canonical: '/guides' },
};

const CARDS = [
  {
    href: '/how-to-play-krillion',
    title: 'How to play Krillion',
    body: 'Dedicated rules guide — steps, rarity tiers, modes, and tips for rarer valid answers.',
  },
  {
    href: '/what-is-a-krillion',
    title: 'What is a Krillion?',
    body: 'Long explainer — made-up number meaning, real -illion names, krill pun, and how the game works on KrillionPro.',
  },
  {
    href: '/one-in-a-krillion',
    title: 'One in a Krillion (play)',
    body: 'Playable rare-answer dive — seven signals, streak bonuses, final rarity rank.',
  },
  {
    href: '/what-is-too-clever-in-krillion',
    title: 'What is Too Clever in Krillion?',
    body: 'Meaning of the Too Clever tier, why clever-but-common answers stall depth, and how to dig rarer.',
  },
  {
    href: '/guides/answers-today',
    title: 'Answers today (hints only)',
    body: 'How today’s Daily Dive works — scoring, clock, fair-play hints. No answer spoilers.',
  },
  {
    href: '/krillion-answers',
    title: 'Krillion answers hub',
    body: 'Catch-all anti-spoiler hub for “krillion answers” searches — links to hints, play, archive.',
  },
  {
    href: '/krillion-variants',
    title: 'Krillion variants',
    body: 'Family tree of themed modes and -illion nicknames — Mineillion, Pokekrillion, Cosmillion, and more.',
  },
  {
    href: '/is-krillion-ai',
    title: 'Is Krillion AI?',
    body: 'Trust FAQ — curated banks and fair judging, not a chatbot inventing today’s answers.',
  },
  {
    href: '/i-am-one-in-a-krillion',
    title: 'I am one in a krillion',
    body: 'Brand story for the rarest tier, the catchphrase, and the playable mode.',
  },
  {
    href: '/curryillion',
    title: 'Curryillion',
    body: 'Playable curry rarity challenge — Indian, Thai, Japanese, and global dishes. Think spicy, answer differently.',
  },
  {
    href: '/footbillion',
    title: 'Footbillion',
    body: 'Playful sports-flavoured Krillion spelling — soft SEO landing into Gridiron / Soccer / Sports hub.',
  },
  {
    href: '/kegillion',
    title: 'Kegillion',
    body: 'Playful drink-flavoured Krillion spelling — soft SEO landing into Daily Dive / Food Krillion.',
  },
  {
    href: '/fortnite-krillion',
    title: 'Fortnite Krillion',
    body: 'Playable seven-round island rarity dive — weapons, POIs, modes. Fan-made; not affiliated with Epic.',
  },
  {
    href: '/hunger-games-krillion',
    title: 'Hunger Games Krillion',
    body: 'Playable seven-round arena rarity dive — districts, roles, symbols. Fan-made; not affiliated with the franchise.',
  },
  {
    href: '/medrare',
    title: 'Medrare',
    body: 'Nickname for medical rare-answer play — flashcard traps, then jump into Medical Krillion.',
  },
  {
    href: '/mineillion',
    title: 'Mineillion',
    body: 'Mineillion-branded Minecraft rarity adventure — 7×45s playable sibling of Minecraft Krillion.',
  },
  {
    href: '/pokekrillion',
    title: 'Pokekrillion',
    body: 'Nickname for Pokémon rare-answer play — starter-dex traps, then jump into Pokémon Krillion.',
  },
  {
    href: '/ocean-quahog',
    title: 'Ocean Quahog',
    body: 'Real long-lived clam + why the name fits “go deeper than shark” play. No spoilers.',
  },
  {
    href: '/opposite-of-krillion',
    title: 'Opposite of Krillion',
    body: 'Krillion opposite / backwards explained — Reverse & Noillirk where common answers win.',
  },
  {
    href: '/christmas-krillion',
    title: 'Christmas Krillion',
    body: 'Playable holiday rare-answer dive — food, carols, traditions, winter customs.',
  },
  {
    href: '/baseball-krillion',
    title: 'Baseball Krillion',
    body: 'Playable diamond rare-answer dive — teams, players, positions, rules, stadiums.',
  },
  {
    href: '/krillion-archive',
    title: 'Krillion Archive',
    body: 'Browse Daily Dive dates and themed questions — no answer dumps.',
  },
] as const;

export default function GuidesIndexPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-[#040816] text-slate-200">
        <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <p className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-cyan-300 sm:text-[9px]`}>
            Help · Fair play
          </p>
          <h1
            className={`${pixelFont.className} mt-3 text-[clamp(1.3rem,4vw,2.4rem)] leading-tight text-white [text-shadow:4px_0_0_#7c3aed,-3px_0_0_#22d3ee,0_0_28px_rgba(167,139,250,0.35)]`}
          >
            Krillion guides
          </h1>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Short reads on scoring and today’s dive — tips only, never a dump of answers.
          </p>

          <ul className="mt-10 space-y-4">
            {CARDS.map((card) => (
              <li key={card.href}>
                <Link
                  href={card.href}
                  className="block rounded-2xl border border-white/10 bg-[#07122b]/85 p-5 transition-colors hover:border-cyan-400/40"
                >
                  <h2 className={`${pixelFont.className} text-sm leading-snug text-white sm:text-base`}>
                    {card.title}
                  </h2>
                  <p className={`${bodyFont.className} mt-2 text-sm text-slate-400`}>{card.body}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
}
