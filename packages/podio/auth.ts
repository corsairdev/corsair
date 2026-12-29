import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';
import { podioErrorMessage } from './client';

/**
 * Podio's OAuth endpoints (developers.podio.com/authentication). Token calls
 * go form-encoded to `/oauth/token` with the client id and secret in the
 * body, as Podio's own PHP client sends them (podio-php
 * `PodioClient::authenticate`, `oauth_request`); the reference pages show
 * the same grants on `/oauth/token/v2` with JSON.
 */
export const PODIO_TOKEN_URL = 'https://api.podio.com/oauth/token';
export const PODIO_AUTHORIZE_URL = 'https://podio.com/oauth/authorize';

/** The scope Podio grants when none is asked for ("global:all", Scopes & Permissions). */
export const PODIO_DEFAULT_SCOPE = 'global:all';

/** A cached token is replaced this long before it expires (8 hours). */
const REFRESH_MARGIN_MS = 5 * 60_000;

/** How many accounts keep a cached token; the oldest goes first. */
const MAX_CACHED_ACCOUNTS = 256;

const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});

/** An app authentication: the app's id and token, and the API key's client id and secret. */
export type PodioAppCredential = {
	appId: string;
	appToken: string;
	clientId: string;
	clientSecret: string;
};

export type PodioToken = {
	accessToken: string;
	expiresAt: number;
};

function sameCredential(a: PodioAppCredential, b: PodioAppCredential): boolean {
	return (
		a.appId === b.appId &&
		a.appToken === b.appToken &&
		a.clientId === b.clientId &&
		a.clientSecret === b.clientSecret
	);
}

/**
 * The app authentication flow (developers.podio.com/authentication/app_auth):
 * one POST with `grant_type=app`, the app id and app token, and the client id
 * and secret. The answer is a token for that one app that lasts `expires_in`
 * seconds (8 hours). Podio rate-limits the token endpoint harder than the
 * API, so a refused exchange is never retried here.
 */
async function mint(credential: PodioAppCredential): Promise<PodioToken> {
	const response = await fetch(PODIO_TOKEN_URL, {
		method: 'POST',
		headers: {
			'content-type': 'application/x-www-form-urlencoded',
			accept: 'application/json',
		},
		body: new URLSearchParams({
			grant_type: 'app',
			app_id: credential.appId,
			app_token: credential.appToken,
			client_id: credential.clientId,
			client_secret: credential.clientSecret,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).catch(() => {
		throw new Error('Could not reach the Podio token endpoint');
	});
	if (!response.ok) throw await exchangeFailure(response, credential);
	const parsed = tokenResponse.safeParse(
		await response.json().catch(() => undefined),
	);
	if (!parsed.success) throw new Error('Invalid Podio token response');
	return {
		accessToken: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1000,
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
		Object.entries(value)
			// Podio echoes the request (`request: { url, query_string, method }`).
			.filter(([key]) => key !== 'request')
			.map(([key, inner]) => [key, withoutSecrets(inner, secrets, depth + 1)]),
	);
}

/**
 * The error for a refused exchange, with Podio's reason (`error_description`
 * and its `error` code). Wrong credentials (`invalid_grant`, `invalid_client`
 * or `unauthorized` on 400/401: a mistyped or regenerated app token, a wrong
 * client id or secret) raise `AuthMissingError` with that reason, so core
 * asks for new credentials; anything else (a 420 rate limit on the token
 * endpoint, a server error) is a plain error, since connecting again won't fix
 * it. The app token, client id and secret never appear in the message.
 */
async function exchangeFailure(
	response: Response,
	credential: PodioAppCredential,
): Promise<Error> {
	const secrets = [
		credential.appToken,
		credential.clientSecret,
		credential.clientId,
	].filter((secret) => secret.length > 0);
	const text = await response.text().catch(() => '');
	// `unknown` because the body is untrusted provider JSON or text.
	let body: unknown = withoutSecrets(text, secrets);
	try {
		body = withoutSecrets(JSON.parse(text), secrets);
	} catch {
		// Not JSON: the reader keeps a plain text body and skips an HTML page.
	}
	let message = podioErrorMessage(
		response.status,
		response.statusText,
		body,
	).replace(/^Podio /, 'Podio token exchange ');
	for (const secret of secrets)
		message = message.split(secret).join('[REDACTED]');
	const fields =
		typeof body === 'object' && body !== null
			? // `unknown` because the body's fields are narrowed one by one.
				(body as Record<string, unknown>)
			: {};
	const code = typeof fields.error === 'string' ? fields.error : undefined;
	if (
		(response.status === 400 || response.status === 401) &&
		(code === undefined ||
			code === 'invalid_grant' ||
			code === 'invalid_client' ||
			code === 'unauthorized')
	) {
		return new AuthMissingError('podio', 'api_key', message, {
			connectUrl: null,
			tenantId: null,
			...(code === 'invalid_grant' ? { reason: 'revoked' as const } : {}),
		});
	}
	return new Error(message);
}

/**
 * Keeps one access token per account (the caller's cache key: the tenant and
 * the credential) and mints a new one five minutes before it expires, when
 * any part of the credential changes, or after Podio refused it (`forget`).
 * Concurrent calls share one exchange: the pending exchange is published
 * before it is awaited, a call that finds it waits for the same result (and
 * the same failure), and a call that resumes to find another call has
 * replaced the entry joins that one. A failed exchange is removed, so a later
 * call tries again. Podio asks clients to keep and reuse tokens ("you need NOT
 * request a new token with each new API call").
 */
export function createPodioTokenResolver() {
	type Entry = {
		credential: PodioAppCredential;
		next: Promise<PodioToken>;
		/** The token, once the exchange answered. */
		token?: PodioToken;
	};
	const cache = new Map<string, Entry>();
	const resolve = async (
		key: string,
		credential: PodioAppCredential,
	): Promise<PodioToken> => {
		for (;;) {
			const cached = cache.get(key);
			if (cached && sameCredential(cached.credential, credential)) {
				// Rejects with the shared exchange's own error when it fails.
				const token = await cached.next;
				if (
					cache.get(key) === cached &&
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
			if (cache.size > MAX_CACHED_ACCOUNTS) {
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
	 * Drops the cached token Podio refused (a 401 `invalid_token` or
	 * `expired_token`), so the next call mints a new one. A token another
	 * call already replaced is left alone.
	 */
	const forget = (key: string, accessToken: string): void => {
		const cached = cache.get(key);
		if (cached?.token?.accessToken === accessToken) cache.delete(key);
	};
	return Object.assign(resolve, { forget });
}
