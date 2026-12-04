import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import UnlimitedDiveGame from '@/components/dive/UnlimitedDiveGame';
import UnlimitedSeoArticle, { UNLIMITED_FAQ_ITEMS } from '@/components/dive/UnlimitedSeoArticle';

export const metadata: Metadata = {
  title: 'Unlimited Krillion Free · Endless Krillion Practice | KrillionPro',
  description:
    'Play Unlimited Krillion free online — also called Krillion Unlimited, infinite Krillion, or Krillion endless practice. Six prompts, twenty seconds each. No account. Rare answers sink deeper. Dive again anytime on KrillionPro.',
  keywords: [
    'unlimited krillion',
    'krillion unlimited',
    'krillion unlimited game',
    'krillion unlimited free',
    'infinite krillion',
    'krillion endless',
    'krillion but endless',
    'krillion free',
    'krillion practice',
  ],
  alternates: {
    canonical: '/unlimited-krillion',
  },
};

export default function UnlimitedKrillionPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: UNLIMITED_FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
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
        <UnlimitedDiveGame />
        <UnlimitedSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
