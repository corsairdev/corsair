import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

export const errorHandlers = {
	RATE_LIMIT: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		// This transport uses fetch directly, so the binder owns the retry budget.
		handler: async (error: Error) => {
			if (
				!(error instanceof ApiError) ||
				error.statusText !== 'Temporary rate limit' ||
				(error.retryAfter ?? 0) > 10000
			)
				return { maxRetries: 0 };
			return {
				maxRetries: 3,
				headersRetryAfterMs: error.retryAfter,
				retryStrategy: 'exponential_backoff' as const,
			};
		},
	},
	AUTH: {
		match: (error: Error) =>
			error instanceof ApiError &&
			(error.status === 401 || error.status === 403),
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND: {
		match: (error: Error) => error instanceof ApiError && error.status === 404,
		handler: async () => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
