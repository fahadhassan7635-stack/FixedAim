import type { MetadataRoute } from 'next';
import { INDEXED_LANGS, withLangPath } from '@/lib/i18n';
import { buildHreflangLanguages, SITE_URL } from '@/lib/seo-i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  const dates = {
    home: new Date('2026-12-08'),
    newTools: new Date('2026-12-07'),
    coreTools: new Date('2026-11-30'),
    hubs: new Date('2026-11-27'),
    editorial: new Date('2026-11-20'),
  };

  const newTools = [
    '/edpi-calculator',
    '/keyboard-latency',
    '/mouse-sensitivity',
  ];

  const coreTools = [
    '/cps-test',
    '/typing-test',
    '/reaction-time',
    '/aim-trainer',
    '/3d-aim-trainer',
    '/key-visualizer',
    '/spacebar',
    '/double-click',
    '/scroll-test',
    '/mouse-accuracy',
    '/accuracy',
    '/internet-speed',
    '/speaker-test',
    '/dead-pixel-test',
    '/hz-test',
    '/memory-test',
    '/space-defense',
    '/voyager-game',
    '/f1-reaction',
    '/cps-rush',
    '/apm-drill',
    '/space-waves',
  ];

  const hubPages = [
    '/mouse',
    '/keyboard',
    '/aim',
    '/games',
    '/device',
    '/benchmark',
  ];

  const editorialPages = [
    '/blog',
    '/contact',
    '/privacy-policy',
    '/terms',
  ];

  const localizedHomeEntries: MetadataRoute.Sitemap = INDEXED_LANGS.map((lang) => ({
    url: `${SITE_URL}${withLangPath('/', lang)}`,
    lastModified: dates.home,
    alternates: {
      languages: buildHreflangLanguages('/'),
    },
  }));

  const localizedNewToolEntries: MetadataRoute.Sitemap = newTools.flatMap((path) =>
    INDEXED_LANGS.map((lang) => ({
      url: `${SITE_URL}${withLangPath(path, lang)}`,
      lastModified: dates.newTools,
      alternates: {
        languages: buildHreflangLanguages(path),
      },
    }))
  );

  const localizedCoreToolEntries: MetadataRoute.Sitemap = coreTools.flatMap((path) =>
    INDEXED_LANGS.map((lang) => ({
      url: `${SITE_URL}${withLangPath(path, lang)}`,
      lastModified: dates.coreTools,
      alternates: {
        languages: buildHreflangLanguages(path),
      },
    }))
  );

  const localizedHubEntries: MetadataRoute.Sitemap = hubPages.flatMap((path) =>
    INDEXED_LANGS.map((lang) => ({
      url: `${SITE_URL}${withLangPath(path, lang)}`,
      lastModified: dates.hubs,
      alternates: {
        languages: buildHreflangLanguages(path),
      },
    }))
  );

  const localizedEditorialEntries: MetadataRoute.Sitemap = editorialPages.flatMap((path) =>
    INDEXED_LANGS.map((lang) => ({
      url: `${SITE_URL}${withLangPath(path, lang)}`,
      lastModified: dates.editorial,
      alternates: {
        languages: buildHreflangLanguages(path),
      },
    }))
  );

  return [
    ...localizedHomeEntries,
    ...localizedNewToolEntries,
    ...localizedCoreToolEntries,
    ...localizedHubEntries,
    ...localizedEditorialEntries,
  ];
}
