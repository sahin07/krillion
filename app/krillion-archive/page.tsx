import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ArchiveDailyList from '@/components/archive/ArchiveDailyList';
import ArchiveQuestionBrowser from '@/components/archive/ArchiveQuestionBrowser';
import {
  ARCHIVE_CATEGORIES,
  FEATURED_ARCHIVE_MODES,
  listArchiveQuestions,
} from '@/lib/archive/catalog';
import { DAILY_ARCHIVE_DAYS, listDailyArchiveItems } from '@/lib/dive/daily';
import {
  loadAnswersArchive,
  loadLatestAnswersDay,
} from '@/lib/krillion-answers-seo/catalog';
import {
  answersArchivePath,
  answersDayPath,
  answersTodayPath,
} from '@/lib/krillion-answers-seo/urls';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/krillion-archive';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Krillion Archive – Explore Rare Answers, Questions & Games',
  description:
    'Explore the Krillion Archive, a collection of game questions, recorded answers, rare discoveries, and gameplay resources. Browse challenges and explore interesting answers.',
  keywords: [
    'Krillion Archive',
    'Krillion Questions',
    'Krillion Answers',
    'Krillion Game Archive',
    'Rare Answer Game',
    'Krillion Game Questions',
    'Krillion Game Guide',
    'Krillion Question Database',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Krillion Archive – Explore Rare Answers, Questions & Games',
    description:
      'Browse Daily Dive dates and themed question prompts. Anti-spoiler: answer lists stay in play.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Krillion Archive – Explore Rare Answers, Questions & Games',
    description: 'Every question has a story. Every answer has a rarity — discover both in play.',
  },
};

const FAQS = [
  {
    q: 'What is the Krillion Archive?',
    a: 'A searchable collection of Daily Dive dates and themed game questions related to rare-answer play on KrillionPro. It helps you browse challenges and jump into the right mode.',
  },
  {
    q: 'Can I search for specific questions?',
    a: 'Yes. Use the question search and category filters on this page, or filter Daily Dive entries by date and title.',
  },
  {
    q: 'Does the archive show rare answers?',
    a: 'No answer dumps. Rarity is earned in play. Detail pages never list curated answers, points, or tiers — open the linked game to discover rarity yourself.',
  },
  {
    q: 'Are all answers verified?',
    a: 'The archive does not publish answer records. Accepted answers live only inside each game’s curated bank and are judged when you submit during play.',
  },
  {
    q: 'Can I submit an answer?',
    a: 'Not through the archive. Submit answers inside the playable modes (Daily Dive, themed packs, Unlimited, and others).',
  },
  {
    q: 'Why are today’s Daily Dive prompts missing from the question list?',
    a: 'Rotating daily packs are excluded from the public question catalog so we never spoil the shared daily. Browse daily dates instead and play Daily Dive.',
  },
] as const;

const MORE_GAMES = [
  { href: '/one-in-a-krillion', label: 'One in a Krillion' },
  { href: '/krillion-animal', label: 'Animal Krillion' },
  { href: '/wordplay-krillion', label: 'Wordplay Krillion' },
  { href: '/science-krillion', label: 'Science Krillion' },
  { href: '/medical-krillion', label: 'Medical Krillion' },
  { href: '/great-ape-krillion', label: 'Great Ape Krillion' },
  { href: '/farflung', label: 'Farflung' },
  { href: '/wonderhop', label: 'WonderHop' },
  { href: '/gridiron-krillion', label: 'Gridiron Krillion' },
] as const;

export default function KrillionArchivePage() {
  const { today, items } = listDailyArchiveItems(DAILY_ARCHIVE_DAYS);
  const questions = listArchiveQuestions();
  const recentQuestions = questions.slice(0, 8);
  const answersToday = loadLatestAnswersDay();
  const answersArchive = loadAnswersArchive().slice(0, 5);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Krillion Archive daily challenges',
    description: 'Recent Daily Dive archive entries on KrillionPro (metadata only).',
    numberOfItems: items.length,
    itemListElement: items.slice(0, 20).map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `${item.date} — ${item.title}`,
      url: `${SITE_CONFIG.url}/daily-challenge`,
      description: `Daily Dive pack ${item.packId}`,
    })),
  };

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <Header />
      <main className="flex-1 bg-[#040816] text-slate-200">
        {/* Hero */}
        <section className="border-b border-[#67e8f9]/15">
          <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
            <p
              className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-cyan-300 sm:text-[9px]`}
            >
              Krillion Archive · Explore games, questions &amp; discoveries
            </p>
            <h1
              className={`${displayFont.className} mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl`}
            >
              Krillion Archive
            </h1>
            <p
              className={`${pixelFont.className} mt-4 text-[9px] tracking-[0.12em] text-cyan-200/90 sm:text-[10px]`}
            >
              Every question has a story. Every answer has a rarity.
            </p>
            <p
              className={`${bodyFont.className} mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg`}
            >
              Explore the Krillion Archive, your destination for discovering questions, answers,
              rare findings, and interesting challenges from the world of rare-answer games.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#archive-list"
                className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-cyan-300/70 bg-gradient-to-r from-cyan-500 to-blue-900 px-6 py-2.5 text-sm font-bold text-white`}
              >
                Explore Archive
              </a>
              <a
                href="#answers-today"
                className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 bg-black/40 px-6 py-2.5 text-sm font-bold text-slate-100 hover:border-cyan-300/50`}
              >
                Answers Today
              </a>
              <a
                href="#browse-questions"
                className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 bg-black/40 px-6 py-2.5 text-sm font-bold text-slate-100 hover:border-cyan-300/50`}
              >
                Browse Questions
              </a>
            </div>
            <p className={`${bodyFont.className} mt-4 text-sm text-slate-500`}>
              UTC today: {today}. Anti-spoiler: we never publish answer lists here.
            </p>
          </div>
        </section>

        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          {/* Intro */}
          <section aria-labelledby="intro-heading">
            <h2
              id="intro-heading"
              className={`${displayFont.className} text-2xl font-bold text-white sm:text-3xl`}
            >
              Explore the Krillion Question Archive
            </h2>
            <ul
              className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-300`}
            >
              <li>Archived Daily Dive challenges by date (metadata only).</li>
              <li>Themed game questions you can open and play.</li>
              <li>Interesting rare-answer discoveries — earned in play, not dumped here.</li>
              <li>Question categories and topics across Animals, Sports, Science, and more.</li>
              <li>
                Historical daily rows for the last {DAILY_ARCHIVE_DAYS} days (UTC) — prompts stay
                inside the game.
              </li>
            </ul>
            <p className={`${bodyFont.className} mt-4 text-sm text-slate-400`}>
              Looking for fair-play hints only? See{' '}
              <Link href="/guides/answers-today" className="font-semibold text-cyan-300 hover:underline">
                Answers today (hints)
              </Link>
              . For today’s dive sheet and past answer days, use{' '}
              <Link
                href={answersTodayPath()}
                className="font-semibold text-cyan-300 hover:underline"
              >
                Krillion Answers Today
              </Link>{' '}
              below.
            </p>
          </section>

          {/* Krillion Answers Today */}
          <section
            id="answers-today"
            aria-labelledby="answers-today-heading"
            className="mt-14 scroll-mt-24"
          >
            <h2
              id="answers-today-heading"
              className={`${displayFont.className} text-2xl font-bold text-white sm:text-3xl`}
            >
              Krillion Answers Today
            </h2>
            <p className={`${bodyFont.className} mt-3 max-w-2xl text-base text-slate-300`}>
              Jump to today’s Daily Dive answer sheet, browse recent answer days, or open the
              answers hub. Pair with the prompt archive above when you want questions without
              leaving the archive flow.
            </p>

            <div className="mt-8 overflow-hidden rounded-2xl border border-cyan-400/35 bg-[#07101f] shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
              <div className="border-b border-cyan-400/20 bg-gradient-to-r from-cyan-500/15 to-transparent px-5 py-5 sm:px-6">
                <p
                  className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-cyan-300`}
                >
                  Answers product · UTC
                </p>
                {answersToday ? (
                  <>
                    <h3 className={`${displayFont.className} mt-2 text-xl font-bold text-white`}>
                      Dive #{answersToday.diveNumber} · {answersToday.date}
                    </h3>
                    <p className={`${bodyFont.className} mt-2 text-sm text-slate-300`}>
                      {answersToday.totals.promptCount} prompts ·{' '}
                      {answersToday.totals.answersIndexed} answers indexed
                    </p>
                  </>
                ) : (
                  <h3 className={`${displayFont.className} mt-2 text-xl font-bold text-white`}>
                    Krillion Answers Today
                  </h3>
                )}
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href={answersTodayPath()}
                    className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-cyan-300/70 bg-gradient-to-r from-cyan-500 to-blue-900 px-6 py-2.5 text-sm font-bold text-white`}
                  >
                    Open Answers Today →
                  </Link>
                  <Link
                    href={answersArchivePath()}
                    className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-100 hover:border-cyan-300/50`}
                  >
                    Answers archive
                  </Link>
                  <Link
                    href="/krillion-answers"
                    className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-100 hover:border-cyan-300/50`}
                  >
                    Answers hub
                  </Link>
                  <Link
                    href="/guides/answers-today"
                    className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-100 hover:border-cyan-300/50`}
                  >
                    Hints only
                  </Link>
                </div>
              </div>

              {answersArchive.length > 0 ? (
                <div className="px-5 py-5 sm:px-6">
                  <h3 className={`${displayFont.className} text-lg font-bold text-white`}>
                    Recent answer days
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {answersArchive.map((day) => (
                      <li key={day.date}>
                        <Link
                          href={answersDayPath(day.date)}
                          className={`${bodyFont.className} flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-white`}
                        >
                          <span>
                            <span className="font-semibold text-white">{day.date}</span>
                            <span className="ml-2 text-slate-400">Dive #{day.diveNumber}</span>
                          </span>
                          <span className="text-cyan-300/90">
                            {day.promptCount} prompts · {day.answersIndexed} answers
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className={`${bodyFont.className} mt-4 text-sm text-slate-400`}>
                    Full calendar and search live on{' '}
                    <Link
                      href={answersTodayPath()}
                      className="font-semibold text-cyan-300 hover:underline"
                    >
                      Krillion Answers Today
                    </Link>
                    .
                  </p>
                </div>
              ) : null}
            </div>
          </section>

          {/* Search + daily list */}
          <section aria-labelledby="find-heading" className="mt-14">
            <h2
              id="find-heading"
              className={`${displayFont.className} text-2xl font-bold text-white sm:text-3xl`}
            >
              Find a Question or Answer
            </h2>
            <p className={`${bodyFont.className} mt-3 max-w-2xl text-base text-slate-300`}>
              Filter Daily Dive dates below, or jump to the themed question browser. Searching by
              answer text is not supported — that would spoil rarity.
            </p>
            <div className="mt-8">
              <h3 className={`${displayFont.className} text-xl font-bold text-white`}>
                Recently added Daily Dive dates
              </h3>
              <p className={`${bodyFont.className} mt-2 text-sm text-slate-400`}>
                Newest first by default. Each row opens Daily Dive — play to see today’s (or any
                day’s) prompts.
              </p>
              <div className="mt-6">
                <ArchiveDailyList items={items} />
              </div>
            </div>
          </section>

          {/* Categories */}
          <section id="categories" aria-labelledby="categories-heading" className="mt-14 scroll-mt-24">
            <h2
              id="categories-heading"
              className={`${displayFont.className} text-2xl font-bold text-white sm:text-3xl`}
            >
              Browse by categories
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ARCHIVE_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={cat.href}
                    className="flex h-full flex-col rounded-2xl border border-cyan-400/25 bg-[#07101f]/90 p-5 transition-[border-color,transform] hover:-translate-y-0.5 hover:border-cyan-300/55"
                  >
                    <h3 className={`${displayFont.className} text-lg font-bold text-cyan-100`}>
                      {cat.title}
                    </h3>
                    <p className={`${bodyFont.className} mt-2 text-sm leading-relaxed text-slate-300`}>
                      {cat.blurb}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Question browser */}
          <section aria-labelledby="questions-heading" className="mt-14">
            <h2
              id="questions-heading"
              className={`${displayFont.className} text-2xl font-bold text-white sm:text-3xl`}
            >
              Recently added to the archive
            </h2>
            <p className={`${bodyFont.className} mt-3 max-w-2xl text-base text-slate-300`}>
              Themed pack prompts (not Daily Dive). Cards show the question and mode only —{' '}
              <strong className="text-white">no recorded answers</strong> are published on these
              pages yet.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {recentQuestions.map((q) => (
                <li key={q.slug}>
                  <Link
                    href={`/krillion-archive/q/${q.slug}`}
                    className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#07101f]/90 px-4 py-4 hover:border-cyan-300/45"
                  >
                    <p className={`${pixelFont.className} text-[8px] tracking-wide text-cyan-300`}>
                      {q.categoryLabel}
                    </p>
                    <p className={`${bodyFont.className} mt-2 font-semibold text-white`}>{q.prompt}</p>
                    <p className={`${bodyFont.className} mt-2 text-sm text-slate-400`}>
                      {q.packTitle} · No recorded answers shown
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <ArchiveQuestionBrowser questions={questions} />
            </div>
          </section>

          {/* Popular / featured */}
          <section aria-labelledby="popular-heading" className="mt-14">
            <h2
              id="popular-heading"
              className={`${displayFont.className} text-2xl font-bold text-white sm:text-3xl`}
            >
              Popular Questions and Discoveries
            </h2>
            <p className={`${bodyFont.className} mt-3 max-w-2xl text-base text-slate-300`}>
              Featured modes (not view-count analytics). Jump into packs players explore most often
              from our hubs.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURED_ARCHIVE_MODES.map((mode) => (
                <li key={mode.href}>
                  <Link
                    href={mode.href}
                    className="block rounded-2xl border border-white/10 bg-[#07101f]/90 px-4 py-4 hover:border-cyan-300/45"
                  >
                    <p className={`${bodyFont.className} font-semibold text-white`}>{mode.title}</p>
                    <p className={`${bodyFont.className} mt-1 text-sm text-slate-400`}>{mode.note}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* How it works */}
          <section aria-labelledby="how-heading" className="mt-14">
            <h2
              id="how-heading"
              className={`${displayFont.className} text-2xl font-bold text-white sm:text-3xl`}
            >
              How the Krillion Archive Works
            </h2>
            <ol
              className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}
            >
              <li>Browse Daily Dive dates or themed questions by category.</li>
              <li>Open a question detail page or jump straight into the matching game.</li>
              <li>
                Discover answer histories and rarity information <em>inside play</em> — not as a
                public spoiler dump.
              </li>
            </ol>
          </section>

          {/* FAQ */}
          <section aria-labelledby="faq-heading" className="mt-14">
            <h2
              id="faq-heading"
              className={`${displayFont.className} text-2xl font-bold text-white sm:text-3xl`}
            >
              Frequently Asked Questions
            </h2>
            <div className="mt-6 space-y-3">
              {FAQS.map((item) => (
                <details
                  key={item.q}
                  className="rounded-2xl border border-white/10 bg-[#07101f]/90 px-5 py-4 open:border-cyan-400/30"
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

          {/* More games */}
          <section aria-labelledby="more-heading" className="mt-14 pb-6">
            <h2
              id="more-heading"
              className={`${displayFont.className} text-2xl font-bold text-white sm:text-3xl`}
            >
              Explore more games
            </h2>
            <ul className={`${bodyFont.className} mt-4 space-y-2 text-base text-slate-300`}>
              {MORE_GAMES.map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className="font-semibold text-cyan-300 hover:underline">
                    {g.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/krillion-categories" className="font-semibold text-cyan-300 hover:underline">
                  Krillion Categories
                </Link>
              </li>
              <li>
                <Link href="/games" className="font-semibold text-cyan-300 hover:underline">
                  All games
                </Link>
              </li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
