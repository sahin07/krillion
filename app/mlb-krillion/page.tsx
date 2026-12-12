import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BaseballDiveGame from '@/components/baseball/BaseballDiveGame';
import MlbSeoArticle, { MLB_FAQ_ITEMS } from '@/components/mlb/MlbSeoArticle';
import { getBaseballPack, toBaseballPublicPack } from '@/lib/dive/baseball';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/mlb-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'MLB Krillion – Play the MLB Trivia Rarity Game Online',
  description:
    'Play MLB Krillion, a fan-made MLB-style rare-answer challenge. Name teams, players, positions and stadiums — uncommon correct answers score higher. Not affiliated with MLB.',
  keywords: [
    'MLB Krillion',
    'MLB Krillion game',
    'MLB trivia game',
    'MLB quiz online',
    'baseball rare answer game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'MLB Krillion – Play the MLB Trivia Rarity Game Online',
    description:
      'Fan-made MLB-style rare-answer challenge — seven rounds of teams, players, positions, and stadiums.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MLB Krillion – Fan-Made MLB Trivia Rarity Game',
    description: 'Think rarer. Find uncommon baseball answers on KrillionPro. Not affiliated with MLB.',
  },
};

export default function MlbKrillionPage() {
  const initialPack = toBaseballPublicPack(getBaseballPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: MLB_FAQ_ITEMS.map((item) => ({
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
        <BaseballDiveGame
          initialPack={initialPack}
          chrome={{
            playId: 'mlb-play',
            activeId: 'mlb',
            title: 'Play MLB Krillion',
            description:
              'Think like a baseball expert. Find rarer MLB-style answers. Seven rounds — uncommon correct answers score higher. Fan-made — not affiliated with MLB.',
            lobbyKicker: 'MLB CHALLENGE',
            lobbyHeadline: 'THINK RARER. GO DEEPER',
            lobbyBody:
              'Teams. Players. Positions. Rules. Stadiums. Seven rounds — uncommon valid answers score more. Same pack as Baseball Krillion.',
            footerNote:
              'Fan-made MLB-style rare-answer mode — not affiliated with MLB or any club. Play on',
          }}
        />
        <MlbSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
