import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/constants/env';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/features',
          '/marketplace',
          '/marketplace/*',
          '/chat',
          '/plans',
          '/about',
          '/contact',
          '/help',
          '/privacy',
          '/terms',
          '/cookies',
        ],
        disallow: [
          '/profile',
          '/tasks',
          '/notifications',
          '/login',
          '/signup',
          '/reset-password',
          '/api/',
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

