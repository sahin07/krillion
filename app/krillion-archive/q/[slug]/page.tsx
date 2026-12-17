import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  getArchiveQuestionBySlug,
  listArchiveQuestions,
} from '@/lib/archive/catalog';
import { buildArchiveQuestionGuide } from '@/lib/archive/question-guide';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { SITE_CONFIG } from '@/lib/site-data';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return listArchiveQuestions().map((q) => ({ slug: q.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const q = getArchiveQuestionBySlug(slug);
  if (!q) {
    return { title: 'Question not found | Krillion Archive' };
  }
  const guide = buildArchiveQuestionGuide(q);
  const title = `${q.prompt} | Krillion Archive`;
  return {
    title,
    description: guide.metaDescription,
    keywords: [
      'Krillion Archive',
      'Krillion Questions',
      q.categoryLabel,
      q.packTitle,
      'Rare Answer Game',
      q.prompt,
    ],
    alternates: { canonical: `/krillion-archive/q/${q.slug}` },
    openGraph: {
      type: 'article',
      url: `${SITE_CONFIG.url}/krillion-archive/q/${q.slug}`,
      siteName: SITE_CONFIG.name,
      title,
      description: guide.metaDescription,
    },
  };
}

export default async function ArchiveQuestionDetailPage({ params }: Props) {
  const { slug } = await params;
  const q = getArchiveQuestionBySlug(slug);
  if (!q) notFound();

  const guide = buildArchiveQuestionGuide(q);
  const related = listArchiveQuestions()
    .filter((item) => item.category === q.category && item.slug !== q.slug)
    .slice(0, 6);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-[#040816] text-slate-200">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <article className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className={`${bodyFont.className} text-sm text-slate-400`}>
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-cyan-300">
                  KrillionPro
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-600">
                /
              </li>
              <li>
                <Link href="/krillion-archive" className="hover:text-cyan-300">
                  Archive
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-600">
                /
              </li>
              <li className="text-cyan-200">{q.categoryLabel}</li>
            </ol>
          </nav>

          <p
            className={`${pixelFont.className} mt-6 text-[8px] uppercase tracking-[0.18em] text-cyan-300`}
          >
            {q.categoryLabel} · {q.packTitle}
          </p>
          <h1
            className={`${displayFont.className} mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl`}
          >
            {q.prompt}
          </h1>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            This Krillion Archive entry lists the question only. Curated answers, points, and rarity
            tiers are <strong className="text-white">not published</strong> here so play stays fair.
            Below is a prompt-specific strategy guide — still spoiler-free.
          </p>

          <section className="mt-8 rounded-2xl border border-amber-400/35 bg-amber-500/10 p-5">
            <p className={`${pixelFont.className} text-[8px] tracking-wider text-amber-300`}>
              NO RECORDED ANSWERS
            </p>
            <p className={`${bodyFont.className} mt-2 text-sm text-slate-200`}>
              This question has <strong className="text-white">no public answer record</strong> on
              the archive. Open {q.packTitle} to submit your own answer and learn its rarity in play.
            </p>
          </section>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={q.playHref}
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-cyan-300/70 bg-gradient-to-r from-cyan-500 to-blue-900 px-6 py-2.5 text-sm font-bold text-white`}
            >
              Play {q.packTitle}
            </Link>
            <Link
              href="/krillion-archive#browse-questions"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 bg-black/40 px-6 py-2.5 text-sm font-bold text-slate-100`}
            >
              Back to archive
            </Link>
          </div>

          <section aria-labelledby="approach-heading" className="mt-14">
            <h2
              id="approach-heading"
              className={`${displayFont.className} text-2xl font-bold text-white`}
            >
              {guide.approachHeading}
            </h2>
            <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
              {guide.approachParagraphs.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
            </div>
          </section>

          <section aria-labelledby="playbook-heading" className="mt-12">
            <h2
              id="playbook-heading"
              className={`${displayFont.className} text-2xl font-bold text-white`}
            >
              {guide.playbookHeading}
            </h2>
            <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
              {guide.playbookParagraphs.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
            </div>
          </section>

          <section aria-labelledby="rarity-heading" className="mt-12">
            <h2
              id="rarity-heading"
              className={`${displayFont.className} text-2xl font-bold text-white`}
            >
              {guide.rarityHeading}
            </h2>
            <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
              {guide.rarityParagraphs.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
            </div>
          </section>

          <section aria-labelledby="faq-heading" className="mt-12">
            <h2
              id="faq-heading"
              className={`${displayFont.className} text-2xl font-bold text-white`}
            >
              FAQ for this prompt
            </h2>
            <dl className={`${bodyFont.className} mt-6 space-y-6`}>
              {guide.faqs.map((item) => (
                <div key={item.question}>
                  <dt className="text-lg font-semibold text-white">{item.question}</dt>
                  <dd className="mt-2 text-base leading-relaxed text-slate-300">
                    {item.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {related.length > 0 ? (
            <section aria-labelledby="related-heading" className="mt-14">
              <h2
                id="related-heading"
                className={`${displayFont.className} text-2xl font-bold text-white`}
              >
                Related questions
              </h2>
              <p className={`${bodyFont.className} mt-2 text-sm text-slate-400`}>
                Nearby {q.categoryLabel.toLowerCase()} prompts — wording differs, so strategy
                shifts even when the pack is the same.
              </p>
              <ul className="mt-4 space-y-2">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/krillion-archive/q/${item.slug}`}
                      className={`${bodyFont.className} font-semibold text-cyan-300 hover:underline`}
                    >
                      {item.prompt}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </article>
      </main>
      <Footer />
    </div>
  );
}
