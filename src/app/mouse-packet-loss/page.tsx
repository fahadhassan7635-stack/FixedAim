import type { Metadata } from 'next';
import MousePacketLossPage from '@/views/MousePacketLossPage';
import { buildFullUrl, buildLocalizedMetadata } from '@/lib/seo-i18n';

const base = buildLocalizedMetadata('mouse-packet-loss', 'en');

export const metadata: Metadata = {
  ...base,
  alternates: {
    canonical: buildFullUrl('/mouse-packet-loss', 'en'),
  },
};

export default function Page() {
  return <MousePacketLossPage />;
}
