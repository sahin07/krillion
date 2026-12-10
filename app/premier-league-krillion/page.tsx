import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PremierLeagueDiveGame from '@/components/premier-league/PremierLeagueDiveGame';
import PremierLeagueSeoArticle, {
  PREMIER_LEAGUE_FAQ_ITEMS,
} from '@/components/premier-league/PremierLeagueSeoArticle';
import {
  getPremierLeaguePack,
  toPremierLeaguePublicPack,
} from '@/lib/dive/premier-league';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/premier-league-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Premier League Krillion – Play the Football Rarity Game',
  description:
    'Play Premier League Krillion, a seven-round football rarity challenge. Test your knowledge of clubs, players, stadiums, managers, records, and Premier League history.',
  keywords: [
    'Premier League Krillion',
    'Premier League Quiz',
    'Football Trivia Game',
    'Premier League Questions',
    'Football Rarity Game',
    'Soccer Challenge',
    'premier league trivia',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Premier League Krillion – Play the Football Rarity Game',
    description:
      'Seven-round football rarity challenge — clubs, players, stadiums, managers, records, and history. Fan-made on KrillionPro.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Premier League Krillion – Football Rarity Game',
    description: 'Enter the Premier League. Find the rare answer. Free on KrillionPro.',
  },
};

export default function PremierLeagueKrillionPage() {
  const initialPack = toPremierLeaguePublicPack(getPremierLeaguePack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: PREMIER_LEAGUE_FAQ_ITEMS.map((item) => ({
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
        <PremierLeagueDiveGame initialPack={initialPack} />
        <PremierLeagueSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
