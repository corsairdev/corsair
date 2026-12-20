import { createHash } from 'node:crypto';
import { AuthMissingError } from './errors/auth-missing';
import type { ManagedGrant, RefreshedTokens } from './oauth-token-cache';
import { cacheRefreshedTokens, isAccessTokenFresh } from './oauth-token-cache';
import { refreshFlight, singleFlight } from './single-flight';
import type { AccountKeyManagerFor } from './types';

type Keys = AccountKeyManagerFor<'managed'> | AccountKeyManagerFor<'oauth_2'>;

async function readGrant(keys: Keys) {
	// Concurrent getters share one account snapshot in the SDK key manager.
	const [accountId, accessToken, refreshToken, expiresAt] = await Promise.all([
		keys.getManagedAccountId?.(),
		keys.get_access_token(),
		keys.get_refresh_token?.() ?? null,
		keys.get_expires_at(),
	]);
	return { accountId, accessToken, refreshToken, expiresAt };
}

type Grant = Awaited<ReturnType<typeof readGrant>>;

function assertSameGrant(kind: string, expected: Grant, current: Grant) {
	if (expected.accountId !== current.accountId) {
		throw new Error(`${kind} account changed during refresh`);
	}
	if (
		expected.accessToken !== current.accessToken ||
		expected.refreshToken !== current.refreshToken
	) {
		throw new Error(`${kind} credentials changed during refresh`);
	}
}

export type ByoTokenOptions = {
	forceRefresh?: boolean;
	/** The endpoint request that will retry a 401, never the shared manager. */
	retryTarget?: object;
};

type GrantContext = { keys: Keys; plugin: string; tenantId: string };
type Exchange = (refreshToken: string) => Promise<RefreshedTokens>;

// Each request keeps its original grant through a delayed 401. Managed, local
// BYO and Hub-backed BYO differ in freshness policy and where the exchange runs.
export async function oauthGrant(
	{ keys, plugin, tenantId }: GrantContext,
	authType: 'managed' | 'oauth_2',
	exchange: Exchange,
) {
	const kind = authType === 'managed' ? 'Managed' : 'OAuth';
	// A forced refresh racing a cached read must start from the same snapshot.
	// Verify each caller's selection before sharing that read on an unscoped manager.
	const [selectedId, snapshot] = await Promise.all([
		keys.getManagedAccountId?.(),
		singleFlight(keys, `grant:${authType}:${plugin}:${tenantId}`, () =>
			readGrant(keys),
		),
	]);
	if (selectedId !== snapshot.accountId)
		throw new Error(`${kind} account changed during refresh`);
	let grant = snapshot;

	const renew = async (expected: Grant, forced = false): Promise<Grant> => {
		const { accountId, accessToken, refreshToken, expiresAt } = expected;
		if (!refreshToken) throw new AuthMissingError(plugin, authType);
		const tokenId = createHash('sha256')
			.update(JSON.stringify([accountId, accessToken, refreshToken]))
			.digest('base64url');
		const result = await refreshFlight(
			keys,
			`${authType}:${plugin}:${tenantId}:${tokenId}`,
			async () => {
				const original: ManagedGrant = { accountId, accessToken, refreshToken };
				if (keys.claimOAuthRefresh && keys.saveManagedTokens) {
					const claim = await keys.claimOAuthRefresh(original);
					if ('successor' in claim) return claim;
					original.lease = claim.lease;
					original.accountId = claim.accountId;
				} else {
					assertSameGrant(kind, expected, await readGrant(keys));
					if (accountId !== undefined && !keys.saveManagedTokens)
						throw new Error(
							`${kind} account refresh requires saveManagedTokens`,
						);
				}

				try {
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
						assertSameGrant(kind, expected, latest);
					}
					const expiry = await cacheRefreshedTokens(
						keys,
						tokens,
						expiresAt,
						original,
					);
					return {
						accountId: original.accountId,
						accessToken: tokens.access_token,
						refreshToken: tokens.refresh_token || refreshToken,
						expiresAt: String(expiry),
					};
				} catch (error) {
					// If even the failure marker cannot commit, the lease still expires.
					if (original.lease)
						await keys.failOAuthRefresh?.(original).catch(() => {});
					throw error;
				}
			},
		);
		if (!('successor' in result)) return result;
		const saved = result.successor;
		// A delayed 401 cannot reuse the refused access token. If only the
		// refresh token rotated, exchange its verified successor at most once.
		if (
			forced &&
			saved.accessToken === accessToken &&
			saved.refreshToken !== refreshToken
		)
			return renew(saved);
		return saved;
	};

	const retry = async () => {
		grant = await renew(grant, true);
		return grant.accessToken!;
	};
	const resolve = async (forceRefresh = false) => {
		// A managed refreshable token without an expiry needs a Hub mint.
		const fresh =
			isAccessTokenFresh({ ...grant, forceRefresh }) &&
			!(authType === 'managed' && grant.refreshToken && !grant.expiresAt);
		if (!fresh) grant = await renew(grant, forceRefresh);
		return {
			accessToken: grant.accessToken!,
			expiresAt:
				authType === 'managed' && !grant.expiresAt
					? Math.floor(Date.now() / 1000) + 3600
					: Number(grant.expiresAt),
			refreshed: !fresh,
		};
	};
	return { resolve, retry };
}

export async function resolveByoToken(
	ctx: GrantContext,
	exchange: Exchange,
	options?: ByoTokenOptions,
) {
	const request = await oauthGrant(ctx, 'oauth_2', exchange);
	if (options?.retryTarget)
		Object.assign(options.retryTarget, { _refreshAuth: request.retry });
	return request.resolve(options?.forceRefresh);
}
