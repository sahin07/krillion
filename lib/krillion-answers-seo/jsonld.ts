import { SITE_CONFIG } from '@/lib/site-data';
import type { AnswersDiveDay } from './types';
import { buildAnswersSeoFaqs } from './faq';
import { formatLongDate } from './format';
import {
  answersDayPath,
  answersPromptPath,
  answersTodayPath,
} from './urls';
import {
  buildAnswersSeoDescription,
  buildAnswersSeoSocialTitle,
  type AnswersSeoPageKind,
} from './seo';

type JsonLd = Record<string, unknown>;

function absolute(path: string): string {
  return `${SITE_CONFIG.url}${path}`;
}

export function buildAnswersCollectionPageJsonLd(
  day: AnswersDiveDay,
  kind: AnswersSeoPageKind = 'today'
): JsonLd {
  const path = kind === 'today' ? answersTodayPath() : answersDayPath(day.date);
  return {
    '@type': 'CollectionPage',
    '@id': `${absolute(path)}#collection`,
    url: absolute(path),
    name: buildAnswersSeoSocialTitle(day),
    description: buildAnswersSeoDescription(day),
    isPartOf: { '@type': 'WebSite', name: SITE_CONFIG.name, url: SITE_CONFIG.url },
    about: {
      '@type': 'Thing',
      name: `Krillion Dive #${day.diveNumber}`,
    },
  };
}

export function buildAnswersArticleJsonLd(
  day: AnswersDiveDay,
  kind: AnswersSeoPageKind = 'today'
): JsonLd {
  const path = kind === 'today' ? answersTodayPath() : answersDayPath(day.date);
  return {
    '@type': 'Article',
    '@id': `${absolute(path)}#article`,
    headline: buildAnswersSeoSocialTitle(day),
    description: buildAnswersSeoDescription(day),
    datePublished: day.updatedAt,
    dateModified: day.updatedAt,
    mainEntityOfPage: absolute(path),
    author: { '@type': 'Organization', name: SITE_CONFIG.name, url: SITE_CONFIG.url },
    publisher: { '@type': 'Organization', name: SITE_CONFIG.name, url: SITE_CONFIG.url },
    articleSection: 'Krillion Answers',
    about: `Krillion answers for ${formatLongDate(day.date)} (Dive #${day.diveNumber})`,
  };
}

export function buildAnswersBreadcrumbJsonLd(
  day: AnswersDiveDay,
  kind: AnswersSeoPageKind = 'today'
): JsonLd {
  const path = kind === 'today' ? answersTodayPath() : answersDayPath(day.date);
  const items = [
    { name: 'Home', path: '/' },
    { name: 'Krillion Answers Today', path: answersTodayPath() },
  ];

  if (kind === 'day') {
    items.push({ name: formatLongDate(day.date), path });
  }

  return {
    '@type': 'BreadcrumbList',
    '@id': `${absolute(path)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

export function buildAnswersItemListJsonLd(day: AnswersDiveDay): JsonLd {
  return {
    '@type': 'ItemList',
    '@id': `${absolute(answersTodayPath())}#prompts`,
    name: `Dive #${day.diveNumber} prompts`,
    numberOfItems: day.prompts.length,
    itemListElement: day.prompts.map((prompt) => ({
      '@type': 'ListItem',
      position: prompt.index,
      name: prompt.prompt,
      url: absolute(answersPromptPath(day.date, prompt.slug)),
    })),
  };
}

export function buildAnswersFaqPageJsonLd(day: AnswersDiveDay): JsonLd {
  const faqs = buildAnswersSeoFaqs(day);
  return {
    '@type': 'FAQPage',
    '@id': `${absolute(answersTodayPath())}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/** All five JSON-LD nodes for the SEO answers page `<script type="application/ld+json">`. */
export function buildAnswersSeoJsonLdGraph(
  day: AnswersDiveDay,
  kind: AnswersSeoPageKind = 'today'
): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildAnswersCollectionPageJsonLd(day, kind),
      buildAnswersArticleJsonLd(day, kind),
      buildAnswersBreadcrumbJsonLd(day, kind),
      buildAnswersItemListJsonLd(day),
      buildAnswersFaqPageJsonLd(day),
    ],
  };
}
