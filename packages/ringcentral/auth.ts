import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';

/**
 * RingCentral's OAuth endpoints (developers.ringcentral.com/guide/authentication).
 * The developer sandbox was retired on January 1, 2025, so there is one host.
 */
export const RINGCENTRAL_TOKEN_URL =
	'https://platform.ringcentral.com/restapi/oauth/token';
export const RINGCENTRAL_AUTHORIZE_URL =
	'https://platform.ringcentral.com/restapi/oauth/authorize';

/** The grant a JWT credential is exchanged with (RFC 7523). */
export const RINGCENTRAL_JWT_GRANT =
	'urn:ietf:params:oauth:grant-type:jwt-bearer';

/** A cached token is replaced this long before it expires. */
const REFRESH_MARGIN_MS = 60_000;

/** How many tenants keep a cached token; the oldest goes first. */
const MAX_CACHED_TENANTS = 256;

const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
	owner_id: z.string().optional(),
});

export type RingCentralJwtCredential = {
	jwt: string;
	clientId: string;
	clientSecret: string;
};

type Token = { accessToken: string; expiresAt: number };

function sameCredential(
	a: RingCentralJwtCredential,
	b: RingCentralJwtCredential,
): boolean {
	return (
		a.jwt === b.jwt &&
		a.clientId === b.clientId &&
		a.clientSecret === b.clientSecret
	);
}

/**
 * The JWT flow (guide/authentication/jwt-flow): one form POST to the token URL
 * with HTTP Basic (client id and secret), `grant_type` jwt-bearer and the JWT as
 * `assertion`. The answer is a Bearer token that lasts `expires_in` seconds.
 * RingCentral asks clients not to repeat a 400 (bad credential) and to wait
 * out a 429 or 503 (Auth group: 5 requests a minute), so none is retried here.
 */
async function mint(credential: RingCentralJwtCredential): Promise<Token> {
	const basic = Buffer.from(
		`${credential.clientId}:${credential.clientSecret}`,
	).toString('base64');
	const response = await fetch(RINGCENTRAL_TOKEN_URL, {
		method: 'POST',
		headers: {
			'content-type': 'application/x-www-form-urlencoded',
			accept: 'application/json',
			authorization: `Basic ${basic}`,
		},
		body: new URLSearchParams({
			grant_type: RINGCENTRAL_JWT_GRANT,
			assertion: credential.jwt,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).catch(() => {
		throw new Error('Could not reach the RingCentral token endpoint');
	});
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		// 400 invalid_grant (a revoked, expired or mistyped JWT, or a JWT the app
		// may not use) and 401 invalid_client (OAU-140, a wrong client id or
		// secret): ask the account to connect again.
		if (response.status === 400 || response.status === 401) {
			throw new AuthMissingError('ringcentral', 'api_key');
		}
		if (response.status === 429) {
			const wait = response.headers.get('retry-after');
			throw new Error(
				`RingCentral token exchange was rate limited (Auth group, 5 a minute)${wait ? `; retry after ${wait} seconds` : ''}`,
			);
		}
		throw new Error(
			`RingCentral token exchange failed with HTTP ${response.status}`,
		);
	}
	const parsed = tokenResponse.safeParse(
		await response.json().catch(() => undefined),
	);
	if (!parsed.success) throw new Error('Invalid RingCentral token response');
	return {
		accessToken: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1000,
	};
}

/**
 * Keeps one access token per tenant, minted from that tenant's JWT credential,
 * and mints a new one a minute before it expires or when the JWT, client id or
 * secret changes. Concurrent calls share one exchange: the pending exchange is
 * published before it is awaited, a call that finds it waits for the same
 * result (and the same failure), and a call that resumes to find another call
 * has replaced the entry joins that one. A failed exchange is removed, so a
 * later call tries again. RingCentral asks for exactly this: authenticate in
 * one place and share the token, since the Auth group allows 5 a minute.
 */
export function createRingCentralTokenResolver() {
	const cache = new Map<
		string,
		{ credential: RingCentralJwtCredential; next: Promise<Token> }
	>();
	return async function resolve(
		tenant: string,
		credential: RingCentralJwtCredential,
	): Promise<string> {
		for (;;) {
			const cached = cache.get(tenant);
			if (cached && sameCredential(cached.credential, credential)) {
				// Rejects with the shared exchange's own error when it fails.
				const token = await cached.next;
				if (token.expiresAt > Date.now() + REFRESH_MARGIN_MS) {
					return token.accessToken;
				}
				// Near expiry. Another call may have published the replacement while
				// this one waited: join it rather than start a second exchange.
				if (cache.get(tenant) !== cached) continue;
			}
			// No await between the look-up above and this write, so the entry
			// replaced here is the one just checked.
			const entry = { credential, next: mint(credential) };
			cache.delete(tenant);
			cache.set(tenant, entry);
			if (cache.size > MAX_CACHED_TENANTS) {
				const oldest = cache.keys().next().value;
				if (oldest !== undefined) cache.delete(oldest);
			}
			try {
				return (await entry.next).accessToken;
			} catch (error) {
				if (cache.get(tenant) === entry) cache.delete(tenant);
				throw error;
			}
		}
	};
}
