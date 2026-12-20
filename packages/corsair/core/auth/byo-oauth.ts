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

function verifiedRotation(expected: Grant, current: Grant) {
	return (
		current.binding?.rotation &&
		sameAccount(expected, current) &&
		current.accessToken &&
		(!current.expiresAt || Number(current.expiresAt) > Date.now() / 1000) &&
		current.binding.rotation === rotationFingerprint(expected, current)
	);
}

function sameGrant(expected: Grant, current: Grant) {
	// Local OAuth callbacks can reuse an unnamed row (or a stable account
	// label). The login id alone cannot distinguish a new grant in that row.
	return (
		sameAccount(expected, current) &&
		expected.accessToken === current.accessToken &&
		expected.refreshToken === current.refreshToken
	);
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

	const attempt = (expected: Grant) => {
		// A 401 and an expiry share the same rotating token. A different
		// refresh token on this row can proceed while the first is in flight.
		const tokenId = createHash('sha256')
			.update(expected.refreshToken ?? '')
			.digest('base64url');
		return refreshFlight(
			keys,
			`byo:${plugin}:${tenantId}:${tokenId}`,
			async () => {
				const current = await readGrant(keys);
				// No exchange took place. Each caller must compare this observation
				// with its own snapshot, including callers that joined a stale 401.
				if (!sameGrant(expected, current)) return { observed: current };
				const { accountId, accessToken, refreshToken, expiresAt } = current;
				if (!refreshToken) throw new AuthMissingError(plugin, 'oauth_2');
				// An account can be reconnected by another writer. Individual
				// setters cannot publish its rotation conditionally.
				if (accountId !== undefined && !keys.saveManagedTokens)
					throw new Error('OAuth account refresh requires saveManagedTokens');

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
					if (!sameGrant(current, latest))
						throw new Error('OAuth credentials changed during refresh');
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
	};

	const renew = async (expected: Grant, forced = false): Promise<Grant> => {
		let result = await attempt(expected);
		// A reconnect can keep the same refresh token. Only the caller whose
		// grant is still current can start a new flight after a stale leader.
		if (result.observed && sameGrant(expected, result.observed))
			result = await attempt(expected);
		if (result.observed) {
			const saved = result.observed;
			if (!verifiedRotation(expected, saved))
				throw new Error('OAuth credentials changed during refresh');
			// A completed rotation may only have changed the refresh token.
			// An expiry check can reuse the pair, but a delayed 401 still needs
			// one exchange using the verified successor of its spent token.
			if (forced && saved.accessToken === expected.accessToken)
				return renew(saved);
			return saved;
		}
		// The original caller can still hold the unnamed snapshot after Hub
		// names the row. A named joiner must verify the committed rotation
		// under its own identity before using the result of that flight.
		if (
			result.current.binding &&
			result.current.accountId === result.current.binding.unnamedAccountId &&
			expected.accountId !== result.current.accountId
		) {
			const saved = await readGrant(keys);
			// A provider may only extend the expiry of this active flight.
			if (verifiedRotation(expected, saved)) return saved;
		}
		if (!sameGrant(expected, result.current))
			throw new Error('OAuth credentials changed during refresh');
		return result.next;
	};

	let grant = selected;
	if (options?.retryTarget) {
		Object.assign(options.retryTarget, {
			_refreshAuth: async () => {
				grant = await renew(grant, true);
				return grant.accessToken!;
			},
		});
	}
	const fresh = isAccessTokenFresh({
		...selected,
		forceRefresh: options?.forceRefresh,
	});
	if (!fresh) grant = await renew(selected, options?.forceRefresh);
	return {
		accessToken: grant.accessToken as string,
		expiresAt: Number(grant.expiresAt),
		refreshed: !fresh,
	};
}
