import type { Metadata } from 'next';
import KeyboardLatencyPage from '@/views/KeyboardLatencyPage';
import { buildLocalizedMetadata } from '@/lib/seo-i18n';

export const metadata: Metadata = buildLocalizedMetadata('keyboard-latency', 'en');

export default function Page() {
  return <KeyboardLatencyPage />;
}
