import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SoccerDiveGame from '@/components/soccer/SoccerDiveGame';
import LaLigaSeoArticle, { LA_LIGA_FAQ_ITEMS } from '@/components/la-liga/LaLigaSeoArticle';
import { getSoccerPack, toSoccerPublicPack } from '@/lib/dive/soccer';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/la-liga-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'La Liga Krillion – Play the La Liga Trivia Rarity Game Online',
  description:
    'Play La Liga Krillion, a fan-made La Liga–style rare-answer challenge. Name clubs, players, positions and stadiums — uncommon correct answers score higher. Not affiliated with LaLiga.',
  keywords: [
    'La Liga Krillion',
    'La Liga Krillion game',
    'La Liga trivia game',
    'La Liga quiz online',
    'Spanish football rare answer game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'La Liga Krillion – Play the La Liga Trivia Rarity Game Online',
    description:
      'Fan-made La Liga–style rare-answer challenge — seven rounds of clubs, players, positions, and stadiums.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'La Liga Krillion – Fan-Made La Liga Trivia Rarity Game',
    description:
      'Think rarer. Find uncommon football answers on KrillionPro. Not affiliated with LaLiga.',
  },
};

export default function LaLigaKrillionPage() {
  const initialPack = toSoccerPublicPack(getSoccerPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: LA_LIGA_FAQ_ITEMS.map((item) => ({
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
        <SoccerDiveGame
          initialPack={initialPack}
          chrome={{
            playId: 'laliga-play',
            activeId: 'la-liga',
            title: 'Play La Liga Krillion',
            description:
              'Think like a football expert. Find rarer La Liga–style answers. Seven rounds — uncommon correct answers score higher. Fan-made — not affiliated with LaLiga.',
            lobbyKicker: 'LA LIGA CHALLENGE',
            lobbyHeadline: 'THINK RARER. GO DEEPER',
            lobbyBody:
              'Clubs. Players. Positions. Tactics. Stadiums. Seven rounds — uncommon accepted kicks earn more. Same pack as Soccer Krillion.',
            footerNote:
              'Fan-made La Liga–style rare-answer mode — not affiliated with LaLiga or any club. Play on',
          }}
        />
        <LaLigaSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
