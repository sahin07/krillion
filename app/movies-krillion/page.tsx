import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MoviesDiveGame from '@/components/movies/MoviesDiveGame';
import MoviesSeoArticle, { MOVIES_FAQ_ITEMS } from '@/components/movies/MoviesSeoArticle';
import { getMoviesPack, toMoviesPublicPack } from '@/lib/dive/movies';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/movies-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Movies Krillion – Play the Movie Trivia Rarity Game Online',
  description:
    'Play Movies Krillion, a film-themed rare-answer challenge. Name directors, landmark films, genres and craft terms — uncommon correct answers score higher across seven rounds.',
  keywords: [
    'Movies Krillion',
    'Movies Krillion game',
    'movie trivia game',
    'film quiz online',
    'cinema rare answer game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Movies Krillion – Play the Movie Trivia Rarity Game Online',
    description:
      'Play Movies Krillion, a film-themed rare-answer challenge across directors, classics, genres, and craft.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Movies Krillion – Play the Movie Trivia Rarity Game Online',
    description: 'Think beyond the blockbuster. Discover rare cinema cuts on KrillionPro.',
  },
};

export default function MoviesKrillionPage() {
  const initialPack = toMoviesPublicPack(getMoviesPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: MOVIES_FAQ_ITEMS.map((item) => ({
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
        <MoviesDiveGame initialPack={initialPack} />
        <MoviesSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
