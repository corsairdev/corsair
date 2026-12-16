import type { Metadata } from 'next';

import { RefBoard } from '@/components/site/lab/refs/ref-board';

export const metadata: Metadata = {
	title: 'References for the homepage',
	robots: { index: false },
};

export default function RefsPage() {
	return <RefBoard />;
}
