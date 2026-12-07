import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

/** Set by client.ts: a plain rate limit on an operation that only reads. */
function retryable(error: Error): boolean {
	return (
		error instanceof ApiError &&
		typeof error.body === 'object' &&
		error.body !== null &&
		error.body.retryable === true
	);
}

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		// boxd answers RESOURCE_EXHAUSTED (429 here) for request rate limits,
		// org quotas and operations it can't take right now. Core retries the
		// whole operation, so only a plain rate limit on a read is retried:
		// create, fork, start and snapshots.create take several calls, and a
		// 429 on a later one must not run the first again.
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		handler: async (error: Error) => ({
			maxRetries: retryable(error) ? 2 : 0,
			retryStrategy: 'exponential_backoff_jitter' as const,
			headersRetryAfterMs:
				error instanceof ApiError ? error.retryAfter : undefined,
		}),
	},
	AUTH_ERROR: {
		match: (error: Error) =>
			error instanceof ApiError &&
			(error.status === 401 || error.status === 403),
		handler: async () => ({ maxRetries: 0 }),
	},
	// The SDK already retries connection failures for each call, so nothing
	// else is retried here: a write may already have landed.
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
