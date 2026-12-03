import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NflDiveGame from '@/components/nfl/NflDiveGame';
import NflSeoArticle, { NFL_FAQ_ITEMS } from '@/components/nfl/NflSeoArticle';
import { getGridironPack, toGridironPublicPack } from '@/lib/dive/gridiron';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/nfl-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'NFL Krillion – Play the NFL Trivia Rarity Game Online',
  description:
    'Play NFL Krillion, a fan-made NFL-style rare-answer challenge. Name teams, players, positions and stadiums — uncommon correct answers score higher. Not affiliated with the NFL.',
  keywords: [
    'NFL Krillion',
    'NFL Krillion game',
    'NFL trivia game',
    'NFL quiz online',
    'football rare answer game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'NFL Krillion – Play the NFL Trivia Rarity Game Online',
    description:
      'Fan-made NFL-style rare-answer challenge — seven rounds of teams, players, positions, and stadiums.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NFL Krillion – Fan-Made NFL Trivia Rarity Game',
    description: 'Think rarer. Find uncommon football answers on KrillionPro. Not affiliated with the NFL.',
  },
};

export default function NflKrillionPage() {
  const initialPack = toGridironPublicPack(getGridironPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: NFL_FAQ_ITEMS.map((item) => ({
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
        <NflDiveGame initialPack={initialPack} />
        <NflSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
