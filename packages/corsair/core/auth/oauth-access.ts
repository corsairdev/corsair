import { getHubAccessToken } from '../../hub/oauth-refresh';
import type { HubConfig } from '../../hub/types';
import { AuthMissingError } from './errors/auth-missing';
import { resolveByoToken } from './oauth-grant';
import type {
	OAuthBodyFormat,
	OAuthTokenAuthMethod,
} from './oauth-refresh-local';
import {
	OAuthRefreshError,
	refreshOAuthTokensLocal,
} from './oauth-refresh-local';
import type { AccountKeyManagerFor } from './types';

export type OAuthAccessContext = {
	keys: AccountKeyManagerFor<'oauth_2'>;
	hub?: HubConfig | null;
	tenantId: string;
};

export type OAuthAccessOptions = {
	plugin: string;
	tokenUrl: string;
	tokenAuthMethod?: OAuthTokenAuthMethod;
	bodyFormat?: OAuthBodyFormat;
	extraParams?: Record<string, string>;
};

// Single acquisition path for an oauth_2 access token. Dispatches on where the
// client_secret lives: absent locally ⇒ the secret is in the hub (BYO+Hub), so
// refresh round-trips the refresh_token through the hub; present ⇒ inline/no-Hub,
// so refresh runs locally against the provider. Sets ctx._refreshAuth for 401
// retries. Returns the raw access token (callers add any scheme prefix).
export async function getOAuthAccessToken(
	ctx: OAuthAccessContext,
	opts: OAuthAccessOptions,
): Promise<string> {
	const { client_id: clientId, client_secret: clientSecret } =
		await ctx.keys.get_integration_credentials();
	const context = {
		keys: ctx.keys,
		plugin: opts.plugin,
		tenantId: ctx.tenantId,
	};
	const options = { retryTarget: ctx };
	if (!clientSecret) {
		if (!ctx.hub) throw new AuthMissingError(opts.plugin, 'oauth_2');
		return (await getHubAccessToken({ ...context, hub: ctx.hub }, options))
			.accessToken;
	}

	const result = await resolveByoToken(
		context,
		async (refreshToken) => {
			try {
				return await refreshOAuthTokensLocal({
					tokenUrl: opts.tokenUrl,
					tokenAuthMethod: opts.tokenAuthMethod,
					bodyFormat: opts.bodyFormat,
					extraParams: opts.extraParams,
					clientId,
					clientSecret,
					refreshToken,
				});
			} catch (error) {
				if (error instanceof OAuthRefreshError && error.kind === 'revoked') {
					throw new AuthMissingError(opts.plugin, 'oauth_2', undefined, {
						connectUrl: null,
						tenantId: ctx.tenantId,
						reason: 'revoked',
					});
				}
				throw error;
			}
		},
		options,
	);
	return result.accessToken;
}
