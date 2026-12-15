import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { bodyFont, pixelFont } from '@/lib/fonts';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/krillion-variants';

export const metadata: Metadata = {
  title: 'Krillion Variants – Themed Modes & Nicknames | KrillionPro',
  description:
    'Krillion variants on KrillionPro: Daily Dive, Unlimited, Reverse/Noillirk, themed packs (Minecraft, Pokémon, Marvel, Christmas, Baseball…), and nickname pages like Mineillion, Pokekrillion, Cosmillion, and Medrare. Play free in the browser.',
  keywords: [
    'krillion variants',
    'krillion variant games',
    'variant daily game',
    'variant marvel krillion',
    'krillion themed modes',
    'mineillion',
    'pokekrillion',
    'cosmillion',
    'medrare',
    'krillion games list',
    'games like krillion variants',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}${PAGE_PATH}`,
    siteName: SITE_CONFIG.name,
    title: 'Krillion variants — themed modes & nicknames',
    description:
      'Directory of KrillionPro variants: core dives, -illion nicknames, and themed rare-answer packs.',
  },
};

const FAQS = [
  {
    q: 'What are Krillion variants?',
    a: 'Variants are themed or nicknamed rare-answer modes in the same family as Krillion: open prompts, many valid answers, uncommon correct picks score more. On KrillionPro that includes Daily Dive, Unlimited, Reverse, and subject packs like Minecraft or Pokémon.',
  },
  {
    q: 'Is Mineillion / Pokekrillion a Krillion variant?',
    a: 'Yes. Mineillion is the Mineillion-branded Minecraft rarity adventure (sibling of Minecraft Krillion). Pokekrillion still explains Pokémon Krillion — same rarity craft, themed banks.',
  },
  {
    q: 'How is this different from Categories or Games?',
    a: 'Games is a flat play directory. Categories groups packs by subject. Variants is the “family tree” page: core rules, nickname mashups, and themed modes people search as Krillion variants.',
  },
  {
    q: 'Are external Minellion or PokeKrillion sites the same as KrillionPro?',
    a: 'No. Other sites run their own dailies. KrillionPro is independent — our Minecraft and Pokémon modes live at /minecraft-krillion-game and /pokemon-krillion.',
  },
  {
    q: 'Where do I start?',
    a: 'New to rarity scoring? Play Daily Dive or read How to play. Want a theme? Pick Minecraft, Pokémon, Christmas, Baseball, or browse Categories.',
  },
] as const;

type VariantCard = { href: string; title: string; body: string };

const CORE: VariantCard[] = [
  {
    href: '/daily-challenge',
    title: 'Daily Dive',
    body: 'Shared rare-answer set each UTC day — the core competitive loop.',
  },
  {
    href: '/unlimited-krillion',
    title: 'Unlimited Krillion',
    body: 'Free endless / infinite practice — pick packs, dive again anytime.',
  },
  {
    href: '/one-in-a-krillion',
    title: 'One in a Krillion',
    body: 'Short rare-hunt mode named after the top scoring band.',
  },
  {
    href: '/reverse-krillion',
    title: 'Reverse / Noillirk',
    body: 'The opposite variant — common correct answers score most.',
  },
];

const NICKNAMES: VariantCard[] = [
  {
    href: '/mineillion',
    title: 'Mineillion',
    body: 'Mineillion-branded Minecraft rarity adventure — playable 7×45s sibling of Minecraft Krillion.',
  },
  {
    href: '/pokekrillion',
    title: 'Pokekrillion',
    body: 'Pokémon × Krillion nickname → play Pokémon Krillion.',
  },
  {
    href: '/cosmillion',
    title: 'Cosmillion',
    body: 'Space / Moonshot multi-fit rarity — playable on KrillionPro.',
  },
  {
    href: '/medrare',
    title: 'Medrare',
    body: 'Medical × rare nickname → Medical Krillion.',
  },
  {
    href: '/curryillion',
    title: 'Curryillion',
    body: 'Playable curry rarity mode — Indian-led global curry pack with spice & dish prompts.',
  },
  {
    href: '/footbillion',
    title: 'Footbillion',
    body: 'Football-flavored -illion guide → sports packs.',
  },
  {
    href: '/kegillion',
    title: 'Kegillion',
    body: 'Another -illion mash page in the KrillionPro guide set.',
  },
  {
    href: '/ocean-quahog',
    title: 'Ocean Quahog',
    body: 'Deep-ocean culture explainer for “go rarer than shark” play.',
  },
];

const THEMED: VariantCard[] = [
  {
    href: '/minecraft-krillion-game',
    title: 'Minecraft Krillion',
    body: 'Blocky rare-answer dive — fan-made, not affiliated with Mojang.',
  },
  {
    href: '/pokemon-krillion',
    title: 'Pokémon Krillion',
    body: 'Pokémon-themed rarity — fan-made, not affiliated with Nintendo.',
  },
  {
    href: '/christmas-krillion',
    title: 'Christmas Krillion',
    body: 'Seasonal festive bank — food, carols, traditions.',
  },
  {
    href: '/baseball-krillion',
    title: 'Baseball Krillion',
    body: 'Diamond bank — teams, players, rules, stadiums.',
  },
  {
    href: '/fortnite-krillion',
    title: 'Fortnite Krillion',
    body: 'Island rarity — weapons, POIs, modes. Fan-made.',
  },
  {
    href: '/hunger-games-krillion',
    title: 'Hunger Games Krillion',
    body: 'Arena rarity — districts, roles, symbols. Fan-made.',
  },
  {
    href: '/deltarune-krillion',
    title: 'Deltarune Krillion',
    body: 'Dark World RPG rarity — characters, locations, lore. Fan-made.',
  },
  {
    href: '/variant-marvel-krillion',
    title: 'Marvel Krillion',
    body: 'variant marvel krillion — heroes, villains, powers, multiverse. Fan-made.',
  },
  {
    href: '/variant-daily-game',
    title: 'Variant Daily Game',
    body: 'One new rare-answer question every day — one attempt, streaks, UTC reset.',
  },
  {
    href: '/ufc-krillion',
    title: 'UFC Krillion',
    body: 'MMA rarity pack — fan-made sports theme.',
  },
  {
    href: '/geography-krillion',
    title: 'Geography Krillion',
    body: 'Places rare-answer mode — go quieter than the capital everyone names.',
  },
];

function CardGrid({ items }: { items: VariantCard[] }) {
  return (
    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="block h-full rounded-2xl border border-white/10 bg-[#07122b]/70 px-4 py-3 transition-colors hover:border-cyan-400/40 hover:bg-[#0a1a3a]"
          >
            <p className="font-semibold text-white">{item.title}</p>
            <p className={`${bodyFont.className} mt-1.5 text-sm leading-relaxed text-slate-400`}>
              {item.body}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function KrillionVariantsPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <GuideShell
        eyebrow="Variants hub"
        title="Krillion variants"
        lead="People search “Krillion variants” when they want the family tree: the core rare-answer loop, the opposite mode, themed packs, and the -illion nicknames (Mineillion, Pokekrillion, Cosmillion…) that point at those packs. This hub lists KrillionPro’s own variants — not a dump of every third-party daily on the internet."
        parent={{ href: '/guides', label: 'Guides' }}
      >
        <p className={`${bodyFont.className} text-base leading-relaxed text-slate-300`}>
          Looking for external lookalikes? See{' '}
          <Link href="/games-like-krillion" className="font-semibold text-cyan-300 hover:underline">
            Games like Krillion
          </Link>
          . Want packs by subject? Open{' '}
          <Link href="/krillion-categories" className="font-semibold text-cyan-300 hover:underline">
            Categories
          </Link>
          . Want every playable link flat? Use the{' '}
          <Link href="/games" className="font-semibold text-cyan-300 hover:underline">
            Games hub
          </Link>
          .
        </p>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Core variants
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            Same rarity idea, different job: shared daily, endless practice, rare hunt, or scoring flip.
          </p>
          <CardGrid items={CORE} />
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Nickname & -illion pages
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            Search mashes that land on explainers, then jump into the real playable mode.
          </p>
          <CardGrid items={NICKNAMES} />
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Themed playable packs
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            Fan themes carry trademark disclaimers on their own pages. Original seasonal and sports
            banks are ours.
          </p>
          <CardGrid items={THEMED} />
        </section>

        <section className="rounded-2xl border border-cyan-400/30 bg-cyan-500/10 p-5">
          <p className={`${pixelFont.className} text-[8px] tracking-wider text-cyan-300`}>
            HOW VARIANT SCORING WORKS
          </p>
          <p className="mt-2 text-sm sm:text-base">
            Most KrillionPro variants keep the rare-answer rule: valid answers score; uncommon valid
            answers score more. Reverse / Noillirk flips it. Timers and tier names change by pack —
            the craft of skipping the crowd answer stays the same. Tips:{' '}
            <Link href="/what-is-too-clever-in-krillion" className="font-semibold text-white hover:underline">
              Too Clever
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>Quick FAQ</h2>
          <div className="mt-4 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#07122b]/80 px-5 py-4 open:border-cyan-400/30"
              >
                <summary className="cursor-pointer list-none font-semibold text-white">
                  {item.q}
                </summary>
                <p className={`${bodyFont.className} mt-3 text-sm text-slate-300`}>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <p className={`${bodyFont.className} text-sm text-slate-500`}>
          KrillionPro is independent. Fan-made themes are not affiliated with the trademark owners
          named on each game page.
        </p>
      </GuideShell>
    </>
  );
}
