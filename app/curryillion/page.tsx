import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CurryillionDiveGame from '@/components/curryillion/CurryillionDiveGame';
import CurryillionSeoArticle, {
  CURRYILLION_FAQ_ITEMS,
} from '@/components/curryillion/CurryillionSeoArticle';
import { getCurryillionPack, toCurryillionPublicPack } from '@/lib/dive/curryillion';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/curryillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Curryillion – Play the Ultimate Curry Food Game',
  description:
    'Play Curryillion, the ultimate curry rarity challenge. Discover Indian curries, global curry dishes, spices, ingredients, and unusual food answers.',
  keywords: [
    'Curryillion',
    'Curry Game',
    'Curry Quiz',
    'Indian Curry Game',
    'Curry Food Challenge',
    'Curry Trivia',
    'curry rarity game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Curryillion – Play the Ultimate Curry Food Game',
    description:
      'Think spicy. Answer differently. Seven curry rounds — Indian, Asian, and global rarity.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Curryillion – Curry Rarity Challenge',
    description: 'Find the rare curry answer. Free on KrillionPro.',
  },
};

export default function CurryillionPage() {
  const initialPack = toCurryillionPublicPack(getCurryillionPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CURRYILLION_FAQ_ITEMS.map((item) => ({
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
        <CurryillionDiveGame initialPack={initialPack} />
        <CurryillionSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
