import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BibleDiveGame from '@/components/bible/BibleDiveGame';
import BibleSeoArticle, { BIBLE_FAQ_ITEMS } from '@/components/bible/BibleSeoArticle';
import { getBiblePack, toBiblePublicPack } from '@/lib/dive/bible';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/bible-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Bible Krillion – Play the Bible Knowledge Game',
  description:
    'Play Bible Krillion, the Bible knowledge rarity challenge! Name biblical people, places, books, events, and stories. Find uncommon answers and earn rare-answer points.',
  keywords: [
    'Bible Krillion',
    'Bible Quiz Game',
    'Bible Trivia Game',
    'Bible Knowledge Challenge',
    'Bible Questions Game',
    'Bible Rarity Game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Bible Krillion – Play the Bible Knowledge Game',
    description:
      'Test your Bible knowledge. Discover rare answers. Seven scripture rounds with rarity scoring.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bible Krillion – Bible Knowledge Game',
    description: 'Seven rounds. Forty-five seconds. Uncommon valid biblical answers score more.',
  },
};

export default function BibleKrillionPage() {
  const initialPack = toBiblePublicPack(getBiblePack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: BIBLE_FAQ_ITEMS.map((item) => ({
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
        <BibleDiveGame initialPack={initialPack} />
        <BibleSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
