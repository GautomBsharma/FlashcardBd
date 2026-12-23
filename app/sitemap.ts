import type { MetadataRoute } from 'next';
import { books } from '@/data/books';
import { SITE } from '@/lib/config';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages: { path: string; priority: number }[] = [
    { path: '', priority: 1.0 }, // হোম পেজ: সবচেয়ে বেশি অগ্রাধিকার
    { path: '/vocabulary', priority: 0.9 },
    { path: '/about', priority: 0.6 },
    { path: '/contact', priority: 0.6 },
    { path: '/privacy-policy', priority: 0.3 },
    { path: '/return-policy', priority: 0.4 },
  ];

  return [
    ...staticPages.map(({ path, priority }) => ({
      url: `${SITE.url}${path}`,
      lastModified: now,
      changeFrequency: path === '' ? ('weekly' as const) : ('monthly' as const),
      priority,
    })),
    ...books.map((p) => ({
      url: `${SITE.url}/books/${p.id}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ];
}