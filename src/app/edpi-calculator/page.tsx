import type { Metadata } from 'next';
import EdpiCalculatorPage from '@/views/EdpiCalculatorPage';
import { buildLocalizedMetadata } from '@/lib/seo-i18n';

export const metadata: Metadata = buildLocalizedMetadata('edpi-calculator', 'en');

export default function Page() {
  return <EdpiCalculatorPage />;
}
