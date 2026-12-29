'use client';

import Image from 'next/image';
import { useState } from 'react';
import { integrationIconUrl } from '@/lib/integrations-catalog';

/** An integration's icon on a white tile (icons are drawn for white), or its initial if it fails to load. */
export function AppLogo({
	id,
	name,
	size = 40,
}: {
	id: string;
	name: string;
	size?: number;
}) {
	const [failed, setFailed] = useState(false);
	return (
		<span className="app-logo" style={{ width: size, height: size }}>
			{failed ? (
				<b style={{ fontSize: Math.max(11, Math.round(size * 0.42)) }}>
					{name.trim().charAt(0).toUpperCase() || '?'}
				</b>
			) : (
				<Image
					src={integrationIconUrl(id)}
					alt=""
					width={size}
					height={size}
					unoptimized
					onError={() => setFailed(true)}
				/>
			)}
		</span>
	);
}
