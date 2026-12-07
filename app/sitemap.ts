import type { MetadataRoute } from 'next';
import { listArchiveQuestions } from '@/lib/archive/catalog';
import { SITE_CONFIG } from '@/lib/site-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/daily-challenge',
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
    '/farflung',
    '/krillion-animal',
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
    '/history-krillion',
    '/music-krillion',
    '/gridiron-krillion',
    '/nfl-krillion',
    '/soccer-krillion',
    '/basketball-krillion',
    '/krillion-categories',
    '/krillion-archive',
    '/how-to-play-krillion',
    '/what-is-a-krillion',
    '/is-krillion-ai',
    '/i-am-one-in-a-krillion',
    '/curryillion',
    '/footbillion',
    '/kegillion',
    '/plain-game',
    '/doomscrolling-krillion',
    '/unkrillion',
    '/ufc-krillion',
    '/brawl-stars-krillion',
    '/fortnite-krillion',
    '/hunger-games-krillion',
    '/medrare',
    '/ocean-quahog',
    '/mineillion',
    '/pokekrillion',
    '/opposite-of-krillion',
    '/christmas-krillion',
    '/baseball-krillion',
    '/games',
    '/games-like-krillion',
    '/one-in-a-krillion',
    '/guides',
    '/guides/too-clever',
    '/guides/answers-today',
    '/krillion-answers',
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

  return [...base, ...questionEntries];
}
