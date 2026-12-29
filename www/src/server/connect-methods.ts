import { cache } from 'react';
import type { ConnectMethodsIndex } from '@/lib/connect-method';
import { readConnectMethods } from '@/lib/connect-method';

// Hub's API (resolveHubApiUrl there): which apps connect in one click and
// which run on Corsair's account, as production has them now.
const HUB_API_URL =
	process.env.CORSAIR_HUB_API_URL ?? 'https://auth.corsair.dev';

/**
 * Asked at most every five minutes per server; null when Hub doesn't answer,
 * and the page then makes no claim about how the app connects.
 */
export const getConnectMethods = cache(
	async (): Promise<ConnectMethodsIndex> => {
		try {
			const res = await fetch(`${HUB_API_URL}/v1/public/connect-methods`, {
				next: { revalidate: 300 },
				signal: AbortSignal.timeout(3000),
			});
			if (!res.ok) return null;
			return readConnectMethods(await res.json());
		} catch {
			return null;
		}
	},
);
