import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';

/**
 * Halo's OAuth 2.0 client credentials grant (api.usehalo.com, "Authorisation"):
 * an API application's Client ID and Secret are exchanged at the instance's
 * own authorisation server, `https://<host>/auth/token` (client_secret_post),
 * for a Bearer token that lasts `expires_in` seconds (32400, nine hours, on a
 * live instance). Hosted instances that show a Tenant on their Halo API page
 * take it as `?tenant=`. A new token is minted the same way.
 */
export function halopsaTokenUrl(host: string, tenant?: string): string {
	const url = new URL(`https://${host}/auth/token`);
	if (tenant) url.searchParams.set('tenant', tenant);
	return url.toString();
}

/** The scope asked for when none is stored: everything the application allows. */
export const HALOPSA_DEFAULT_SCOPE = 'all';

/** A cached token is replaced this long before it expires. */
const REFRESH_MARGIN_MS = 60_000;

const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});

export type HaloPSAClientCredential = {
	host: string;
	tenant?: string;
	clientId: string;
	clientSecret: string;
	scope?: string;
};
type Token = { accessToken: string; expiresAt: number };

function sameCredential(
	a: HaloPSAClientCredential,
	b: HaloPSAClientCredential,
) {
	return (
		a.host === b.host &&
		a.tenant === b.tenant &&
		a.clientId === b.clientId &&
		a.clientSecret === b.clientSecret &&
		a.scope === b.scope
	);
}

async function mint(credential: HaloPSAClientCredential): Promise<Token> {
	const response = await fetch(
		halopsaTokenUrl(credential.host, credential.tenant),
		{
			method: 'POST',
			headers: {
				'content-type': 'application/x-www-form-urlencoded',
				accept: 'application/json',
			},
			body: new URLSearchParams({
				grant_type: 'client_credentials',
				client_id: credential.clientId,
				client_secret: credential.clientSecret,
				scope: credential.scope || HALOPSA_DEFAULT_SCOPE,
			}),
			redirect: 'error',
			signal: AbortSignal.timeout(15_000),
		},
	).catch(() => {
		throw new Error('Could not reach the HaloPSA token endpoint');
	});
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		// 401 invalid_client (a revoked or mistyped credential) or 400 (such as
		// invalid_scope): ask the account to connect again.
		if (response.status === 400 || response.status === 401) {
			throw new AuthMissingError('halopsa', 'api_key');
		}
		throw new Error(
			`HaloPSA token exchange failed with HTTP ${response.status}`,
		);
	}
	const parsed = tokenResponse.safeParse(
		await response.json().catch(() => undefined),
	);
	if (!parsed.success) throw new Error('Invalid HaloPSA token response');
	return {
		accessToken: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1000,
	};
}

/**
 * Keeps one access token per tenant, minted from that tenant's client
 * credential, and mints a new one a minute before it expires or when the
 * credential, host, Halo tenant or scope changes. Concurrent calls share one
 * exchange: the pending exchange is published before it is awaited, a call
 * that finds it waits for the same result (and the same failure), and a call
 * that resumes to find another call has replaced the entry joins that one.
 * A failed exchange is removed, so a later call tries again.
 */
export function createHaloPSATokenResolver() {
	const cache = new Map<
		string,
		{ credential: HaloPSAClientCredential; next: Promise<Token> }
	>();
	return async function resolve(
		tenant: string,
		credential: HaloPSAClientCredential,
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
			if (cache.size > 256) {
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
