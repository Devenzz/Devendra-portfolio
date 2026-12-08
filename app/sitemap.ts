import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/format';
import { getInsights } from '@/lib/server-content';
import { insightSlug } from '@/lib/insights';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const insights = await getInsights();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/insights`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    ...insights.map((x) => ({
      url: `${SITE_URL}/insights/${insightSlug(x)}`,
      lastModified: Number.isNaN(Date.parse(x.date)) ? now : new Date(x.date),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/corner`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
  ];
}
