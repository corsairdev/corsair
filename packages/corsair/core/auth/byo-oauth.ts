import { AuthMissingError } from './errors/auth-missing';
import type { RefreshedTokens } from './oauth-token-cache';
import { cacheRefreshedTokens, isAccessTokenFresh } from './oauth-token-cache';
import { refreshFlight } from './single-flight';
import type { AccountKeyManagerFor } from './types';

type Keys = AccountKeyManagerFor<'oauth_2'>;

async function readGrant(keys: Keys) {
	// The SDK key manager shares one account snapshot across concurrent getters.
	const [accountId, accessToken, refreshToken, expiresAt] = await Promise.all([
		keys.getManagedAccountId?.(),
		keys.get_access_token(),
		// Access-only managers can serve a fresh token. A retry still requires a grant.
		keys.get_refresh_token?.() ?? null,
		keys.get_expires_at(),
	]);
	return { accountId, accessToken, refreshToken, expiresAt };
}

type Grant = Awaited<ReturnType<typeof readGrant>>;

function assertSameGrant(expected: Grant, current: Grant) {
	// Local OAuth callbacks can reuse an unnamed row (or a stable account
	// label). The login id alone cannot distinguish a new grant in that row.
	if (
		expected.accountId !== current.accountId ||
		expected.accessToken !== current.accessToken ||
		expected.refreshToken !== current.refreshToken
	) {
		throw new Error('OAuth credentials changed during refresh');
	}
}

export type ByoTokenOptions = {
	forceRefresh?: boolean;
	/** The endpoint request that will retry a 401, never the shared manager. */
	retryTarget?: object;
};

// Local and Hub-held client secrets differ only in where the exchange runs.
export async function resolveByoToken(
	{ keys, plugin, tenantId }: { keys: Keys; plugin: string; tenantId: string },
	exchange: (refreshToken: string) => Promise<RefreshedTokens>,
	options?: ByoTokenOptions,
) {
	const selected = await readGrant(keys);

	const renew = async (expected: Grant) => {
		// A 401 and an expiry must share the exchange of a rotating token.
		// A joiner doesn't execute the callback, so check its grant as well.
		const result = await refreshFlight(
			keys,
			`${plugin}:${tenantId}`,
			async () => {
				const current = await readGrant(keys);
				assertSameGrant(expected, current);
				const { accountId, accessToken, refreshToken, expiresAt } = current;
				if (!refreshToken) throw new AuthMissingError(plugin, 'oauth_2');

				const tokens = await exchange(refreshToken);
				if (!keys.saveManagedTokens) {
					// Older plugin-supplied managers only have individual setters.
					const latest = await readGrant(keys);
					if (
						latest.accountId === accountId &&
						latest.refreshToken === refreshToken &&
						latest.accessToken &&
						latest.accessToken !== accessToken &&
						tokens.refresh_token
					) {
						await keys.set_refresh_token(tokens.refresh_token);
					}
					assertSameGrant(current, latest);
				}
				const expiry = await cacheRefreshedTokens(keys, tokens, expiresAt, {
					accountId,
					accessToken,
					refreshToken,
				});
				return {
					current,
					next: {
						accountId,
						accessToken: tokens.access_token,
						refreshToken: tokens.refresh_token || refreshToken,
						expiresAt: String(expiry),
					},
				};
			},
		);
		assertSameGrant(expected, result.current);
		return result.next;
	};

	let grant = selected;
	if (options?.retryTarget) {
		Object.assign(options.retryTarget, {
			_refreshAuth: async () => {
				grant = await renew(grant);
				return grant.accessToken;
			},
		});
	}
	const fresh = isAccessTokenFresh({
		...selected,
		forceRefresh: options?.forceRefresh,
	});
	if (!fresh) grant = await renew(selected);
	return {
		accessToken: grant.accessToken as string,
		expiresAt: Number(grant.expiresAt),
		refreshed: !fresh,
	};
}
