import type { Metadata } from 'next';

import { StackHero } from '@/components/site/lab/stack/stack-hero';

export const metadata: Metadata = {
	title: 'Stack (homepage lab)',
	robots: { index: false },
};

export default function Page() {
	return <StackHero />;
}
