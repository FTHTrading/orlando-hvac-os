import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/service-areas/', '/guides/', '/llms.txt'],
        disallow: ['/admin', '/api/vault'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
