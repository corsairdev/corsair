import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';
import { ringcentralErrorMessage } from './client';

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

/** A minted token and the extension it belongs to (`owner_id`). */
export type RingCentralToken = {
	accessToken: string;
	expiresAt: number;
	ownerId?: string;
};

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
async function mint(
	credential: RingCentralJwtCredential,
): Promise<RingCentralToken> {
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
	if (!response.ok) throw await exchangeFailure(response, credential);
	const parsed = tokenResponse.safeParse(
		await response.json().catch(() => undefined),
	);
	if (!parsed.success) throw new Error('Invalid RingCentral token response');
	return {
		accessToken: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1000,
		...(parsed.data.owner_id ? { ownerId: parsed.data.owner_id } : {}),
	};
}

/**
 * Replaces each credential inside a token-exchange error body, at any depth,
 * before the message is built from it.
 */
// `unknown` because the body is untrusted provider JSON or text.
function withoutSecrets(value: unknown, secrets: string[], depth = 0): unknown {
	if (typeof value === 'string') {
		let text = value;
		for (const secret of secrets) text = text.split(secret).join('[REDACTED]');
		return text;
	}
	if (depth > 8 || typeof value !== 'object' || value === null) return value;
	if (Array.isArray(value)) {
		return value.map((item) => withoutSecrets(item, secrets, depth + 1));
	}
	return Object.fromEntries(
		Object.entries(value).map(([key, inner]) => [
			key,
			withoutSecrets(inner, secrets, depth + 1),
		]),
	);
}

/**
 * OAuth errors that new credentials fix: an expired, revoked or mistyped JWT
 * (`invalid_grant`, OAU-213 "Token not found") and a wrong client id or
 * secret (`invalid_client`). The account is asked to connect again.
 */
const RECONNECT_ERRORS: ReadonlySet<string> = new Set([
	'invalid_grant',
	'invalid_client',
]);

/**
 * The error for a refused exchange, with RingCentral's reason: its
 * `errors[].errorCode` (OAU-251), `error_description` and OAuth `error`,
 * read the same way as an API error. `invalid_grant` and `invalid_client`
 * (and a 401 without an OAuth error) raise `AuthMissingError` with that
 * reason, so core asks for new credentials; anything else, such as an app
 * that may not use the JWT grant (400 `unauthorized_client`, OAU-251), or a
 * locked account (OAU-147), is a plain error, since connecting again with
 * the same app won't fix it. The JWT, client id and secret never appear in
 * the message, even if RingCentral quotes one back.
 */
async function exchangeFailure(
	response: Response,
	credential: RingCentralJwtCredential,
): Promise<Error> {
	const secrets = [
		credential.jwt,
		credential.clientSecret,
		credential.clientId,
	].filter(Boolean);
	// The credentials go before the message is built and cut to length, so a
	// long JWT quoted back can't leave its first part behind.
	const text = await response.text().catch(() => '');
	// `unknown` because the body is untrusted provider JSON or text.
	let body: unknown = withoutSecrets(text, secrets);
	try {
		body = withoutSecrets(JSON.parse(text), secrets);
	} catch {
		// Not JSON: the reader keeps a plain text body and skips an HTML page.
	}
	let message = ringcentralErrorMessage(
		response.status,
		response.statusText,
		body,
	).replace(/^RingCentral /, 'RingCentral token exchange ');
	for (const secret of secrets)
		message = message.split(secret).join('[REDACTED]');
	const fields =
		typeof body === 'object' && body !== null
			? // `unknown` because the body's fields are narrowed one by one.
				(body as Record<string, unknown>)
			: {};
	const oauth = typeof fields.error === 'string' ? fields.error : undefined;
	if (
		(response.status === 400 || response.status === 401) &&
		((oauth !== undefined && RECONNECT_ERRORS.has(oauth)) ||
			(oauth === undefined && response.status === 401))
	) {
		return new AuthMissingError('ringcentral', 'api_key', message, {
			connectUrl: null,
			tenantId: null,
			...(oauth === 'invalid_grant' ? { reason: 'revoked' as const } : {}),
		});
	}
	if (oauth === 'unauthorized_client') {
		message +=
			". The app must allow the JWT grant (Developer Console: the app's Auth settings)";
	}
	if (response.status === 429 || response.status === 503) {
		const wait = response.headers.get('retry-after');
		if (wait && /^\d+$/.test(wait)) {
			message += `; retry after ${wait} seconds (Auth group: 5 requests a minute)`;
		}
	}
	return new Error(message);
}

/**
 * Keeps one access token per account (the caller's cache key: the tenant and
 * the credential), minted from its JWT credential, and mints a new one a
 * minute before it expires, when the JWT, client id or secret changes, or
 * after RingCentral refused it (`forget`). Concurrent calls share one
 * exchange: the pending exchange is published before it is awaited, a call
 * that finds it waits for the same result (and the same failure), and a call
 * that resumes to find another call has replaced the entry joins that one. A
 * failed exchange is removed, so a later call tries again. RingCentral asks
 * for exactly this: authenticate in one place and share the token, since the
 * Auth group allows 5 a minute.
 */
export function createRingCentralTokenResolver() {
	type Entry = {
		credential: RingCentralJwtCredential;
		next: Promise<RingCentralToken>;
		/** The token, once the exchange answered. */
		token?: RingCentralToken;
		/** RingCentral refused the token (`forget`); eviction alone doesn't set it. */
		forgotten?: boolean;
	};
	const cache = new Map<string, Entry>();
	const resolve = async (
		key: string,
		credential: RingCentralJwtCredential,
	): Promise<RingCentralToken> => {
		for (;;) {
			const cached = cache.get(key);
			if (cached && sameCredential(cached.credential, credential)) {
				// Rejects with the shared exchange's own error when it fails.
				const token = await cached.next;
				// Still good unless RingCentral refused it or it nears expiry. An
				// entry other accounts pushed out of the cache while this call
				// waited still holds a fresh token: no second exchange for it.
				if (
					!cached.forgotten &&
					token.expiresAt > Date.now() + REFRESH_MARGIN_MS
				) {
					return token;
				}
				// Near expiry or forgotten. Another call may have published the
				// replacement while this one waited: join it rather than start a
				// second exchange.
				if (cache.get(key) !== cached && cache.has(key)) continue;
			}
			// No await between the look-up above and this write, so the entry
			// replaced here is the one just checked.
			const entry: Entry = { credential, next: mint(credential) };
			cache.delete(key);
			cache.set(key, entry);
			if (cache.size > MAX_CACHED_TENANTS) {
				const oldest = cache.keys().next().value;
				if (oldest !== undefined) cache.delete(oldest);
			}
			try {
				entry.token = await entry.next;
				return entry.token;
			} catch (error) {
				if (cache.get(key) === entry) cache.delete(key);
				throw error;
			}
		}
	};
	/**
	 * Drops the cached token RingCentral refused (a 401: the session was ended
	 * or the token revoked before it expired), so the next call mints a new
	 * one. A token another call already replaced is left alone.
	 */
	const forget = (key: string, accessToken: string): void => {
		const cached = cache.get(key);
		if (cached?.token?.accessToken === accessToken) {
			cached.forgotten = true;
			cache.delete(key);
		}
	};
	return Object.assign(resolve, { forget });
}
