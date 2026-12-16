import type { Metadata } from 'next';

import { BlockHero } from '@/components/site/lab/block/block-hero';

export const metadata: Metadata = {
	title: 'Block (homepage lab)',
	robots: { index: false },
};

export default function Page() {
	return <BlockHero />;
}
