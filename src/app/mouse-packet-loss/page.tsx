import type { Metadata } from 'next';
import MousePacketLossPage from '@/views/MousePacketLossPage';
import { buildLocalizedMetadata } from '@/lib/seo-i18n';

export const metadata: Metadata = buildLocalizedMetadata('mouse-packet-loss', 'en');

export default function Page() {
  return <MousePacketLossPage />;
}
