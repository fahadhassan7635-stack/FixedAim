import type { Metadata } from 'next';
import AboutUsPage from '@/views/AboutUsPage';
import { buildLocalizedMetadata } from '@/lib/seo-i18n';

export const metadata: Metadata = buildLocalizedMetadata('about-us', 'en');

export default function Page() {
  return <AboutUsPage />;
}
