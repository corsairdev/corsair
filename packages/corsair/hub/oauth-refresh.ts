import type { ByoTokenOptions } from '../core/auth/oauth-grant';
import { resolveByoToken } from '../core/auth/oauth-grant';
import { HUB_REFRESH_TIMEOUT_MS } from '../core/auth/oauth-refresh-lease';
import { OAuthRefreshTimeoutError } from '../core/auth/oauth-refresh-local';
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

// The Hub is stateless. If the deadline elapses, it cannot replay a
// successful rotation, even when the provider accepted the request.
export async function refreshTokensFromHub(
	hub: HubConfig,
	plugin: string,
	tenantId: string,
	refreshToken: string,
) {
	const signal = AbortSignal.timeout(HUB_REFRESH_TIMEOUT_MS);
	try {
		return await hubApiPost({
			hub,
			path: '/oauth/refresh',
			signal,
			body: { plugin, tenantId, refresh_token: refreshToken },
			parseResponse: parseOAuthRefreshResponse,
		});
	} catch (error) {
		// Only our own deadline cuts off an in-flight Hub response. Hub's
		// normal HTTP errors retain their existing retry classification.
		if (signal.aborted)
			throw new OAuthRefreshTimeoutError(HUB_REFRESH_TIMEOUT_MS);
		throw error;
	}
}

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
		(refreshToken) => refreshTokensFromHub(hub, plugin, tenantId, refreshToken),
		options,
	);
}
