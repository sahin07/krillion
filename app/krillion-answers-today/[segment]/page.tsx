import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnswersDayView from '@/components/krillion-answers-seo/AnswersDayView';
import AnswersPromptChildView from '@/components/krillion-answers-seo/AnswersPromptChildView';
import AnswersArchiveView from '@/components/krillion-answers-seo/AnswersArchiveView';
import {
  findPromptBySlug,
  loadAnswersArchive,
  loadAnswersDay,
  loadLatestAnswersDay,
} from '@/lib/krillion-answers-seo/catalog';
import { previousUtcDate } from '@/lib/krillion-answers-seo/format';
import { buildAnswersSeoJsonLdGraph } from '@/lib/krillion-answers-seo/jsonld';
import {
  buildAnswersPromptSeoMetadata,
  buildAnswersSeoMetadata,
} from '@/lib/krillion-answers-seo/seo';
import { SITE_CONFIG } from '@/lib/site-data';
import {
  answersArchivePath,
  parseAnswersSeoSegment,
} from '@/lib/krillion-answers-seo/urls';

type PageProps = {
  params: Promise<{ segment: string }>;
};

/** Resolve day/prompt JSON at request time (avoids stale static-path worker crashes in dev). */
export const dynamic = 'force-dynamic';


export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { segment } = await params;
  const parsed = parseAnswersSeoSegment(segment);
  const latest = loadLatestAnswersDay();

  if (parsed.kind === 'archive') {
    return {
      title: `Krillion Answers Archive | ${SITE_CONFIG.name}`,
      description:
        'Browse past Krillion Daily Dive answer sheets by UTC date — cheat sheets, search, and per-prompt breakdowns.',
      alternates: { canonical: answersArchivePath() },
      robots: { index: true, follow: true },
    };
  }

  if (parsed.kind === 'yesterday') {
    if (!latest) return { title: 'Yesterday’s Krillion Answers' };
    const yDate = previousUtcDate(latest.date);
    const day = loadAnswersDay(yDate);
    if (!day) {
      return {
        title: `Yesterday’s Krillion Answers | ${SITE_CONFIG.name}`,
        robots: { index: false, follow: true },
      };
    }
    return buildAnswersSeoMetadata(day, 'day');
  }

  if (parsed.kind === 'day' && parsed.date) {
    const day = loadAnswersDay(parsed.date);
    if (!day) return { title: 'Krillion Answers', robots: { index: false } };
    return buildAnswersSeoMetadata(day, 'day');
  }

  if (parsed.kind === 'prompt' && parsed.date && parsed.promptSlug) {
    const day = loadAnswersDay(parsed.date);
    const prompt = day ? findPromptBySlug(day, parsed.promptSlug) : null;
    if (!day || !prompt) {
      return { title: 'Krillion Prompt Answers', robots: { index: false } };
    }
    return buildAnswersPromptSeoMetadata(day, prompt);
  }

  return { title: 'Krillion Answers' };
}

export default async function KrillionAnswersSegmentPage({ params }: PageProps) {
  const { segment } = await params;
  const parsed = parseAnswersSeoSegment(segment);
  const latest = loadLatestAnswersDay();
  const archive = loadAnswersArchive();

  if (parsed.kind === 'archive') {
    return (
      <div className="flex min-h-screen w-full max-w-[100vw] flex-col overflow-x-hidden">
        <Header />
        <AnswersArchiveView items={archive} latest={latest} />
        <Footer />
      </div>
    );
  }

  if (parsed.kind === 'yesterday') {
    if (!latest) notFound();
    const yDate = previousUtcDate(latest.date);
    const day = loadAnswersDay(yDate);
    if (!day) notFound();
    const jsonLd = buildAnswersSeoJsonLdGraph(day, 'day');
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="flex min-h-screen w-full max-w-[100vw] flex-col overflow-x-hidden">
          <Header />
          <AnswersDayView
            day={day}
            railFrom={latest}
            railActive="yesterday"
            archive={archive}
          />
          <Footer />
        </div>
      </>
    );
  }

  if (parsed.kind === 'day' && parsed.date) {
    const day = loadAnswersDay(parsed.date);
    if (!day) notFound();
    const jsonLd = buildAnswersSeoJsonLdGraph(day, 'day');
    const isYesterday =
      latest && parsed.date === previousUtcDate(latest.date);
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="flex min-h-screen w-full max-w-[100vw] flex-col overflow-x-hidden">
          <Header />
          <AnswersDayView
            day={day}
            railFrom={latest ?? day}
            railActive={
              isYesterday
                ? 'yesterday'
                : latest && day.date === latest.date
                  ? 'today'
                  : { day: day.date }
            }
            archive={archive}
          />
          <Footer />
        </div>
      </>
    );
  }

  if (parsed.kind === 'prompt' && parsed.date && parsed.promptSlug) {
    const day = loadAnswersDay(parsed.date);
    const prompt = day ? findPromptBySlug(day, parsed.promptSlug) : null;
    if (!day || !prompt) notFound();
    return (
      <div className="flex min-h-screen w-full max-w-[100vw] flex-col overflow-x-hidden">
        <Header />
        <AnswersPromptChildView day={day} prompt={prompt} />
        <Footer />
      </div>
    );
  }

  notFound();
}
