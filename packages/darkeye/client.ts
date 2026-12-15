import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * DarkEye sells two products with a public API and separate tokens:
 * HaveIBeenRansom (ransomware leak and breach metadata per domain) and
 * Breach House (cross-source search over ransomware, breaches, leads and
 * stealers). Each product has its own host, so a request names its base
 * explicitly rather than sharing one.
 */
export const HAVEIBEENRANSOM_API_BASE = 'https://haveibeenransom.com';
export const BREACHHOUSE_API_BASE = 'https://breach.house/api/v1';

/**
 * Both products meter by a daily query budget: a 429 means today's allowance
 * is spent (HaveIBeenRansom's docs put the token at so many requests a day;
 * Breach House is limited by its plan's daily budget). Retrying inside the
 * same call cannot earn quota back, and core's default 429 retry would sleep
 * on a `Retry-After` that may point at tomorrow's reset. So the client makes
 * one attempt and the error handler also returns no retries; the caller
 * decides whether to come back after the reset.
 */
const NO_RETRY: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

// Matches only corsair's "no DEK on this account" error
// (packages/corsair/core/auth/key-manager.ts: `No DEK found for account
// (tenant: "...", integration: "...")`). No dedicated error class exists
// for this state, so message matching is the only handle available; kept
// narrow on purpose so it can't accidentally swallow an unrelated failure.
const NO_DEK_ERROR_PATTERN = /no dek found/i;

/**
 * Safely reads a stored API key from the account key manager.
 *
 * `ctx.keys.get_*()` throws (rather than returning null) when the account has
 * no DEK at all — a fully valid state for accounts that only ever configure a
 * key via plugin options and never touch the key manager, and must resolve to
 * "no stored key" rather than abort the request.
 *
 * Anything else thrown (decryption failure, database error, ...) is a real
 * operational problem, not an absent key, and must propagate.
 */
export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		const value = await getter();
		return value ?? undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

export type DarkEyeQuery = Record<
	string,
	string | number | boolean | undefined
>;

export type DarkEyeRequest = {
	base: string;
	method: 'GET';
	path: string;
	query?: DarkEyeQuery;
};

/** Encodes one path segment; a domain comes from the caller. */
export function segment(value: string): string {
	return encodeURIComponent(value);
}

// A search term under 3 characters is not personal data worth mangling a
// message for; the `q` field itself is still redacted unconditionally below.
function redactSearchText(value: unknown, searchText: string): unknown {
	if (searchText.length < 3) return value;
	if (typeof value === 'string') {
		return value.split(searchText).join('[REDACTED]');
	}
	if (Array.isArray(value)) {
		return value.map((item) => redactSearchText(item, searchText));
	}
	if (value !== null && typeof value === 'object') {
		const redacted: Record<string, unknown> = {};
		for (const [key, item] of Object.entries(value)) {
			redacted[key] = redactSearchText(item, searchText);
		}
		return redacted;
	}
	return value;
}

/**
 * Breach House takes its search text as `q`, which core does not treat as a
 * sensitive query param — so a rethrown `ApiError` would carry the caller's
 * search term (possibly an email address) in `request.query.q`, in `url`,
 * and in any error body or message that echoes it. Rebuild the error with
 * only that term stripped, keeping the status and every rate-limit field —
 * the one rebuild the plugin rules allow.
 */
function redactSearchEcho(
	error: ApiError,
	searchText: string | undefined,
): ApiError {
	if (!searchText) return error;

	let url = error.url;
	try {
		const parsed = new URL(url);
		if (parsed.searchParams.has('q')) {
			parsed.searchParams.set('q', '[REDACTED]');
			url = parsed.toString();
		}
	} catch {
		url = redactSearchText(url, searchText) as string;
	}

	return new ApiError(
		{
			...error.request,
			query: error.request.query
				? { ...error.request.query, q: '[REDACTED]' }
				: error.request.query,
		},
		{
			url,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: redactSearchText(error.body, searchText),
		},
		redactSearchText(error.message, searchText) as string,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

/**
 * Sends one authenticated GET to either DarkEye product.
 *
 * Auth is `Authorization: Bearer <key>` on both products, sent in the header —
 * never in the query string, where it would land in logs. Core's `ApiError`
 * is rethrown as-is — its `status` and `retryAfter` are what the error
 * handlers (and core's 401 handling) read, and core has already redacted the
 * credential out of the error it builds — with one exception: a Breach House
 * `q` is the caller's search text, not a credential core redacts, so that
 * term alone is stripped from the rebuilt error (see `redactSearchEcho`).
 * A transport failure carries neither status nor retry information, so it
 * surfaces as a plain error with no URL or key in the message.
 *
 * `ctx.key` is the only credential source: the keyBuilder in `index.ts` has
 * already resolved the right product's key for the operation being called.
 */
// unknown: callers parse the body with the endpoint's zod output schema.
export async function makeDarkEyeRequest(
	apiKey: string,
	{ base, method, path, query }: DarkEyeRequest,
): Promise<unknown> {
	const config: OpenAPIConfig = {
		BASE: base,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${apiKey}`,
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: path,
		query,
	};

	try {
		return await request<unknown>(config, requestOptions, {
			rateLimitConfig: NO_RETRY,
		});
	} catch (error) {
		if (error instanceof ApiError) {
			const searchText = query?.q;
			throw redactSearchEcho(
				error,
				typeof searchText === 'string' ? searchText : undefined,
			);
		}
		if (error instanceof Error || error instanceof DOMException) {
			throw new Error('DarkEye request failed', { cause: error });
		}
		throw new Error('DarkEye request failed');
	}
}
