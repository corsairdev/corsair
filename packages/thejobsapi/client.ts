import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/** The Jobs API. https://thejobsapi.com/docs */
export const THEJOBSAPI_API_BASE = 'https://api.thejobsapi.com';

/**
 * Shown when no key is stored. It keeps core's `[auth-missing:…]` tag, which
 * callers look for, and adds where a key comes from.
 */
export const MISSING_KEY_MESSAGE =
	'[auth-missing:thejobsapi:api_key] The Jobs API key is missing. Create one at https://thejobsapi.com/dashboard/keys (14-day free trial: https://thejobsapi.com/sign-up).';

/**
 * The transport's own 429 loop is off. Core treats every 429 as retryable
 * before it reads a plugin predicate, so it would also retry a used-up plan
 * allowance, which The Jobs API also answers with 429 (`quota_exceeded` is
 * set). The plugin's error handlers own the retry instead (error-handlers.ts):
 * a rate-limit 429 is retried, honouring `Retry-After`; a used-up allowance
 * is not.
 */
const NO_TRANSPORT_RETRIES: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

/** A query value as an endpoint builds it; `undefined` leaves the parameter out. */
export type ThejobsapiQuery = Record<
	string,
	string | number | boolean | undefined
>;

/**
 * The `quota_exceeded` field of the documented problem+json body: `job`,
 * `request` or `company` when a plan allowance is used up. A per-minute rate
 * limit answers 429 without it.
 */
// `unknown` because an error body is whatever JSON (or text) the API sent.
export function quotaExceededOf(body: unknown): string | undefined {
	if (!body || typeof body !== 'object' || !('quota_exceeded' in body)) {
		return undefined;
	}
	const value = (body as { quota_exceeded?: unknown }).quota_exceeded;
	return typeof value === 'string' && value ? value : undefined;
}

/** A 429 that reports a used-up plan allowance, which retrying cannot clear. */
export function isQuotaExceeded(error: Error): boolean {
	return (
		error instanceof ApiError &&
		error.status === 429 &&
		quotaExceededOf(error.body) !== undefined
	);
}

/**
 * GET https://api.thejobsapi.com{path}. Every operation of the API is a read.
 * The key goes in `Authorization: Bearer`, so it stays out of URLs and logs.
 * Core's `ApiError` is thrown unchanged: its `status` and `retryAfter` are
 * what the error handlers match.
 */
export async function makeThejobsapiRequest<T>(
	path: string,
	apiKey: string,
	query: ThejobsapiQuery = {},
): Promise<T> {
	const token = apiKey.trim();
	if (!token) {
		throw new AuthMissingError('thejobsapi', 'api_key', MISSING_KEY_MESSAGE);
	}
	// A control character makes the Headers constructor throw a TypeError that
	// quotes the whole header, key included.
	if (/[\u0000-\u001f\u007f]/.test(token)) {
		throw new Error('thejobsapi: the API key contains a control character');
	}

	const config: OpenAPIConfig = {
		BASE: THEJOBSAPI_API_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: token,
		HEADERS: {
			Accept: 'application/json',
		},
	};

	const requestOptions: ApiRequestOptions = {
		method: 'GET',
		url: path,
		query,
		// A 503 carries `Retry-After` while a result is recomputed after a restart.
		includeServerRetryAfter: true,
	};

	return await request<T>(config, requestOptions, {
		rateLimitConfig: NO_TRANSPORT_RETRIES,
	});
}
