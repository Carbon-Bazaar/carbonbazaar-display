import { MetadataRoute } from 'next';
import { SITE_URL, WORK_TABS } from '@/components/landing/content';

export const dynamic = 'force-static';

const LAST_MODIFIED = new Date('2026-11-05');

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: '', priority: 1.0 },
    { path: '/work-with-us', priority: 0.9 },
    ...WORK_TABS.map((tab) => ({ path: `/work-with-us/${tab.slug}`, priority: 0.8 })),
    { path: '/learn', priority: 0.8 },
    { path: '/about', priority: 0.8 },
    { path: '/contact', priority: 0.7 },
    { path: '/privacy', priority: 0.3 },
  ];

  return pages.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority,
  }));
}
