import type { Metadata } from 'next';
import KeyboardPacketLossPage from '@/views/KeyboardPacketLossPage';
import { buildFullUrl, buildLocalizedMetadata } from '@/lib/seo-i18n';

const base = buildLocalizedMetadata('keyboard-packet-loss', 'en');

export const metadata: Metadata = {
  ...base,
  alternates: {
    canonical: buildFullUrl('/keyboard-packet-loss', 'en'),
  },
};

export default function Page() {
  return <KeyboardPacketLossPage />;
}
