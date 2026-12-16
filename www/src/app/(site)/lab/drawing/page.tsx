import type { Metadata } from 'next';

import { DrawingHero } from '@/components/site/lab/drawing/drawing-hero';

export const metadata: Metadata = {
	title: 'Drawing (homepage lab)',
	robots: { index: false },
};

export default function Page() {
	return <DrawingHero />;
}
