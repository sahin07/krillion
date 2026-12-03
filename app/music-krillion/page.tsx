import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MusicDiveGame from '@/components/music/MusicDiveGame';
import MusicSeoArticle, { MUSIC_FAQ_ITEMS } from '@/components/music/MusicSeoArticle';
import { getMusicPack, toMusicPublicPack } from '@/lib/dive/music';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/music-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Music Krillion – Play the Music Trivia Rarity Game Online',
  description:
    'Play Music Krillion, a music-themed rare-answer challenge. Name instruments, genres, composers and theory terms — uncommon correct answers score higher across seven rounds.',
  keywords: [
    'Music Krillion',
    'Music Krillion game',
    'music trivia game',
    'music quiz online',
    'composer rare answer game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Music Krillion – Play the Music Trivia Rarity Game Online',
    description:
      'Play Music Krillion, a music-themed rare-answer challenge across instruments, genres, composers, and theory.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Music Krillion – Play the Music Trivia Rarity Game Online',
    description: 'Think beyond the chart. Discover rare grooves on KrillionPro.',
  },
};

export default function MusicKrillionPage() {
  const initialPack = toMusicPublicPack(getMusicPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: MUSIC_FAQ_ITEMS.map((item) => ({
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
        <MusicDiveGame initialPack={initialPack} />
        <MusicSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
