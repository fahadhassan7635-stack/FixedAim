import { permanentRedirect } from 'next/navigation';

export default async function LocalizedPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  permanentRedirect(`/${lang}/keyboard-packet-loss`);
}
