import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HistoryDiveGame from '@/components/history/HistoryDiveGame';
import HistorySeoArticle, { HISTORY_FAQ_ITEMS } from '@/components/history/HistorySeoArticle';
import { getHistoryPack, toHistoryPublicPack } from '@/lib/dive/history';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/history-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'History Krillion – Play the History Trivia Rarity Game Online',
  description:
    'Play History Krillion, a history-themed rare-answer challenge. Name empires, battles, figures and eras — uncommon correct answers score higher across seven rounds.',
  keywords: [
    'History Krillion',
    'History Krillion game',
    'history trivia game',
    'history quiz online',
    'empire rare answer game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'History Krillion – Play the History Trivia Rarity Game Online',
    description:
      'Play History Krillion, a history-themed rare-answer challenge across empires, battles, figures, and eras.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'History Krillion – Play the History Trivia Rarity Game Online',
    description: 'Think beyond the textbook. Discover rare chronicles on KrillionPro.',
  },
};

export default function HistoryKrillionPage() {
  const initialPack = toHistoryPublicPack(getHistoryPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HISTORY_FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />
      <main className="flex-1">
        <HistoryDiveGame initialPack={initialPack} />
        <HistorySeoArticle />
      </main>
      <Footer />
    </div>
  );
}
