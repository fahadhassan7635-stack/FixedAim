import type { Metadata } from 'next';
import KeyboardPacketLossPage from '@/views/KeyboardPacketLossPage';
import { buildLocalizedMetadata } from '@/lib/seo-i18n';

export const metadata: Metadata = buildLocalizedMetadata('keyboard-packet-loss', 'en');

export default function Page() {
  return <KeyboardPacketLossPage />;
}
