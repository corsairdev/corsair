import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { isQuotaExceeded } from './client';

/** A wait longer than this is returned to the caller instead of slept through. */
export const MAX_RETRY_WAIT_MS = 30_000;

function statusOf(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

/** `Retry-After` in milliseconds, when the API sent one. */
function retryAfterOf(error: Error): number | undefined {
	return error instanceof ApiError ? error.retryAfter : undefined;
}

/**
 * Errors are RFC 7807 problem+json (https://thejobsapi.com/docs/errors):
 * 400 bad parameter, 401 bad key, 402 trial ended, 403 country not in the
 * plan, 404 unknown job, 429 rate limit or used-up allowance, 502 and 503
 * temporary, 504 query past its time limit. Every operation is a read, so the
 * temporary ones are safe to send again.
 */
export const errorHandlers = {
	// Checked before the rate-limit retry: a used-up allowance also answers 429,
	// and retrying it only sends more requests against nothing.
	QUOTA_EXCEEDED_ERROR: {
		match: (error: Error) => isQuotaExceeded(error),
		handler: async (_error: Error) => ({ maxRetries: 0 }),
	},
	RATE_LIMIT_ERROR: {
		// The transport's own 429 loop is off (client.ts), so this is the only
		// retry. The API refused the call before running it, and every operation
		// is a read, so sending it again is safe.
		match: (error: Error) => statusOf(error) === 429,
		handler: async (error: Error) => {
			const wait = retryAfterOf(error) ?? 1000;
			if (wait > MAX_RETRY_WAIT_MS) return { maxRetries: 0 };
			return { maxRetries: 3, headersRetryAfterMs: Math.max(wait, 1) };
		},
	},
	AUTH_ERROR: {
		match: (error: Error) => statusOf(error) === 401,
		handler: async (_error: Error) => ({ maxRetries: 0 }),
	},
	// 402: the free trial ended and no plan is active.
	PAYMENT_REQUIRED_ERROR: {
		match: (error: Error) => statusOf(error) === 402,
		handler: async (_error: Error) => ({ maxRetries: 0 }),
	},
	// 403: the country is not in the plan, or access is suspended.
	PERMISSION_ERROR: {
		match: (error: Error) => statusOf(error) === 403,
		handler: async (_error: Error) => ({ maxRetries: 0 }),
	},
	// 502 and 503 are temporary and not counted against the plan. A 504 is a
	// query that ran past its time limit: sending the same one again repeats
	// it, so it goes to DEFAULT.
	SERVER_ERROR: {
		match: (error: Error) => {
			const status = statusOf(error);
			return status === 502 || status === 503;
		},
		handler: async (error: Error) => {
			const wait = retryAfterOf(error);
			if (wait === undefined) {
				return { maxRetries: 2, retryStrategy: 'exponential_backoff' as const };
			}
			if (wait > MAX_RETRY_WAIT_MS) return { maxRetries: 0 };
			return { maxRetries: 2, headersRetryAfterMs: Math.max(wait, 1) };
		},
	},
	DEFAULT: {
		match: (_error: Error) => true,
		handler: async (_error: Error) => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
