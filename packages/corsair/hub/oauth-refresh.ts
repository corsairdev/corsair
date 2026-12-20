import type { ByoTokenOptions } from '../core/auth/byo-oauth';
import { resolveByoToken } from '../core/auth/byo-oauth';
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
				body: { plugin, tenantId, refresh_token: refreshToken },
				parseResponse: parseOAuthRefreshResponse,
			}),
		options,
	);
}
