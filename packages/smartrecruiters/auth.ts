import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';

/**
 * SmartRecruiters' OAuth 2.0 client credentials grant
 * (developers.smartrecruiters.com/docs/authentication-oauth-client-credential):
 * a client ID and secret from the Credential Manager are exchanged at this
 * endpoint (client_secret_post) for a bearer token that lasts `expires_in`
 * seconds (1799 in the docs). A new token is minted the same way.
 */
export const SMARTRECRUITERS_TOKEN_URL =
	'https://api.smartrecruiters.com/identity/oauth/token';

/** A cached token is replaced this long before it expires. */
const REFRESH_MARGIN_MS = 30_000;

const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});

export type SmartRecruitersClientCredential = {
	clientId: string;
	clientSecret: string;
};
type Token = { accessToken: string; expiresAt: number };

async function mint(
	credential: SmartRecruitersClientCredential,
): Promise<Token> {
	const response = await fetch(SMARTRECRUITERS_TOKEN_URL, {
		method: 'POST',
		headers: {
			'content-type': 'application/x-www-form-urlencoded',
			accept: 'application/json',
		},
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			client_id: credential.clientId,
			client_secret: credential.clientSecret,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).catch(() => {
		throw new Error('Could not reach the SmartRecruiters token endpoint');
	});
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		// A revoked or mistyped credential: ask the account to connect again.
		if (response.status === 400 || response.status === 401) {
			throw new AuthMissingError('smartrecruiters', 'api_key');
		}
		throw new Error(
			`SmartRecruiters token exchange failed with HTTP ${response.status}`,
		);
	}
	const parsed = tokenResponse.safeParse(
		await response.json().catch(() => undefined),
	);
	if (!parsed.success)
		throw new Error('Invalid SmartRecruiters token response');
	return {
		accessToken: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1000,
	};
}

/**
 * Keeps one access token per tenant, minted from that tenant's client
 * credential, and mints a new one 30 seconds before it expires or when the
 * credential changes. Concurrent calls share one exchange. `rejected` is a
 * token SmartRecruiters refused while it still looked fresh (revoked or
 * rotated): core passes it once after a 401. If the cache still holds that
 * token, a new one is minted; if another call has already replaced it, every
 * 401 for the same token shares that replacement.
 */
export function createSmartRecruitersTokenResolver() {
	const cache = new Map<
		string,
		{ credential: SmartRecruitersClientCredential; next: Promise<Token> }
	>();
	return async function resolve(
		tenant: string,
		credential: SmartRecruitersClientCredential,
		rejected?: string,
	): Promise<string> {
		for (;;) {
			const cached = cache.get(tenant);
			if (
				!cached ||
				cached.credential.clientId !== credential.clientId ||
				cached.credential.clientSecret !== credential.clientSecret
			) {
				break;
			}
			const token = await cached.next;
			// Replaced while this call waited: look at the replacement instead.
			if (cache.get(tenant) !== cached) continue;
			if (
				token.accessToken !== rejected &&
				token.expiresAt > Date.now() + REFRESH_MARGIN_MS
			) {
				return token.accessToken;
			}
			break;
		}
		const next = mint(credential);
		cache.delete(tenant);
		cache.set(tenant, { credential, next });
		if (cache.size > 256) {
			const oldest = cache.keys().next().value;
			if (oldest !== undefined) cache.delete(oldest);
		}
		try {
			return (await next).accessToken;
		} catch (error) {
			if (cache.get(tenant)?.next === next) cache.delete(tenant);
			throw error;
		}
	};
}
