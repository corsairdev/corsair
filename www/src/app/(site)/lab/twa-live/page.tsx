import type { Metadata } from 'next';

import { BlueprintPage } from '@/components/site/lab/blueprint/blueprint-page';
import { TwaLiveElevation } from '@/components/site/lab/twa-live/twa-live-elevation';

export const metadata: Metadata = {
	title: 'TWA, drawn live (homepage lab)',
	robots: { index: false },
};

/** The TWA page, with its elevation drawn line by line as you watch. */
export default function Page() {
	return <BlueprintPage drawing={<TwaLiveElevation />} />;
}
