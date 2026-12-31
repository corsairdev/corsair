'use client';

import { useState } from 'react';

import { integrationIconUrl } from '@/lib/integrations-catalog';

/**
 * The app's icon inside its Connect button, on a white tile so a dark logo
 * stays visible on rust. Hidden when the app has no icon: the hero's large
 * logo already falls back to an initial.
 */
export function IntegrationButtonLogo({ id }: { id: string }) {
	const [failed, setFailed] = useState(false);
	if (failed) return null;
	return (
		<span className="inline-flex size-7 shrink-0 items-center justify-center rounded-sm bg-white">
			<img
				src={integrationIconUrl(id)}
				alt=""
				width={20}
				height={20}
				onError={() => setFailed(true)}
			/>
		</span>
	);
}
