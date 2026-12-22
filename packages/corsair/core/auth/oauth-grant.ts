import { createHash } from 'node:crypto';
import { AuthMissingError } from './errors/auth-missing';
import { ReconnectRequiredError } from './errors/reconnect-required';
import { OAuthRefreshTimeoutError } from './oauth-refresh-local';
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

function sameGrant(expected: Grant, current: Grant) {
	return (
		expected.accountId === current.accountId &&
		expected.accessToken === current.accessToken &&
		expected.refreshToken === current.refreshToken
	);
}

function assertSameGrant(kind: string, expected: Grant, current: Grant) {
	if (expected.accountId !== current.accountId) {
		throw new Error(`${kind} account changed during refresh`);
	}
	if (!sameGrant(expected, current)) {
		throw new Error(`${kind} credentials changed during refresh`);
	}
}

// Hub and the local exchange attach the HTTP status to a refusal. Without one
// the reply was lost, so the provider may or may not have seen the token.
function answered(error: unknown): boolean {
	return (
		error instanceof AuthMissingError ||
		error instanceof ReconnectRequiredError ||
		(error instanceof Error &&
			'status' in error &&
			typeof error.status === 'number')
	);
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

	const attempt = async (expected: Grant) => {
		const { accountId, accessToken, refreshToken, expiresAt } = expected;
		if (!refreshToken) throw new AuthMissingError(plugin, authType);
		// Without a database lease the flight is the only protection against
		// spending a retained refresh token twice across an access-only change.
		const leased = Boolean(keys.claimOAuthRefresh && keys.saveManagedTokens);
		const tokenId = createHash('sha256')
			.update(
				JSON.stringify([accountId, leased ? accessToken : null, refreshToken]),
			)
			.digest('base64url');
		return refreshFlight(
			keys,
			`${authType}:${plugin}:${tenantId}:${tokenId}`,
			async () => {
				const original: ManagedGrant = { accountId, accessToken, refreshToken };
				if (keys.claimOAuthRefresh && keys.saveManagedTokens) {
					const claim = await keys.claimOAuthRefresh(original);
					if ('successor' in claim) return { successor: claim.successor };
					original.lease = claim.lease;
					original.accountId = claim.accountId;
				} else {
					const current = await readGrant(keys);
					if (!sameGrant(expected, current)) return { observed: current };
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
						source: expected,
						next: {
							accountId: original.accountId,
							accessToken: tokens.access_token,
							refreshToken: tokens.refresh_token || refreshToken,
							expiresAt: String(expiry),
						},
					};
				} catch (error) {
					if (original.lease) {
						const marked = keys.failOAuthRefresh?.(
							original,
							answered(error) ? 'failed' : 'unknown',
						);
						// A reconnect can replace the grant while we wait. Report that
						// conflict instead of the timeout of a request nobody needs.
						if (error instanceof OAuthRefreshTimeoutError) await marked;
						else await marked?.catch(() => {});
					}
					throw error;
				}
			},
		);
	};

	const renew = async (expected: Grant, forced = false): Promise<Grant> => {
		let result = await attempt(expected);
		// A stale caller may have led the flight. Only retry a preflight
		// mismatch, when no exchange ran and this caller owns the observed grant.
		if (result.observed && sameGrant(expected, result.observed))
			result = await attempt(expected);
		if (result.observed) {
			const changed =
				expected.accountId === result.observed.accountId
					? 'credentials'
					: 'account';
			throw new Error(`${kind} ${changed} changed during refresh`);
		}
		if (!result.successor) {
			assertSameGrant(kind, expected, result.source);
			return result.next;
		}
		const { accessToken, refreshToken } = expected;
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
