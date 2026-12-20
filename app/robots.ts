import type { MetadataRoute } from 'next';
import { SITE_URL_CONST } from '@/lib/seo';

const BLOCKED_BOTS = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'ClaudeBot',
  'anthropic-ai',
  'CCBot',
  'Bytespider',
  'PerplexityBot',
  'Meta-ExternalAgent',
  'HTTrack',
  'WebCopier',
  'SiteSucker',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...BLOCKED_BOTS.map((userAgent) => ({ userAgent, disallow: '/' })),
      { userAgent: '*', allow: '/', disallow: ['/desk-portal', '/api'] },
    ],
    sitemap: `${SITE_URL_CONST}/sitemap.xml`,
  };
}
