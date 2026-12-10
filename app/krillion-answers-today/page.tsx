import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnswersDayView from '@/components/krillion-answers-seo/AnswersDayView';
import { bodyFont } from '@/lib/fonts';
import {
  loadAnswersArchive,
  loadLatestAnswersDay,
} from '@/lib/krillion-answers-seo/catalog';
import { buildAnswersSeoJsonLdGraph } from '@/lib/krillion-answers-seo/jsonld';
import { buildAnswersSeoMetadata } from '@/lib/krillion-answers-seo/seo';

export function generateMetadata(): Metadata {
  const day = loadLatestAnswersDay();
  if (!day) {
    return {
      title: 'Krillion Answers Today | KrillionPro',
      robots: { index: false, follow: true },
    };
  }
  return buildAnswersSeoMetadata(day, 'today');
}

export default function KrillionAnswersTodayPage() {
  const day = loadLatestAnswersDay();

  if (!day) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 bg-[#040816] px-4 py-16 text-slate-300">
          <p className={bodyFont.className}>No dive data loaded yet.</p>
        </main>
        <Footer />
      </div>
    );
  }

  const jsonLd = buildAnswersSeoJsonLdGraph(day, 'today');
  const archive = loadAnswersArchive();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex min-h-screen w-full max-w-[100vw] flex-col overflow-x-hidden">
        <Header />
        <AnswersDayView day={day} railActive="today" archive={archive} />
        <Footer />
      </div>
    </>
  );
}
