import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SoccerDiveGame from '@/components/soccer/SoccerDiveGame';
import SoccerSeoArticle, { SOCCER_FAQ_ITEMS } from '@/components/soccer/SoccerSeoArticle';
import { getSoccerPack, toSoccerPublicPack } from '@/lib/dive/soccer';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/soccer-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Soccer Krillion – Play the Soccer / Football Rarity Game Online',
  description:
    'Play Soccer Krillion, a soccer rare-answer challenge. Name clubs, players, positions and stadiums — uncommon correct answers score higher across seven rounds. Fan-made — not affiliated with FIFA or any club.',
  keywords: [
    'Soccer Krillion',
    'football trivia game',
    'soccer quiz',
    'soccer rare answer game',
    'football rarity challenge',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Soccer Krillion – Play the Soccer / Football Rarity Game Online',
    description:
      'Seven-round soccer rare-answer challenge — clubs, players, positions, tactics, and stadiums.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Soccer Krillion – Soccer / Football Rarity Game',
    description: 'Think like a football expert. Find rarer valid answers on KrillionPro.',
  },
};

export default function SoccerKrillionPage() {
  const initialPack = toSoccerPublicPack(getSoccerPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SOCCER_FAQ_ITEMS.map((item) => ({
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
        <SoccerDiveGame initialPack={initialPack} />
        <SoccerSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
