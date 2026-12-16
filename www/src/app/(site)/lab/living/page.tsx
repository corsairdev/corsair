import type { Metadata } from 'next';

import { LivingPage } from '@/components/site/lab/living/living-page';

export const metadata: Metadata = {
	title: 'Living (homepage lab)',
	robots: { index: false },
};

export default function Page() {
	return <LivingPage />;
}
