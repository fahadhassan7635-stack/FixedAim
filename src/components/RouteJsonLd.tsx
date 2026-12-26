"use client";

import { usePathname } from 'next/navigation';
import { useLang } from '../contexts/LanguageContext';
import { stripLocale, withLangPath } from '../lib/i18n';
import {
  ALL_LOCALIZED_META,
  ALL_ROUTE_PATHS,
  SITE_URL,
  type RouteKey,
} from '../lib/seo-i18n';

const PATH_TO_KEY: Record<string, RouteKey> = Object.fromEntries(
  Object.entries(ALL_ROUTE_PATHS).map(([k, p]) => [p, k as RouteKey])
);

const HUB_PARENT: Partial<Record<RouteKey, { path: string; label: string }>> = {
  'cps-test': { path: '/mouse', label: 'Mouse Tools' },
  'mouse-packet-loss': { path: '/mouse', label: 'Mouse Tools' },
  'double-click': { path: '/mouse', label: 'Mouse Tools' },
  'scroll-test': { path: '/mouse', label: 'Mouse Tools' },
  'mouse-accuracy': { path: '/mouse', label: 'Mouse Tools' },
  'mouse-sensitivity': { path: '/mouse', label: 'Mouse Tools' },
  'cps-rush': { path: '/mouse', label: 'Mouse Tools' },
  'typing-test': { path: '/keyboard', label: 'Keyboard Tools' },
  'keyboard-packet-loss': { path: '/keyboard', label: 'Keyboard Tools' },
  'key-visualizer': { path: '/keyboard', label: 'Keyboard Tools' },
  'keyboard-latency': { path: '/keyboard', label: 'Keyboard Tools' },
  'spacebar': { path: '/keyboard', label: 'Keyboard Tools' },
  'accuracy': { path: '/keyboard', label: 'Keyboard Tools' },
  'reaction-time': { path: '/aim', label: 'Aim & Reaction' },
  'aim-trainer': { path: '/aim', label: 'Aim & Reaction' },
  '3d-aim-trainer': { path: '/aim', label: 'Aim & Reaction' },
  'f1-reaction': { path: '/aim', label: 'Aim & Reaction' },
  'edpi-calculator': { path: '/aim', label: 'Aim & Reaction' },
  'space-defense': { path: '/games', label: 'Arcade Games' },
  'voyager-game': { path: '/games', label: 'Arcade Games' },
  'space-waves': { path: '/games', label: 'Arcade Games' },
  'apm-drill': { path: '/games', label: 'Arcade Games' },
  'internet-speed': { path: '/benchmark', label: 'Benchmark Hub' },
  'memory-test': { path: '/benchmark', label: 'Benchmark Hub' },
  'hz-test': { path: '/device', label: 'Device Test Hub' },
  'speaker-test': { path: '/device', label: 'Device Test Hub' },
  'dead-pixel-test': { path: '/device', label: 'Device Test Hub' },
};

const HUB_KEYS = new Set<RouteKey>(['mouse', 'keyboard', 'aim', 'games', 'benchmark', 'device']);

export default function RouteJsonLd() {
  const pathname = usePathname();
  const { lang } = useLang();

  const cleanPath = stripLocale(pathname || '/');
  const routeKey = PATH_TO_KEY[cleanPath];
  if (!routeKey) return null;

  const meta = ALL_LOCALIZED_META[routeKey][lang] ?? ALL_LOCALIZED_META[routeKey].en;
  const pageUrl = `${SITE_URL}${withLangPath(cleanPath, lang)}`;
  const homeUrl = `${SITE_URL}${withLangPath('/', lang)}`;

  const graph: Record<string, unknown>[] = [];

  if (routeKey === 'home') {
    graph.push({
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'FixedAim',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/gun-pfp-192.png`,
        width: 192,
        height: 192,
      },
    });
    graph.push({
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'FixedAim',
      url: pageUrl,
      description: meta.description,
      inLanguage: lang,
      publisher: { '@id': `${SITE_URL}/#organization` },
    });
  } else {
    const breadcrumbItems: Record<string, unknown>[] = [
      { '@type': 'ListItem', position: 1, name: 'FixedAim', item: homeUrl },
    ];
    const parent = HUB_PARENT[routeKey];
    if (parent) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: parent.label,
        item: `${SITE_URL}${withLangPath(parent.path, lang)}`,
      });
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 3,
        name: meta.title.split('|')[0].trim(),
        item: pageUrl,
      });
    } else {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: meta.title.split('|')[0].trim(),
        item: pageUrl,
      });
    }

    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    });

    if (HUB_KEYS.has(routeKey)) {
      graph.push({
        '@type': 'CollectionPage',
        name: meta.title,
        description: meta.description,
        url: pageUrl,
        inLanguage: lang,
      });
    } else if (routeKey === 'blog') {
      graph.push({
        '@type': 'Blog',
        name: meta.title,
        description: meta.description,
        url: pageUrl,
        inLanguage: lang,
      });
    } else if (routeKey === 'contact') {
      graph.push({
        '@type': 'ContactPage',
        name: meta.title,
        description: meta.description,
        url: pageUrl,
        inLanguage: lang,
      });
    } else if (routeKey === 'about-us') {
      graph.push({
        '@type': 'AboutPage',
        name: meta.title,
        description: meta.description,
        url: pageUrl,
        inLanguage: lang,
      });
    } else if (
      routeKey === 'privacy-policy' ||
      routeKey === 'terms' ||
      routeKey === 'cookie-policy' ||
      routeKey === 'disclaimer'
    ) {
      graph.push({
        '@type': 'WebPage',
        name: meta.title,
        description: meta.description,
        url: pageUrl,
        inLanguage: lang,
      });
    } else {
      const isGame =
        routeKey === 'space-defense' ||
        routeKey === 'voyager-game' ||
        routeKey === 'space-waves' ||
        routeKey === 'cps-rush';
      graph.push({
        '@type': 'WebApplication',
        name: meta.title.split('|')[0].trim(),
        description: meta.description,
        url: pageUrl,
        applicationCategory: isGame ? 'GameApplication' : 'UtilitiesApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        inLanguage: lang,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        publisher: {
          '@type': 'Organization',
          name: 'FixedAim',
          url: SITE_URL,
        },
      });
    }
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
