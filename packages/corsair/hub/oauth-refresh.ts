import type { ByoTokenOptions } from '../core/auth/oauth-grant';
import { resolveByoToken } from '../core/auth/oauth-grant';
import { OAUTH_REFRESH_TIMEOUT_MS } from '../core/auth/oauth-refresh-local';
import type { AccountKeyManagerFor } from '../core/auth/types';
import { hubApiPost } from './client/http';
import { parseOAuthRefreshResponse } from './contracts/connect-api';
import type { HubConfig } from './types';

export type HubOAuthContext = {
	keys: AccountKeyManagerFor<'oauth_2'>;
	hub: HubConfig;
	plugin: string;
	tenantId: string;
};

export type HubOAuthAccessTokenResult = {
	accessToken: string;
	expiresAt: number;
	refreshed: boolean;
};

// Returns a valid access token for a BYO OAuth connection whose client_secret
// lives in the hub. Refresh is stateless hub-side: the SDK sends its own
// refresh_token, the hub mints with the stored client_secret and persists
// nothing, and the SDK caches the rotated tokens locally.
export async function getHubAccessToken(
	ctx: HubOAuthContext,
	options?: ByoTokenOptions,
): Promise<HubOAuthAccessTokenResult> {
	const { hub, plugin, tenantId } = ctx;
	return resolveByoToken(
		ctx,
		(refreshToken) =>
			hubApiPost({
				hub,
				path: '/oauth/refresh',
				signal: AbortSignal.timeout(OAUTH_REFRESH_TIMEOUT_MS),
				body: { plugin, tenantId, refresh_token: refreshToken },
				parseResponse: parseOAuthRefreshResponse,
			}),
		options,
	);
}
