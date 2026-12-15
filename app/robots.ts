import type { MetadataRoute } from 'next';
import { SITE_URL_CONST } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/admin', '/crud', '/crud.png', '/api'] },
    ],
    sitemap: `${SITE_URL_CONST}/sitemap.xml`,
  };
}
