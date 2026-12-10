import type { Metadata } from 'next';
import HomePage from '@/views/HomePage';
import { buildLocalizedMetadata } from '@/lib/seo-i18n';

export const metadata: Metadata = buildLocalizedMetadata('home', 'en');

export default function Page() {
  return <HomePage />;
}
