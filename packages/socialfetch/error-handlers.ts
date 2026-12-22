import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorDetails } from './client';

/** A longer Retry-After is for the caller to act on. */
const LONGEST_WAIT_MS = 60_000;

function status(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

// https://www.socialfetch.dev/docs/errors: none of these cost credits.
export const errorHandlers = {
	// The balance or the key's monthly limit is used up. Waiting doesn't refill it.
	INSUFFICIENT_CREDITS_ERROR: {
		match: (error: Error) =>
			status(error) === 402 ||
			(error instanceof ApiError &&
				errorDetails(error).code === 'insufficient_credits'),
		handler: async () => ({ maxRetries: 0 }),
	},
	RATE_LIMIT_ERROR: {
		match: (error: Error) => status(error) === 429,
		handler: async (error?: Error) => {
			const wait = error instanceof ApiError ? error.retryAfter : undefined;
			return wait !== undefined && wait > LONGEST_WAIT_MS
				? { maxRetries: 0 }
				: {
						maxRetries: 3,
						retryStrategy: 'exponential_backoff' as const,
						headersRetryAfterMs: wait,
					};
		},
	},
	AUTH_ERROR: {
		match: (error: Error) => status(error) === 401 || status(error) === 403,
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => status(error) === 404,
		handler: async () => ({ maxRetries: 0 }),
	},
	// A failed lookup is free, so a read is tried once more. A write may have landed.
	SERVER_ERROR: {
		match: (error: Error) => (status(error) ?? 0) >= 500,
		handler: async (error?: Error) => {
			if (!(error instanceof ApiError) || error.request.method !== 'GET')
				return { maxRetries: 0 };
			const wait = error.retryAfter;
			return wait !== undefined && wait > LONGEST_WAIT_MS
				? { maxRetries: 0 }
				: { maxRetries: 1, headersRetryAfterMs: wait };
		},
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
