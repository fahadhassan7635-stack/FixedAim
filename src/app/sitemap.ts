import type { MetadataRoute } from 'next';
import { withLangPath } from '@/lib/i18n';
import { ALL_LANGS, buildHreflangLanguages, SITE_URL } from '@/lib/seo-i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date('2026-12-08');

  const localizedHomeEntries: MetadataRoute.Sitemap = ALL_LANGS.map((lang) => ({
    url: `${SITE_URL}${withLangPath('/', lang)}`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: lang === 'en' ? 1.0 : 0.9,
    alternates: {
      languages: buildHreflangLanguages('/'),
    },
  }));

  const localizedKeyVisualizerEntries: MetadataRoute.Sitemap = ALL_LANGS.map((lang) => ({
    url: `${SITE_URL}${withLangPath('/key-visualizer', lang)}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: lang === 'en' ? 0.9 : 0.85,
    alternates: {
      languages: buildHreflangLanguages('/key-visualizer'),
    },
  }));

  return [...localizedHomeEntries, ...localizedKeyVisualizerEntries];
}
