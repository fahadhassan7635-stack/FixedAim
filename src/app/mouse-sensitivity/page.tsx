import type { Metadata } from 'next';
import MouseSensitivityPage from '@/views/MouseSensitivityPage';
import { buildLocalizedMetadata } from '@/lib/seo-i18n';

export const metadata: Metadata = buildLocalizedMetadata('mouse-sensitivity', 'en');

export default function Page() {
  return <MouseSensitivityPage />;
}
