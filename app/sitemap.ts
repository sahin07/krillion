import type { MetadataRoute } from 'next';
import { listArchiveQuestions } from '@/lib/archive/catalog';
import {
  listAnswersDates,
  loadAnswersDay,
} from '@/lib/krillion-answers-seo/catalog';
import {
  answersArchivePath,
  answersDayPath,
  answersPromptPath,
  answersTodayPath,
  answersYesterdayPath,
} from '@/lib/krillion-answers-seo/urls';
import { SITE_CONFIG } from '@/lib/site-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/daily-challenge',
    '/variant-daily-game',
    '/unlimited-krillion',
    '/minecraft-krillion-game',
    '/reverse-krillion',
    '/noillirk',
    '/pokemon-krillion',
    '/sports-krillion',
    '/nba-krillion',
    '/long-shot-krillion',
    '/puffer-party-krillion',
    '/cosmillion',
    '/stranger-things-krillion',
    '/deltarune-krillion',
    '/variant-marvel-krillion',
    '/farflung',
    '/krillion-animal',
    '/zebra-krillion',
    '/wordplay-krillion',
    '/science-krillion',
    '/medical-krillion',
    '/great-ape-krillion',
    '/wonderhop',
    '/geography-krillion',
    '/countries-krillion',
    '/space-krillion',
    '/movies-krillion',
    '/food-krillion',
    '/asian-food-krillion',
    '/east-asian-food-krillion',
    '/east-asian-food-or-drink-krillion',
    '/history-krillion',
    '/music-krillion',
    '/gridiron-krillion',
    '/nfl-krillion',
    '/soccer-krillion',
    '/la-liga-krillion',
    '/premier-league-krillion',
    '/champions-league-krillion',
    '/basketball-krillion',
    '/krillion-categories',
    '/krillion-archive',
    '/how-to-play-krillion',
    '/what-is-a-krillion',
    '/what-is-too-clever-in-krillion',
    '/is-krillion-ai',
    '/i-am-one-in-a-krillion',
    '/curryillion',
    '/footbillion',
    '/kegillion',
    '/plain-game',
    '/doomscrolling-krillion',
    '/unkrillion',
    '/unkrillion-unlimited',
    '/too-clever-krillion',
    '/bible-krillion',
    '/ufc-krillion',
    '/brawl-stars-krillion',
    '/starillion-brawl-stars',
    '/frat-krillion',
    '/fortnite-krillion',
    '/hunger-games-krillion',
    '/medrare',
    '/ocean-quahog',
    '/mineillion',
    '/pokekrillion',
    '/opposite-of-krillion',
    '/christmas-krillion',
    '/baseball-krillion',
    '/mlb-krillion',
    '/games',
    '/games-like-krillion',
    '/one-in-a-krillion',
    '/guides',
    '/guides/answers-today',
    '/krillion-answers',
    answersTodayPath(),
    answersArchivePath(),
    answersYesterdayPath(),
    '/krillion-variants',
    '/leaderboards',
    '/privacy',
    '/terms',
    '/contact',
    '/about',
  ];

  const base = routes.map((route) => ({
    url: `${SITE_CONFIG.url}${route || '/'}`,
    lastModified: new Date(),
    changeFrequency: (route === '' || route === '/krillion-archive' ? 'daily' : 'weekly') as
      | 'daily'
      | 'weekly',
    priority: route === '' ? 1 : route === '/krillion-archive' ? 0.9 : 0.8,
  }));

  const questionEntries = listArchiveQuestions().map((q) => ({
    url: `${SITE_CONFIG.url}/krillion-archive/q/${q.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  const answersDates = listAnswersDates();
  const answersDayEntries = answersDates.map((date) => ({
    url: `${SITE_CONFIG.url}${answersDayPath(date)}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  const answersPromptEntries = answersDates.flatMap((date) => {
    const day = loadAnswersDay(date);
    if (!day) return [];
    return day.prompts.map((prompt) => ({
      url: `${SITE_CONFIG.url}${answersPromptPath(date, prompt.slug)}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));
  });

  return [...base, ...questionEntries, ...answersDayEntries, ...answersPromptEntries];
}
