import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SportsDiveGame from '@/components/sports/SportsDiveGame';
import NbaSeoArticle, { NBA_FAQ_ITEMS } from '@/components/nba/NbaSeoArticle';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/nba-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'NBA Krillion – Play the NBA Trivia Rarity Game Online',
  description:
    'Play NBA Krillion, a fan-made NBA-style rare-answer basketball challenge. Seven prompts, 25 seconds each — uncommon correct answers score higher. Not affiliated with the NBA.',
  keywords: [
    'NBA Krillion',
    'NBA Krillion game',
    'nba krillion',
    'krillion nba',
    'NBA trivia game',
    'NBA quiz online',
    'basketball rare answer game',
    'sports krillion',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'NBA Krillion – Play the NBA Trivia Rarity Game Online',
    description:
      'Fan-made NBA-style rare-answer basketball challenge — seven rounds of franchises, players, awards, and arenas.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NBA Krillion – Fan-Made NBA Trivia Rarity Game',
    description:
      'Think rarer. Find uncommon basketball answers on KrillionPro. Not affiliated with the NBA.',
  },
};

export default function NbaKrillionPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: NBA_FAQ_ITEMS.map((item) => ({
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
        <SportsDiveGame />
        <NbaSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
