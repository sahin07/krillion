import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GridironDiveGame from '@/components/gridiron/GridironDiveGame';
import GridironSeoArticle, { GRIDIRON_FAQ_ITEMS } from '@/components/gridiron/GridironSeoArticle';
import { getGridironPack, toGridironPublicPack } from '@/lib/dive/gridiron';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/gridiron-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Gridiron Krillion – Play the American Football Rarity Game Online',
  description:
    'Play Gridiron Krillion, an American football rare-answer challenge. Name teams, players, positions and stadiums — uncommon correct answers score higher across seven rounds. Fan-made — not affiliated with the NFL.',
  keywords: [
    'Gridiron Krillion',
    'football trivia game',
    'American football quiz',
    'gridiron rare answer game',
    'football rarity challenge',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Gridiron Krillion – Play the American Football Rarity Game Online',
    description:
      'Seven-round American football rare-answer challenge — teams, players, positions, rules, and stadiums.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gridiron Krillion – American Football Rarity Game',
    description: 'Think like a football expert. Find rarer valid answers on KrillionPro.',
  },
};

export default function GridironKrillionPage() {
  const initialPack = toGridironPublicPack(getGridironPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: GRIDIRON_FAQ_ITEMS.map((item) => ({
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
        <GridironDiveGame initialPack={initialPack} />
        <GridironSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
