import { createHash } from 'node:crypto';
import type { RefreshClaim } from './oauth-refresh-lease';

// Shared local-cache mechanics for OAuth access tokens, used by every refresh
// path (hub-side BYO, local BYO, and — after B4 — managed). Keeps the freshness
// buffer and the persist-rotation tail in one place instead of per-path copies.

export const TOKEN_REFRESH_BUFFER_SECONDS = 5 * 60;

export function isAccessTokenFresh(input: {
	accessToken?: string | null;
	expiresAt?: string | null;
	now?: number;
	forceRefresh?: boolean;
}): boolean {
	if (input.forceRefresh) return false;
	if (!input.accessToken) return false;
	// A non-expiring token (Notion et al.) carries no expires_at — a present access
	// token is fresh. If a provider that really does expire ever omits it, the call
	// gets a 401 and the endpoint's 401-retry forces a refresh.
	if (!input.expiresAt) return true;
	const now = input.now ?? Math.floor(Date.now() / 1000);
	return Number(input.expiresAt) > now + TOKEN_REFRESH_BUFFER_SECONDS;
}

export type RefreshedTokens = {
	access_token: string;
	refresh_token?: string;
	expires_in?: number;
	scope?: string;
};

export type ManagedGrant = {
	lease?: string;
	accountId?: string;
	accessToken: string | null;
	refreshToken: string;
};

// A delayed 401 may use the direct successor of its original pair. Bind both
// ends so that even a token replaced outside the SDK invalidates the proof.
export function rotationFingerprint(
	previous: { accessToken: string | null; refreshToken: string | null },
	current: { accessToken: string | null; refreshToken: string | null },
) {
	return createHash('sha256')
		.update(
			JSON.stringify([
				previous.accessToken,
				previous.refreshToken,
				current.accessToken,
				current.refreshToken,
			]),
		)
		.digest('base64url');
}

export type ManagedTokenStore = {
	/** Coordinate workers sharing the account database before spending a refresh token. */
	claimOAuthRefresh?: (expected: ManagedGrant) => Promise<RefreshClaim>;
	/** After `failed` a new request may claim at once. After `unknown` it waits for the lease to expire. */
	failOAuthRefresh?: (
		expected: ManagedGrant,
		outcome?: 'failed' | 'unknown',
	) => Promise<void>;
	/** Opaque identity from the same snapshot as the token getters. Changes when the provider login changes, even if its row is reused. */
	getManagedAccountId?: () => Promise<string>;
	/** Publish a delivery or compare the original grant and commit a rotation atomically.
	 * Required for managed and BYO refresh whenever getManagedAccountId returns an ID.
	 * Setter-only stores must have exclusive ownership during refresh. */
	saveManagedTokens?: (
		tokens: RefreshedTokens,
		expiresAt?: string,
		expectedGrant?: ManagedGrant,
	) => Promise<void>;
};

type TokenCacheKeys = ManagedTokenStore & {
	get_access_token?: () => Promise<string | null>;
	get_refresh_token?: () => Promise<string | null>;
	set_access_token: (value: string) => Promise<void>;
	set_expires_at: (value: string) => Promise<void>;
	set_refresh_token: (value: string) => Promise<void>;
	set_scope: (value: string) => Promise<void>;
};

// Persists rotated tokens to the account and returns the new absolute expiry
// (seconds). When the provider omits expires_in, keeps the previous expiry only
// if it is still in the future, else falls back to one hour — never a past
// expiry, which would make the freshly minted token read stale on the next call.
export async function cacheRefreshedTokens(
	keys: TokenCacheKeys,
	tokens: RefreshedTokens,
	prevExpiresAt?: string | null,
	expectedGrant?: ManagedGrant,
): Promise<number> {
	const now = Math.floor(Date.now() / 1000);
	const prev = prevExpiresAt ? Number(prevExpiresAt) : Number.NaN;
	const nextExpiresAt =
		typeof tokens.expires_in === 'number'
			? now + tokens.expires_in
			: Number.isFinite(prev) && prev > now
				? prev
				: now + 3600;

	if (keys.saveManagedTokens && expectedGrant) {
		await keys.saveManagedTokens(tokens, String(nextExpiresAt), expectedGrant);
		return nextExpiresAt;
	}

	// A legacy manager can expose individual setters only. Stop if a different
	// grant appears between writes. Only saveManagedTokens can make the whole
	// update atomic against a writer racing inside an individual setter.
	const checkGrant = async (rotated = false) => {
		if (!expectedGrant || !keys.get_access_token || !keys.get_refresh_token)
			return;
		const [accountId, access, refresh] = await Promise.all([
			keys.getManagedAccountId?.(),
			keys.get_access_token(),
			keys.get_refresh_token(),
		]);
		// Some custom managers expose the original snapshot for the whole call.
		const original =
			access === expectedGrant.accessToken &&
			refresh === expectedGrant.refreshToken;
		const written =
			access === tokens.access_token &&
			refresh ===
				(rotated && tokens.refresh_token
					? tokens.refresh_token
					: expectedGrant.refreshToken);
		if (accountId !== expectedGrant.accountId || (!original && !written))
			throw new Error('OAuth credentials changed during refresh');
	};
	await keys.set_access_token(tokens.access_token);
	await checkGrant();
	if (tokens.refresh_token) {
		await keys.set_refresh_token(tokens.refresh_token);
		await checkGrant(true);
	}
	await keys.set_expires_at(String(nextExpiresAt));
	await checkGrant(true);
	if (tokens.scope) {
		await keys.set_scope(tokens.scope);
		await checkGrant(true);
	}

	return nextExpiresAt;
}
