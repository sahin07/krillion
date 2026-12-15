import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MineillionDiveGame from '@/components/mineillion/MineillionDiveGame';
import MineillionSeoArticle, {
  MINEILLION_FAQ_ITEMS,
} from '@/components/mineillion/MineillionSeoArticle';
import { getMineillionPack, toMineillionPublicPack } from '@/lib/dive/mineillion';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/mineillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Mineillion – Play the Minecraft Rarity Game Online',
  description:
    'Play Mineillion, the Minecraft rarity challenge! Name blocks, mobs, items, biomes, and structures. Find uncommon answers, earn rarity points, and become a Mineillion Legend.',
  keywords: [
    'Mineillion',
    'mineillion',
    'mineillion krillion',
    'minellion',
    'Minecraft Quiz',
    'Minecraft Trivia Game',
    'Minecraft Challenge',
    'Minecraft Rarity Game',
    'Minecraft Knowledge Game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Mineillion – Play the Minecraft Rarity Game Online',
    description:
      'Fan-inspired Mineillion adventure — seven rounds of rare Minecraft answers. Not affiliated with Mojang or Microsoft.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mineillion – Minecraft Rarity Challenge',
    description: 'Mine deeper. Think rarer. Become a Mineillion Legend. Fan-made on KrillionPro.',
  },
};

export default function MineillionPage() {
  const initialPack = toMineillionPublicPack(getMineillionPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: MINEILLION_FAQ_ITEMS.map((item) => ({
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
        <MineillionDiveGame initialPack={initialPack} />
        <MineillionSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
