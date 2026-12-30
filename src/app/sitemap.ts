import type { MetadataRoute } from 'next';
import { INDEXED_LANGS } from '@/lib/i18n';
import { buildFullUrl, buildHreflangLanguages } from '@/lib/seo-i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  const dates = {
    home: new Date('2026-12-27'),
    packetLoss: new Date('2026-12-27'),
    newTools: new Date('2026-12-07'),
    coreTools: new Date('2026-11-30'),
    hubs: new Date('2026-11-27'),
    editorial: new Date('2026-12-23'),
  };

  // English-only until localized body copy is reviewed & added
  const englishOnlyTools = [
    '/mouse-packet-loss',
    '/keyboard-packet-loss',
  ];

  const newTools = [
    '/edpi-calculator',
    '/keyboard-latency',
    '/mouse-sensitivity',
  ];

  const coreTools = [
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
    '/about-us',
    '/blog',
    '/contact',
    '/cookie-policy',
    '/disclaimer',
    '/privacy-policy',
    '/terms',
  ];

  const localizedHomeEntries: MetadataRoute.Sitemap = INDEXED_LANGS.map((lang) => ({
    url: buildFullUrl('/', lang),
    lastModified: dates.home,
    alternates: {
      languages: buildHreflangLanguages('/'),
    },
  }));

  const englishOnlyToolEntries: MetadataRoute.Sitemap = englishOnlyTools.map((path) => ({
    url: buildFullUrl(path, 'en'),
    lastModified: dates.packetLoss,
  }));

  const localizedNewToolEntries: MetadataRoute.Sitemap = newTools.flatMap((path) =>
    INDEXED_LANGS.map((lang) => ({
      url: buildFullUrl(path, lang),
      lastModified: dates.newTools,
      alternates: {
        languages: buildHreflangLanguages(path),
      },
    }))
  );

  const localizedCoreToolEntries: MetadataRoute.Sitemap = coreTools.flatMap((path) =>
    INDEXED_LANGS.map((lang) => ({
      url: buildFullUrl(path, lang),
      lastModified: dates.coreTools,
      alternates: {
        languages: buildHreflangLanguages(path),
      },
    }))
  );

  const localizedHubEntries: MetadataRoute.Sitemap = hubPages.flatMap((path) =>
    INDEXED_LANGS.map((lang) => ({
      url: buildFullUrl(path, lang),
      lastModified: dates.hubs,
      alternates: {
        languages: buildHreflangLanguages(path),
      },
    }))
  );

  const localizedEditorialEntries: MetadataRoute.Sitemap = editorialPages.flatMap((path) =>
    INDEXED_LANGS.map((lang) => ({
      url: buildFullUrl(path, lang),
      lastModified: dates.editorial,
      alternates: {
        languages: buildHreflangLanguages(path),
      },
    }))
  );

  return [
    ...localizedHomeEntries,
    ...englishOnlyToolEntries,
    ...localizedNewToolEntries,
    ...localizedCoreToolEntries,
    ...localizedHubEntries,
    ...localizedEditorialEntries,
  ];
}
