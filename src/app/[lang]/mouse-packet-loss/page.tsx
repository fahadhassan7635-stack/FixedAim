import type { Metadata } from 'next';
import MousePacketLossPage from '@/views/MousePacketLossPage';
import { buildLocalizedMetadata } from '@/lib/seo-i18n';
import type { Lang } from '@/lib/i18n';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const meta = buildLocalizedMetadata('mouse-packet-loss', lang as Lang);
  return {
    ...meta,
    robots: { index: false, follow: true },
    alternates: {
      canonical: meta.alternates?.canonical,
    },
  };
}

export default function LocalizedPage() {
  return <MousePacketLossPage />;
}
