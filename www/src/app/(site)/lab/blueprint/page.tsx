import type { Metadata } from 'next';

import { BlueprintPage } from '@/components/site/lab/blueprint/blueprint-page';

export const metadata: Metadata = {
	title: 'Blueprint (homepage lab)',
	robots: { index: false },
};

export default function Page() {
	return <BlueprintPage />;
}
