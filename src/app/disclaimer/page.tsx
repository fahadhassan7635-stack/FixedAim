import type { Metadata } from 'next';
import DisclaimerPage from '@/views/DisclaimerPage';
import { buildLocalizedMetadata } from '@/lib/seo-i18n';

export const metadata: Metadata = buildLocalizedMetadata('disclaimer', 'en');

export default function Page() {
  return <DisclaimerPage />;
}
