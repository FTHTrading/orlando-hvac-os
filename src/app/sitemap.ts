import type { MetadataRoute } from 'next';
import { CENTRAL_FLORIDA_SUBMARKETS } from '@/lib/seo/submarkets';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const now = new Date();

  return [
    { url: baseUrl, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/platform`, lastModified: now, changeFrequency: 'daily', priority: 0.95 },
    { url: `${baseUrl}/downloads`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    {
      url: `${baseUrl}/guides/r410a-to-a2l-florida-2026`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/guides/repair-vs-replace-orlando-ac`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...CENTRAL_FLORIDA_SUBMARKETS.map((s) => ({
      url: `${baseUrl}/service-areas/${s.slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
  ];
}
