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
	const text = await response.text().catch(() => '');
	// `unknown` because the body is untrusted provider JSON or text.
	let body: unknown = text;
	try {
		body = JSON.parse(text);
	} catch {
		// Not JSON: the reader keeps a plain text body and skips an HTML page.
	}
	let message = ringcentralErrorMessage(
		response.status,
		response.statusText,
		body,
	).replace(/^RingCentral /, 'RingCentral token exchange ');
	for (const secret of [
		credential.jwt,
		credential.clientSecret,
		credential.clientId,
	]) {
		if (secret) message = message.split(secret).join('[REDACTED]');
	}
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
		{ credential: RingCentralJwtCredential; next: Promise<RingCentralToken> }
	>();
	return async function resolve(
		tenant: string,
		credential: RingCentralJwtCredential,
	): Promise<RingCentralToken> {
		for (;;) {
			const cached = cache.get(tenant);
			if (cached && sameCredential(cached.credential, credential)) {
				// Rejects with the shared exchange's own error when it fails.
				const token = await cached.next;
				if (token.expiresAt > Date.now() + REFRESH_MARGIN_MS) {
					return token;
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
				return await entry.next;
			} catch (error) {
				if (cache.get(tenant) === entry) cache.delete(tenant);
				throw error;
			}
		}
	};
}
