import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChampionsLeagueDiveGame from '@/components/champions-league/ChampionsLeagueDiveGame';
import ChampionsLeagueSeoArticle, {
  CHAMPIONS_LEAGUE_FAQ_ITEMS,
} from '@/components/champions-league/ChampionsLeagueSeoArticle';
import {
  getChampionsLeaguePack,
  toChampionsLeaguePublicPack,
} from '@/lib/dive/champions-league';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/champions-league-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Champions League Krillion – Play the European Rarity Game',
  description:
    'Play Champions League Krillion, a seven-round European football rarity challenge. Test your knowledge of winners, finals, legends, managers, formats, records, and Champions League history.',
  keywords: [
    'Champions League Krillion',
    'Champions League Quiz',
    'European Football Trivia',
    'UEFA Champions League Questions',
    'Football Rarity Game',
    'Soccer Challenge',
    'champions league trivia',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Champions League Krillion – Play the European Rarity Game',
    description:
      'Seven-round European football rarity challenge — winners, finals, legends, managers, formats, records, and history. Fan-made on KrillionPro.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Champions League Krillion – European Rarity Game',
    description: "Enter Europe's biggest nights. Find the rare answer. Free on KrillionPro.",
  },
};

export default function ChampionsLeagueKrillionPage() {
  const initialPack = toChampionsLeaguePublicPack(getChampionsLeaguePack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CHAMPIONS_LEAGUE_FAQ_ITEMS.map((item) => ({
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
        <ChampionsLeagueDiveGame initialPack={initialPack} />
        <ChampionsLeagueSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
