import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';

/**
 * Sage Intacct's OAuth 2.0 endpoints (authorization-and-security/oauth2).
 * Tokens are JWTs that name the company, the user and the entity.
 */
export const SAGEINTACCT_AUTHORIZE_URL =
	'https://api.intacct.com/ia/api/v1/oauth2/authorize';
export const SAGEINTACCT_TOKEN_URL =
	'https://api.intacct.com/ia/api/v1/oauth2/token';

/** `offline_access` adds a refresh token to the authorization code grant. */
export const SAGEINTACCT_SCOPES = ['offline_access'];

/**
 * The web services user the client credentials grant signs in as:
 * `userId@companyId`, or `userId@companyId|entityId` for one entity of a
 * multi-entity company.
 */
const USERNAME = /^[^@\s|]+@[^@\s|]+(\|[^@|]+)?$/;

/** A cached token is replaced this long before it expires. */
const REFRESH_MARGIN_MS = 5 * 60_000;

/** How many tenants keep a cached token; the oldest goes first. */
const MAX_CACHED_TENANTS = 256;

const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.coerce.number().positive(),
});

export type SageIntacctAppCredential = {
	clientId: string;
	clientSecret: string;
	username: string;
};

type Token = { accessToken: string; expiresAt: number };

function sameCredential(
	a: SageIntacctAppCredential,
	b: SageIntacctAppCredential,
): boolean {
	return (
		a.clientId === b.clientId &&
		a.clientSecret === b.clientSecret &&
		a.username === b.username
	);
}

// `unknown` because the token endpoint's error body is untrusted JSON.
function recordOf(value: unknown): Record<string, unknown> | undefined {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

/**
 * Intacct's reason for a refused token request, with its code (Y75): the
 * OAuth `error`/`error_description` pair, or Intacct's own `ia::error`
 * (`code`, `message`, `errorId`). The client id is never quoted back.
 */
// `unknown` because the token endpoint's error body is untrusted JSON.
export function tokenReason(
	body: unknown,
	clientId: string,
): string | undefined {
	const outer = recordOf(body) ?? {};
	const fields =
		recordOf(outer['ia::error']) ??
		recordOf(recordOf(outer['ia::result'])?.['ia::error']);
	const parts = fields
		? [fields.code, fields.message, fields.errorId]
		: [outer.error_description, outer.error];
	const texts = parts
		.filter(
			(part): part is string => typeof part === 'string' && part.length > 0,
		)
		.map((part) => part.replaceAll(clientId, '[client id]'));
	if (texts.length === 0) return undefined;
	if (!fields && texts.length === 2) return `${texts[0]} (${texts[1]})`;
	return texts.join(' ');
}

/**
 * Client credentials sign-in (no user interaction): the app's client id and
 * secret and the web services user it acts as, sent as JSON to the token
 * endpoint. The company must authorize the app's sender ID (Company >
 * Security > Web Services authorizations). A token lasts 12 hours
 * (`expires_in` 43200).
 */
async function mint(credential: SageIntacctAppCredential): Promise<Token> {
	const response = await fetch(SAGEINTACCT_TOKEN_URL, {
		method: 'POST',
		headers: {
			'content-type': 'application/json',
			accept: 'application/json',
		},
		body: JSON.stringify({
			grant_type: 'client_credentials',
			client_id: credential.clientId,
			client_secret: credential.clientSecret,
			username: credential.username,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).catch(() => {
		throw new Error('Could not reach the Sage Intacct token endpoint');
	});
	// `unknown` because the body is untrusted JSON until parsed.
	const body: unknown = await response.json().catch(() => undefined);
	if (!response.ok) {
		const reason = tokenReason(body, credential.clientId);
		// 400/401 (a wrong secret, an unknown user, an unauthorized sender ID):
		// ask the account to connect again, with Intacct's reason.
		if (response.status === 400 || response.status === 401) {
			const error = new AuthMissingError('sageintacct', 'api_key');
			if (reason) error.message = `${error.message} Sage Intacct: ${reason}`;
			throw error;
		}
		throw new Error(
			`Sage Intacct token request failed with HTTP ${response.status}${reason ? `: ${reason}` : ''}`,
		);
	}
	const parsed = tokenResponse.safeParse(body);
	if (!parsed.success) {
		throw new Error('Invalid Sage Intacct token response');
	}
	return {
		accessToken: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1000,
	};
}

/** Refuses a username that is not `userId@companyId` (with an optional `|entityId`). */
export function checkUsername(username: string): string {
	const value = username.trim();
	if (!USERNAME.test(value)) {
		throw new Error(
			'Sage Intacct username must be the web services user and company: userId@companyId, or userId@companyId|entityId',
		);
	}
	return value;
}

/** Every resolver's way to drop a token Intacct refused (`forgetSageIntacctToken`). */
const forgetters = new Set<(accessToken: string) => void>();

/**
 * Drops a token Intacct answered 401 to (revoked, a rotated secret), so the
 * next call mints a new one instead of reusing it until it expires (Y63).
 */
export function forgetSageIntacctToken(accessToken: string): void {
	for (const drop of forgetters) drop(accessToken);
}

/**
 * Keeps one token per tenant and mints a new one five minutes before it
 * expires, when the client id, secret or user changes, when Intacct refused
 * it (`forgetSageIntacctToken`), or when `fresh` asks for one (core's
 * one-time refresh after a 401). Concurrent calls share one token request; a
 * failed one is removed, so a later call tries again.
 */
export function createSageIntacctTokenResolver() {
	const cache = new Map<
		string,
		{ credential: SageIntacctAppCredential; next: Promise<Token> }
	>();
	/** Which tenant a minted token belongs to, to drop it when Intacct refuses it. */
	const tenantOf = new Map<string, string>();
	forgetters.add((accessToken) => {
		const tenant = tenantOf.get(accessToken);
		if (tenant === undefined) return;
		tenantOf.delete(accessToken);
		cache.delete(tenant);
	});
	return async function resolve(
		tenant: string,
		credential: SageIntacctAppCredential,
		fresh = false,
	): Promise<string> {
		if (fresh) cache.delete(tenant);
		for (;;) {
			const cached = cache.get(tenant);
			if (cached && sameCredential(cached.credential, credential)) {
				const token = await cached.next;
				if (token.expiresAt > Date.now() + REFRESH_MARGIN_MS) {
					return token.accessToken;
				}
				if (cache.get(tenant) !== cached) continue;
			}
			const entry = { credential, next: mint(credential) };
			cache.delete(tenant);
			cache.set(tenant, entry);
			if (cache.size > MAX_CACHED_TENANTS) {
				const oldest = cache.keys().next().value;
				if (oldest !== undefined) cache.delete(oldest);
			}
			try {
				const { accessToken } = await entry.next;
				tenantOf.set(accessToken, tenant);
				if (tenantOf.size > MAX_CACHED_TENANTS) {
					const oldest = tenantOf.keys().next().value;
					if (oldest !== undefined) tenantOf.delete(oldest);
				}
				return accessToken;
			} catch (error) {
				if (cache.get(tenant) === entry) cache.delete(tenant);
				throw error;
			}
		}
	};
}
