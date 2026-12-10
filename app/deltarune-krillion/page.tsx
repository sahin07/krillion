import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DeltaruneDiveGame from '@/components/deltarune/DeltaruneDiveGame';
import DeltaruneSeoArticle, {
  DELTARUNE_FAQ_ITEMS,
} from '@/components/deltarune/DeltaruneSeoArticle';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/deltarune-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Deltarune Krillion – Play the Deltarune Trivia Game',
  description:
    'Play Deltarune Krillion, a seven-round RPG rarity challenge. Test your knowledge of characters, Dark Worlds, items, enemies, and mysteries.',
  keywords: [
    'Deltarune Krillion',
    'Deltarune Quiz',
    'Deltarune Trivia',
    'Deltarune Characters Quiz',
    'Deltarune Game Challenge',
    'Deltarune Questions',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Deltarune Krillion – Play the Deltarune Trivia Game',
    description:
      'Seven-round RPG rarity challenge — characters, Dark Worlds, items, enemies, and mysteries. Unofficial fan-made on KrillionPro.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Deltarune Krillion – Deltarune Trivia Game',
    description: 'Enter the Dark World. Discover the rare answer. Free on KrillionPro.',
  },
};

export default function DeltaruneKrillionPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: DELTARUNE_FAQ_ITEMS.map((item) => ({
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
        <DeltaruneDiveGame />
        <DeltaruneSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
