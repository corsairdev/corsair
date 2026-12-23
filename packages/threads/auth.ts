import { createHash } from 'node:crypto';
import type { AccountKeyManagerFor } from 'corsair/core';
import { AuthMissingError, ReconnectRequiredError } from 'corsair/core';
import { ApiError } from 'corsair/http';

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
/** One deadline for a token call's headers and body. */
const TOKEN_CALL_TIMEOUT_MS = 15_000;

/** Graph error codes for an access token that is expired, revoked or invalid. */
const INVALID_TOKEN_CODES = new Set([102, 190]);
/** Graph rate-limit codes: the call was refused for now, not for good. */
const RATE_LIMIT_CODES = new Set([4, 17, 32, 613]);

/**
 * Extra `oauth_2` account field: `<SHA-256 prefix of the token>:<expiry>`, the
 * token's expiry together with the token it belongs to. A sign-in saves its
 * new token but keeps the old field (Threads' code exchange returns no
 * `expires_in`), so an expiry saved for another token is ignored and the new
 * token is swapped like any sign-in token. The expiry lives here, not in
 * `expires_at` alone, so one write saves it with its token's fingerprint.
 */
export const THREADS_OAUTH_ACCOUNT_FIELDS = ['token_fingerprint'] as const;

export type ThreadsOAuthContext = {
	keys: AccountKeyManagerFor<
		'oauth_2',
		{ oauth_2: { account: typeof THREADS_OAUTH_ACCOUNT_FIELDS } }
	>;
	tenantId?: string;
};

export class ThreadsTokenError extends Error {
	constructor(
		message: string,
		/** The HTTP status, or 0 when Threads never answered. */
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

export function tokenFingerprint(token: string): string {
	return createHash('sha256').update(token).digest('hex').slice(0, 16);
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
	// The renewal is shared by every call on the account, so a stalled answer
	// must end it: the signal also stops reading a body that never finishes.
	const signal = AbortSignal.timeout(TOKEN_CALL_TIMEOUT_MS);
	let response: Response;
	let body: unknown;
	try {
		response = await fetch(url, { method: 'GET', signal });
		try {
			body = await response.json();
		} catch (error) {
			if (signal.aborted) throw error;
			body = undefined;
		}
	} catch (error) {
		if (signal.aborted) {
			throw new ThreadsTokenError(
				`Threads ${route} timed out after ${TOKEN_CALL_TIMEOUT_MS / 1000} s`,
				0,
			);
		}
		throw error;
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

/** Threads called the token expired, revoked or invalid. */
function isRejectedToken(error: unknown): boolean {
	return (
		error instanceof ThreadsTokenError &&
		error.code !== undefined &&
		INVALID_TOKEN_CODES.has(error.code)
	);
}

/** No answer, a rate limit or a server error: the same call may work later. */
function isTransient(error: unknown): boolean {
	if (!(error instanceof ThreadsTokenError)) return true;
	return (
		error.status === 0 ||
		error.status === 429 ||
		error.status >= 500 ||
		(error.code !== undefined && RATE_LIMIT_CODES.has(error.code))
	);
}

/** The `token_fingerprint` value that saves `expiresAt` for `accessToken`. */
export function tokenExpiryField(
	accessToken: string,
	expiresAt: number,
): string {
	return `${tokenFingerprint(accessToken)}:${expiresAt}`;
}

/** The stored expiry, when it was saved for this token. */
function expiryOf(
	accessToken: string,
	field: string | null | undefined,
): number | undefined {
	const separator = field?.indexOf(':') ?? -1;
	if (
		!field ||
		separator < 0 ||
		field.slice(0, separator) !== tokenFingerprint(accessToken)
	) {
		return undefined;
	}
	const expiresAt = Number(field.slice(separator + 1));
	return Number.isFinite(expiresAt) && expiresAt > 0 ? expiresAt : undefined;
}

function isFresh(expiresAt: number | undefined): boolean {
	return (
		expiresAt !== undefined && expiresAt - nowSeconds() > REFRESH_WINDOW_SECONDS
	);
}

async function renew(
	ctx: ThreadsOAuthContext,
	force: boolean,
): Promise<string> {
	const [accessToken, field, credentials] = await Promise.all([
		ctx.keys.get_access_token(),
		ctx.keys.get_token_fingerprint(),
		ctx.keys.get_integration_credentials(),
	]);
	if (!accessToken) throw new AuthMissingError('threads', 'oauth_2');
	const expiresAt = expiryOf(accessToken, field);
	// Re-checked inside the flight: a concurrent caller may have just saved
	// a renewed token.
	if (!force && isFresh(expiresAt)) return accessToken;

	let reply: TokenReply;
	try {
		if (expiresAt === undefined && credentials.client_secret) {
			// No expiry for this token: it came straight from sign-in (core
			// stores no expiry because Threads' code exchange returns none).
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
				} catch (refreshError) {
					// The exchange refuses a 60-day token, so for one its error says
					// nothing. A refresh that found the token rejected, or got no
					// usable answer, is the failure to report; otherwise the
					// exchange's (a wrong app secret, say).
					throw isRejectedToken(refreshError) || isTransient(refreshError)
						? refreshError
						: exchangeError;
				}
			}
		} else if (expiresAt === undefined && !force) {
			// The app secret lives in the Hub, so the exchange can't run here.
			// The token is used as issued; a rejected call renews it below.
			return accessToken;
		} else {
			reply = await refreshThreadsToken(accessToken);
		}
	} catch (error) {
		// Checked first: a token Threads just called invalid is never handed back.
		if (isRejectedToken(error)) {
			throw new AuthMissingError('threads', 'oauth_2', undefined, {
				connectUrl: null,
				tenantId: ctx.tenantId ?? null,
				reason: 'revoked',
			});
		}
		// Threads refuses to extend a token less than a day old, and a renewal
		// can fail for a moment; a token that has not expired still works.
		if (!force && expiresAt !== undefined && expiresAt > nowSeconds()) {
			return accessToken;
		}
		throw error;
	}

	const renewedExpiry = nowSeconds() + (reply.expires_in ?? LONG_LIVED_SECONDS);
	// The expiry and its token's fingerprint go first, in one write. If a later
	// write fails, either the old token is still stored (its field no longer
	// matches, so the next call renews it like a sign-in token) or the new one
	// is, and its expiry is already saved with it.
	await ctx.keys.set_token_fingerprint(
		tokenExpiryField(reply.access_token, renewedExpiry),
	);
	await ctx.keys.set_access_token(reply.access_token);
	// Kept for anything that reads the standard field; the token code reads
	// the expiry from token_fingerprint.
	await ctx.keys.set_expires_at(String(renewedExpiry));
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
 * `_refreshAuth` so a rejected call can renew once and run again.
 */
export async function getThreadsAccessToken(
	ctx: ThreadsOAuthContext,
): Promise<string> {
	(ctx as Record<string, unknown>)._refreshAuth = () => renewOnce(ctx, true);
	const [accessToken, field] = await Promise.all([
		ctx.keys.get_access_token(),
		ctx.keys.get_token_fingerprint(),
	]);
	if (accessToken && isFresh(expiryOf(accessToken, field))) {
		return accessToken;
	}
	return renewOnce(ctx, false);
}

/** A Graph answer that rejects the access token (code 102 or 190). */
function isRejectedTokenAnswer(error: unknown): boolean {
	if (!(error instanceof ApiError)) return false;
	const code = (error.body as { error?: { code?: unknown } } | undefined)?.error
		?.code;
	return typeof code === 'number' && INVALID_TOKEN_CODES.has(code);
}

type ThreadsEndpoint = (
	ctx: { key?: string; _refreshAuth?: unknown },
	input: never,
) => Promise<unknown>;

/**
 * Graph rejects an expired or revoked token with code 102 or 190 on HTTP 400
 * or 403, which core's 401 retry doesn't see. Each read renews the token once
 * on that answer and runs again; a write is never sent twice. A renewal that
 * finds the account revoked raises that (the caller is asked to sign in
 * again); any other renewal failure keeps the original error.
 */
function renewingRead(endpoint: ThreadsEndpoint): ThreadsEndpoint {
	return async (ctx, input) => {
		try {
			return await endpoint(ctx, input);
		} catch (error) {
			const refresh = ctx._refreshAuth;
			if (typeof refresh !== 'function' || !isRejectedTokenAnswer(error)) {
				throw error;
			}
			let key: string;
			try {
				key = await (refresh as () => Promise<string>)();
			} catch (renewError) {
				if (
					renewError instanceof AuthMissingError ||
					renewError instanceof ReconnectRequiredError
				) {
					throw renewError;
				}
				throw error;
			}
			// Core's retries (after a 503 on this second call, say) run with this
			// same ctx object, so they send the renewed token, not the rejected one.
			ctx.key = key;
			return await endpoint(ctx, input);
		}
	};
}

/** The endpoint tree with every `read` operation wrapped by renewingRead. */
export function renewTokenOnReads<
	Tree extends Record<string, Record<string, unknown>>,
>(tree: Tree, meta: Record<string, { riskLevel?: string }>): Tree {
	return Object.fromEntries(
		Object.entries(tree).map(([group, endpoints]) => [
			group,
			Object.fromEntries(
				Object.entries(endpoints).map(([name, endpoint]) => [
					name,
					meta[`${group}.${name}`]?.riskLevel === 'read'
						? renewingRead(endpoint as ThreadsEndpoint)
						: endpoint,
				]),
			),
		]),
	) as Tree;
}
