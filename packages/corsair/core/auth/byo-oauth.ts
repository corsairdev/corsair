import { createHash } from 'node:crypto';
import { AuthMissingError } from './errors/auth-missing';
import type { RefreshedTokens } from './oauth-token-cache';
import {
	cacheRefreshedTokens,
	isAccessTokenFresh,
	rotationFingerprint,
} from './oauth-token-cache';
import { refreshFlight } from './single-flight';
import type { AccountKeyManagerFor } from './types';

type Keys = AccountKeyManagerFor<'oauth_2'>;

async function readGrant(keys: Keys) {
	// The SDK key manager shares one account snapshot across concurrent getters.
	const [accountId, accessToken, refreshToken, expiresAt, binding] =
		await Promise.all([
			keys.getManagedAccountId?.(),
			keys.get_access_token(),
			// Access-only managers can serve a fresh token. A retry still requires a grant.
			keys.get_refresh_token?.() ?? null,
			keys.get_expires_at(),
			keys.getByoRefreshContext?.(),
		]);
	return { accountId, accessToken, refreshToken, expiresAt, binding };
}

type Grant = Awaited<ReturnType<typeof readGrant>>;

function sameAccount(expected: Grant, current: Grant) {
	return (
		expected.accountId === current.accountId ||
		(current.binding && expected.accountId === current.binding.unnamedAccountId)
	);
}

function isSuccessor(expected: Grant, current: Grant) {
	return (
		current.binding?.rotation &&
		sameAccount(expected, current) &&
		current.accessToken &&
		(current.accessToken !== expected.accessToken ||
			current.refreshToken !== expected.refreshToken) &&
		(!current.expiresAt || Number(current.expiresAt) > Date.now() / 1000) &&
		current.binding.rotation === rotationFingerprint(expected, current)
	);
}

function assertSameGrant(expected: Grant, current: Grant) {
	// Local OAuth callbacks can reuse an unnamed row (or a stable account
	// label). The login id alone cannot distinguish a new grant in that row.
	if (
		!sameAccount(expected, current) ||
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
		// A 401 and an expiry share the same rotating token. A different
		// refresh token on this row can proceed while the first is in flight.
		const tokenId = createHash('sha256')
			.update(expected.refreshToken ?? '')
			.digest('base64url');
		const result = await refreshFlight(
			keys,
			`byo:${plugin}:${tenantId}:${tokenId}`,
			async () => {
				const current = await readGrant(keys);
				// Another worker may have finished while this request was
				// waiting for its 401. Never infer a rotation from a new token alone.
				if (isSuccessor(expected, current)) {
					return { current: expected, next: current };
				}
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
						binding: undefined,
						accessToken: tokens.access_token,
						refreshToken: tokens.refresh_token || refreshToken,
						expiresAt: String(expiry),
					},
				};
			},
		);
		// The original caller can still hold the unnamed snapshot after Hub
		// names the row. A named joiner must verify the committed rotation
		// under its own identity before using the result of that flight.
		if (
			result.current.binding &&
			result.current.accountId === result.current.binding.unnamedAccountId &&
			expected.accountId !== result.current.accountId
		) {
			const saved = await readGrant(keys);
			if (isSuccessor(expected, saved)) return saved;
		}
		assertSameGrant(expected, result.current);
		return result.next;
	};

	let grant = selected;
	if (options?.retryTarget) {
		Object.assign(options.retryTarget, {
			_refreshAuth: async () => {
				grant = await renew(grant);
				return grant.accessToken!;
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
