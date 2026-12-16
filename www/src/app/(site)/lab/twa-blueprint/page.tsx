import type { Metadata } from 'next';

import { BlueprintPage } from '@/components/site/lab/blueprint/blueprint-page';
import '@/components/site/lab/blueprint/twa-print.css';

export const metadata: Metadata = {
	title: 'TWA as a blueprint (homepage lab)',
	robots: { index: false },
};

/** The TWA page, printed as a blueprint: white lines on blueprint blue. */
export default function Page() {
	return (
		<div className="bp-print">
			<BlueprintPage />
		</div>
	);
}
