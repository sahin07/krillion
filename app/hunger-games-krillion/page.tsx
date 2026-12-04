import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HungerGamesDiveGame from '@/components/hunger-games/HungerGamesDiveGame';
import HungerGamesSeoArticle, {
  HUNGER_GAMES_FAQ_ITEMS,
} from '@/components/hunger-games/HungerGamesSeoArticle';
import { getHungerGamesPack, toHungerGamesPublicPack } from '@/lib/dive/hunger-games';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/hunger-games-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Hunger Games Krillion – Play the Arena Rarity Game Online',
  description:
    'Play Hunger Games Krillion, a seven-round rare-answer challenge about districts, roles, arenas, and symbols. Uncommon valid answers score more. Fan-made — not affiliated with the franchise.',
  keywords: [
    'hunger games krillion',
    'hunger games krillion game',
    'krillion hunger games',
    'hunger games trivia',
    'hunger games rare answer',
    'hunger games quiz online',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Hunger Games Krillion – Play the Arena Rarity Game Online',
    description:
      'Fan-inspired Hunger Games rare-answer challenge — seven rounds of districts, roles, and arenas.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hunger Games Krillion – Arena Rarity Game',
    description: 'Enter the arena. Find the rarest valid answer. Fan-made on KrillionPro.',
  },
};

export default function HungerGamesKrillionPage() {
  const initialPack = toHungerGamesPublicPack(getHungerGamesPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HUNGER_GAMES_FAQ_ITEMS.map((item) => ({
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
        <HungerGamesDiveGame initialPack={initialPack} />
        <HungerGamesSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
