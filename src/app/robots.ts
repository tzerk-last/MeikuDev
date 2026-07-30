import type { MetadataRoute } from 'next';
import { person } from '@/data/resume';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${person.siteUrl}/sitemap.xml`,
  };
}
