import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { bodyFont, pixelFont } from '@/lib/fonts';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/opposite-of-krillion';

export const metadata: Metadata = {
  title: 'Opposite of Krillion | Krillion Opposite, Backwards & Noillirk Explained | KrillionPro',
  description:
    'What is the opposite of Krillion? Krillion opposite / opposite Krillion means Reverse scoring: common correct answers win. Same idea as the Krillion backwards game (Noillirk). Play free on KrillionPro.',
  keywords: [
    'opposite of krillion',
    'krillion opposite',
    'opposite krillion',
    'krillion backwards',
    'krillion backwards game',
    'noillirk',
    'reverse krillion',
    'krillion reverse',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}${PAGE_PATH}`,
    siteName: SITE_CONFIG.name,
    title: 'Opposite of Krillion — common answers win',
    description:
      'Krillion opposite flips rarity: crowd-favorite correct answers score most. Play Reverse Krillion / Noillirk free.',
  },
};

const FAQS = [
  {
    q: 'What is the opposite of Krillion?',
    a: 'The opposite of Krillion is Reverse scoring: prompts stay open and many answers can be valid, but popular correct answers score most instead of rare ones. On KrillionPro that mode is Reverse Krillion, also branded Noillirk.',
  },
  {
    q: 'Is “krillion opposite” the same as “opposite Krillion”?',
    a: 'Yes. Krillion opposite, opposite Krillion, and opposite of Krillion all point at the flipped scoreboard — think with the crowd, not against it.',
  },
  {
    q: 'What is the Krillion backwards game?',
    a: 'Noillirk — Krillion spelled backwards. It is the same playable mode as Reverse Krillion: common valid answers lift your altitude; obscure-but-correct picks score low.',
  },
  {
    q: 'Do I play opposite Krillion on a different site?',
    a: 'No. Stay on KrillionPro. Open Reverse Krillion or Noillirk in your browser — no account required.',
  },
  {
    q: 'Should I still play Daily Dive?',
    a: 'Yes, if you want the classic rare-answer shared board. Use opposite mode when you want a warm-up that rewards consensus, then switch back when you want depth.',
  },
] as const;

export default function OppositeOfKrillionPage() {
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
        eyebrow="Scoring flip · SEO guide"
        title="Opposite of Krillion"
        lead="People type “krillion opposite,” “opposite Krillion,” or “Krillion backwards” when they want the mode where the crowd is right. That isn’t a different app — it’s Reverse scoring on KrillionPro."
        parent={{ href: '/guides', label: 'Guides' }}
      >
        <p className={`${bodyFont.className} text-base leading-relaxed text-slate-300`}>
          Classic Krillion pays for uncommon correct answers. The{' '}
          <strong className="text-white">opposite of Krillion</strong> keeps the same open prompts and
          flips the paycheck: the answer almost everyone would type first is the Crowd Hit. Deep cuts
          still count as valid — they just don’t climb the board here.
        </p>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            One idea, three search phrases
          </h2>
          <ul className="mt-4 space-y-3">
            <li className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3">
              <p className="font-semibold text-amber-200">Opposite of Krillion</p>
              <p className="mt-1.5 text-sm text-slate-400">
                Rarity inverted — consensus correct answers score most.
              </p>
            </li>
            <li className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3">
              <p className="font-semibold text-amber-200">Krillion opposite / opposite Krillion</p>
              <p className="mt-1.5 text-sm text-slate-400">
                Same mode, shorter phrasing. Still Reverse / Noillirk on this site.
              </p>
            </li>
            <li className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3">
              <p className="font-semibold text-amber-200">Krillion backwards</p>
              <p className="mt-1.5 text-sm text-slate-400">
                Literally <em>Noillirk</em> — Krillion spelled backwards. Playable brand for the flip.
              </p>
            </li>
          </ul>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            How the flip feels in a round
          </h2>
          <p className="mt-3">
            You still get a prompt, a short timer, and one submit. Wrong answers are still wrong. The
            only change is the tier ladder: Crowd Hit and Popular sit on top; Niche and Lonely sit near
            the floor. If you chase “one in a krillion” energy here, you’ll finish with a polite
            altitude and a bruised ego — by design.
          </p>
          <p className="mt-3">
            Warm tip: say the first valid thing out loud, then type it. On opposite mode, that instinct
            is the strategy.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Where to play it
          </h2>
          <p className="mt-3">
            Two routes, one ruleset. Pick whichever name you searched for:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>
              <Link href="/reverse-krillion" className="font-semibold text-amber-300 hover:underline">
                Reverse Krillion
              </Link>{' '}
              — the plain English “opposite” label
            </li>
            <li>
              <Link href="/noillirk" className="font-semibold text-amber-300 hover:underline">
                Noillirk
              </Link>{' '}
              — the backwards spelling brand
            </li>
            <li>
              <Link href="/unlimited-krillion" className="font-semibold text-cyan-300 hover:underline">
                Unlimited Krillion
              </Link>{' '}
              — classic rare-answer practice when you’re done flipping
            </li>
            <li>
              <Link href="/how-to-play-krillion" className="font-semibold text-cyan-300 hover:underline">
                How to play Krillion
              </Link>{' '}
              — rarity rules for the non-opposite modes
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/reverse-krillion"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-2xl border-2 border-amber-300/60 bg-gradient-to-r from-amber-500 via-orange-600 to-rose-800 px-6 py-2.5 text-sm font-bold text-white`}
            >
              Play opposite (Reverse)
            </Link>
            <Link
              href="/noillirk"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 bg-black/40 px-6 py-2.5 text-sm font-bold text-slate-100`}
            >
              Play Noillirk
            </Link>
          </div>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>FAQ</h2>
          <div className="mt-4 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#07122b]/80 px-5 py-4 open:border-amber-400/30"
              >
                <summary className="cursor-pointer list-none font-semibold text-white">
                  {item.q}
                </summary>
                <p className={`${bodyFont.className} mt-3 text-sm text-slate-300`}>{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </GuideShell>
    </>
  );
}
