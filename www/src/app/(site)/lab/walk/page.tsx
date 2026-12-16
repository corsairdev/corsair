import type { Metadata } from 'next';

import { WalkPage } from '@/components/site/lab/walk/walk-page';

export const metadata: Metadata = {
	title: 'Walkthrough (homepage lab)',
	robots: { index: false },
};

export default function Page() {
	return <WalkPage />;
}
