import type { Metadata } from 'next';
import CookiePolicyPage from '@/views/CookiePolicyPage';
import { buildLocalizedMetadata } from '@/lib/seo-i18n';

export const metadata: Metadata = buildLocalizedMetadata('cookie-policy', 'en');

export default function Page() {
  return <CookiePolicyPage />;
}
