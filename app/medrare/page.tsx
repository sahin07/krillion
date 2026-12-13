import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { bodyFont, pixelFont } from '@/lib/fonts';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/medrare';

export const metadata: Metadata = {
  title: 'Medrare – When Medical Answers Get Weirdly Specific | KrillionPro',
  description:
    'Medrare is our nickname for medical rare-answer play on KrillionPro. Why the first textbook term loses points, what “clinical but uncommon” looks like, and where to jump into Medical Krillion.',
  keywords: [
    'medrare',
    'medrare krillion',
    'medrare meaning',
    'medical rare answers',
    'medical krillion',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}${PAGE_PATH}`,
    siteName: SITE_CONFIG.name,
    title: 'Medrare – Medical answers that aren’t the first flashcard',
    description:
      'Medrare = medical knowledge with a rarity twist. Play it on Medical Krillion — free, browser, no clinical advice.',
  },
};

const FAQS = [
  {
    q: 'What does Medrare mean?',
    a: 'It’s a KrillionPro nickname: medical knowledge scored for rarity. The live game is Medical Krillion — type a valid clinical answer, and the less obvious (still correct) ones score higher.',
  },
  {
    q: 'Is Medrare its own app?',
    a: 'No. Same site, same rules. Medrare is the nickname; Medical Krillion is the seven-round dive you actually play.',
  },
  {
    q: 'Do I need medical school for this?',
    a: 'Nope. You need a valid answer the bank knows. Invented Latin gets zero. Being a doctor is not a requirement.',
  },
  {
    q: 'Is any of this medical advice?',
    a: 'Absolutely not. Recreational trivia only — not diagnosis, treatment, or study material for exams.',
  },
  {
    q: 'I searched Medrare. Where do I click?',
    a: 'Go straight to Medical Krillion. If you’re new to the scoring idea, skim How to play Krillion first.',
  },
] as const;

export default function MedrarePage() {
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
        eyebrow="Medical nickname"
        title="Medrare"
        lead="Someone mashed “medical” and “rare” into one word. On KrillionPro that nickname points at one real game: Medical Krillion — clinical vocab where the boringly famous answer is rarely the best score."
        parent={{ href: '/guides', label: 'Guides' }}
      >
        <p className={`${bodyFont.className} text-base leading-relaxed text-slate-300`}>
          If you landed here from a search box, you’re not looking for a hospital product. You’re
          looking for the version of trivia where <em>femur</em> might be right and still mid-tier,
          while a quieter bone or instrument actually moves the meter.
        </p>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            The trap: first-year flashcards
          </h2>
          <p className="mt-3">
            Medical prompts tempt you toward the word every lecture opens with. That word is often
            accepted. It just doesn’t sink you. Medrare play is the habit of asking, “What’s still
            true that nobody types in the first two seconds?”
          </p>
          <p className="mt-3">
            Examples of the mindset (not today’s answers — we don’t dump those):
          </p>
          <ul className="mt-4 space-y-3">
            <li className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3">
              <p className="font-semibold text-teal-200">Anatomy</p>
              <p className="mt-1.5 text-sm text-slate-400">
                Famous structure = safe. Neighboring structure with a longer name = often deeper.
              </p>
            </li>
            <li className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3">
              <p className="font-semibold text-teal-200">Tools</p>
              <p className="mt-1.5 text-sm text-slate-400">
                Everyone knows the scalpel. The bank may also love the awkward instrument you only
                saw once in a diagram.
              </p>
            </li>
            <li className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3">
              <p className="font-semibold text-teal-200">Drug talk</p>
              <p className="mt-1.5 text-sm text-slate-400">
                Brand everyone ads = crowded. Class name or quieter cousin = sometimes the better hit.
              </p>
            </li>
          </ul>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            What actually scores
          </h2>
          <p className="mt-3">
            Medical Krillion uses a curated bank, not a chatbot inventing grades. Wrong is zero.
            Right-but-common is low. Right-and-unusual climbs. Streaks and rare bonuses show up when
            you string those deeper hits together. Clock is tight — you still have to commit.
          </p>
        </section>

        <section className="rounded-2xl border border-teal-400/30 bg-teal-500/10 p-5">
          <p className={`${pixelFont.className} text-[8px] tracking-wider text-teal-300`}>
            PLAY THE REAL MODE
          </p>
          <p className="mt-2 text-sm sm:text-base">
            Medrare isn’t a second product. Hit{' '}
            <Link href="/medical-krillion" className="font-semibold text-white hover:underline">
              Medical Krillion
            </Link>{' '}
            for seven rounds. Warm up on{' '}
            <Link href="/science-krillion" className="font-semibold text-cyan-300 hover:underline">
              Science Krillion
            </Link>{' '}
            or the{' '}
            <Link href="/daily-challenge" className="font-semibold text-cyan-300 hover:underline">
              Daily Dive
            </Link>{' '}
            if you want the same rarity habit without the lab coat theme.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/medical-krillion"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-2xl border-2 border-teal-200/60 bg-gradient-to-r from-[#0f766e] via-[#0e7490] to-[#3730a3] px-6 py-2.5 text-sm font-bold text-white`}
            >
              Open Medical Krillion
            </Link>
            <Link
              href="/what-is-too-clever-in-krillion"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 bg-black/40 px-6 py-2.5 text-sm font-bold text-slate-100`}
            >
              Too Clever guide
            </Link>
          </div>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>Quick FAQ</h2>
          <div className="mt-4 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#07122b]/80 px-5 py-4 open:border-teal-400/30"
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
          Trivia only. Nothing on this page is medical advice.
        </p>
      </GuideShell>
    </>
  );
}
