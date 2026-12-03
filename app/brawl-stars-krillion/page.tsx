import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BrawlStarsDiveGame from '@/components/brawl-stars/BrawlStarsDiveGame';
import BrawlStarsSeoArticle, {
  BRAWL_STARS_FAQ_ITEMS,
} from '@/components/brawl-stars/BrawlStarsSeoArticle';
import { getBrawlStarsPack, toBrawlStarsPublicPack } from '@/lib/dive/brawl-stars';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/brawl-stars-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Brawl Stars Krillion – Play the Brawler Trivia Game Online',
  description:
    'Play Brawl Stars Krillion, an exciting seven-round rarity challenge. Test your knowledge of brawlers, abilities, game modes, maps, and more to discover rare answers. Fan-made — not affiliated with Supercell.',
  keywords: [
    'Brawl Stars Krillion',
    'Brawl Stars Quiz',
    'Brawl Stars Trivia Game',
    'Brawler Guessing Game',
    'Brawl Stars Challenge',
    'Brawler Rarity Game',
    'Brawl Stars Characters Quiz',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Brawl Stars Krillion – Play the Brawler Trivia Game Online',
    description:
      'Fan-inspired Brawl Stars rare-answer challenge — seven rounds of brawlers, modes, and maps.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Brawl Stars Krillion – Brawler Rarity Game',
    description: 'Think like a Brawler. Find the rarest valid answer. Fan-made on KrillionPro.',
  },
};

export default function BrawlStarsKrillionPage() {
  const initialPack = toBrawlStarsPublicPack(getBrawlStarsPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: BRAWL_STARS_FAQ_ITEMS.map((item) => ({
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
        <BrawlStarsDiveGame initialPack={initialPack} />
        <BrawlStarsSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
