import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StarillionDiveGame from '@/components/starillion/StarillionDiveGame';
import StarillionSeoArticle, {
  STARILLION_FAQ_ITEMS,
} from '@/components/starillion/StarillionSeoArticle';
import { getStarillionPack, toStarillionPublicPack } from '@/lib/dive/starillion';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/starillion-brawl-stars';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Starillion – Play the Brawl Stars Rarity Challenge Online',
  description:
    'Play Starillion, a seven-round Brawl Stars rarity challenge. Hunt uncommon valid answers about brawlers, modes, maps, and gadgets. Fan-made — not affiliated with Supercell.',
  keywords: [
    'Starillion',
    'Starillion Brawl Stars',
    'Brawl Stars rarity challenge',
    'Brawl Stars quiz',
    'Brawler trivia game',
    'Starillion game',
    'Brawl Stars rare answers',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Starillion – Brawl Stars Rarity Challenge',
    description:
      'Fan-inspired Starillion arena — seven rounds of rare Brawl Stars answers. Not affiliated with Supercell.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Starillion – Brawl Stars Rarity Challenge',
    description: 'Think beyond the obvious. Find the rarest valid answer. Fan-made on KrillionPro.',
  },
};

export default function StarillionBrawlStarsPage() {
  const initialPack = toStarillionPublicPack(getStarillionPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: STARILLION_FAQ_ITEMS.map((item) => ({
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
        <StarillionDiveGame initialPack={initialPack} />
        <StarillionSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
