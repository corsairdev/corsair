import type { AccountKeyManagerFor } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';

/**
 * Threads user tokens (developers.facebook.com/documentation/threads/get-started/long-lived-tokens):
 * the authorization-code exchange returns a token that lasts one hour and no
 * refresh token. `GET /access_token?grant_type=th_exchange_token` (with the app
 * secret) turns it into a 60-day token, and
 * `GET /refresh_access_token?grant_type=th_refresh_token` extends a 60-day token
 * that is at least 24 hours old. Neither is an OAuth refresh-token grant, so
 * core's getOAuthAccessToken can't run them.
 */
export const THREADS_TOKEN_HOST = 'https://graph.threads.com';

/** Refresh this long before the 60-day token runs out. */
const REFRESH_WINDOW_SECONDS = 5 * 24 * 60 * 60;
const LONG_LIVED_SECONDS = 60 * 24 * 60 * 60;

/** Graph error codes for an access token that is expired, revoked or invalid. */
const INVALID_TOKEN_CODES = new Set([102, 190]);

export type ThreadsOAuthContext = {
	keys: AccountKeyManagerFor<'oauth_2'>;
	tenantId?: string;
};

export class ThreadsTokenError extends Error {
	constructor(
		message: string,
		readonly status: number,
		readonly code?: number,
	) {
		super(message);
		this.name = 'ThreadsTokenError';
	}
}

type TokenReply = { access_token: string; expires_in?: number };

function nowSeconds(): number {
	return Math.floor(Date.now() / 1000);
}

/** The token routes take secrets in the query string, so an error never repeats the URL or a sent value. */
async function callTokenRoute(
	route: 'access_token' | 'refresh_access_token',
	params: Record<string, string>,
): Promise<TokenReply> {
	const url = new URL(`/${route}`, THREADS_TOKEN_HOST);
	for (const [name, value] of Object.entries(params)) {
		url.searchParams.set(name, value);
	}
	const response = await fetch(url, { method: 'GET' });
	let body: unknown;
	try {
		body = await response.json();
	} catch {
		body = undefined;
	}
	const reply = (body ?? {}) as {
		access_token?: unknown;
		expires_in?: unknown;
		error?: { message?: unknown; code?: unknown };
	};
	if (response.ok && typeof reply.access_token === 'string') {
		return {
			access_token: reply.access_token,
			expires_in:
				typeof reply.expires_in === 'number' ? reply.expires_in : undefined,
		};
	}
	const secrets = Object.values(params).filter((value) => value.length >= 8);
	let reason =
		typeof reply.error?.message === 'string'
			? reply.error.message
			: response.statusText || 'request failed';
	for (const secret of secrets)
		reason = reason.split(secret).join('[redacted]');
	const code =
		typeof reply.error?.code === 'number' ? reply.error.code : undefined;
	throw new ThreadsTokenError(
		`Threads ${route} ${response.status}: ${reason}`,
		response.status,
		code,
	);
}

/** Swaps a one-hour sign-in token for a 60-day token. */
export function exchangeThreadsToken(
	shortLivedToken: string,
	clientSecret: string,
): Promise<TokenReply> {
	return callTokenRoute('access_token', {
		grant_type: 'th_exchange_token',
		client_secret: clientSecret,
		access_token: shortLivedToken,
	});
}

/** Extends a 60-day token that is at least a day old. */
export function refreshThreadsToken(
	longLivedToken: string,
): Promise<TokenReply> {
	return callTokenRoute('refresh_access_token', {
		grant_type: 'th_refresh_token',
		access_token: longLivedToken,
	});
}

function isFresh(storedExpiry: string | null | undefined): boolean {
	const expiresAt = storedExpiry ? Number(storedExpiry) : Number.NaN;
	return (
		Number.isFinite(expiresAt) &&
		expiresAt - nowSeconds() > REFRESH_WINDOW_SECONDS
	);
}

async function renew(
	ctx: ThreadsOAuthContext,
	force: boolean,
): Promise<string> {
	const [accessToken, storedExpiry, credentials] = await Promise.all([
		ctx.keys.get_access_token(),
		ctx.keys.get_expires_at(),
		ctx.keys.get_integration_credentials(),
	]);
	if (!accessToken) throw new AuthMissingError('threads', 'oauth_2');
	// Re-checked inside the flight: a concurrent caller may have just saved
	// a renewed token.
	if (!force && isFresh(storedExpiry)) return accessToken;
	const expiresAt = storedExpiry ? Number(storedExpiry) : Number.NaN;
	const known = Number.isFinite(expiresAt);

	let reply: TokenReply;
	try {
		if (!known && credentials.client_secret) {
			// No recorded expiry: the token came straight from sign-in (core stores
			// no expiry because Threads' code exchange returns none).
			try {
				reply = await exchangeThreadsToken(
					accessToken,
					credentials.client_secret,
				);
			} catch (exchangeError) {
				// Already a 60-day token (one pasted in, or an exchange whose
				// expiry failed to save): extending it is the only renewal left.
				try {
					reply = await refreshThreadsToken(accessToken);
				} catch {
					throw exchangeError;
				}
			}
		} else if (!known && !force) {
			// The app secret lives in the Hub, so the exchange can't run here.
			// The token is used as issued; a rejected call renews it below.
			return accessToken;
		} else {
			reply = await refreshThreadsToken(accessToken);
		}
	} catch (error) {
		const stillValid = known && !force && expiresAt > nowSeconds();
		// Threads refuses to extend a token less than a day old; one that has
		// not expired still works.
		if (stillValid) return accessToken;
		if (
			error instanceof ThreadsTokenError &&
			error.code !== undefined &&
			INVALID_TOKEN_CODES.has(error.code)
		) {
			throw new AuthMissingError('threads', 'oauth_2', undefined, {
				connectUrl: null,
				tenantId: ctx.tenantId ?? null,
				reason: 'revoked',
			});
		}
		throw error;
	}

	await ctx.keys.set_access_token(reply.access_token);
	await ctx.keys.set_expires_at(
		String(nowSeconds() + (reply.expires_in ?? LONG_LIVED_SECONDS)),
	);
	return reply.access_token;
}

type AccountFlight = <T>(key: string, run: () => Promise<T>) => Promise<T>;
const flightsByKeys = new WeakMap<object, Map<string, Promise<string>>>();

/**
 * One renewal per account at a time: Threads hands out a new token on each
 * call, and two renewals would race to save different ones. Uses the key
 * manager's own per-account flight when it has one (as core's OAuth refresh
 * does), otherwise one per key-manager object.
 */
function renewOnce(ctx: ThreadsOAuthContext, force: boolean): Promise<string> {
	const key = `threads:${ctx.tenantId ?? 'default'}`;
	const run = () => renew(ctx, force);
	const own = (ctx.keys as { single_flight?: AccountFlight }).single_flight;
	if (typeof own === 'function') return own(key, run);
	let flights = flightsByKeys.get(ctx.keys);
	if (!flights) {
		flights = new Map();
		flightsByKeys.set(ctx.keys, flights);
	}
	const running = flights.get(key);
	if (running) return running;
	const flight = run().finally(() => flights.delete(key));
	flights.set(key, flight);
	return flight;
}

/**
 * The access token for an `oauth_2` Threads account, swapped for a 60-day
 * token after sign-in and renewed five days before it expires. Sets
 * `_refreshAuth` so core renews once and retries when a call is rejected
 * with 401.
 */
export async function getThreadsAccessToken(
	ctx: ThreadsOAuthContext,
): Promise<string> {
	(ctx as Record<string, unknown>)._refreshAuth = () => renewOnce(ctx, true);
	const [accessToken, storedExpiry] = await Promise.all([
		ctx.keys.get_access_token(),
		ctx.keys.get_expires_at(),
	]);
	if (accessToken && isFresh(storedExpiry)) return accessToken;
	return renewOnce(ctx, false);
}
