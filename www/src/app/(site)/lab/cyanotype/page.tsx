import type { Metadata } from 'next';

import { CyanotypePage } from '@/components/site/lab/cyanotype/cyanotype-page';

export const metadata: Metadata = {
	title: 'Cyanotype (homepage lab)',
	robots: { index: false },
};

export default function Page() {
	return <CyanotypePage />;
}
