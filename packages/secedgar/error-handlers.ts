import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

const stop = async () => ({ maxRetries: 0 });
export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		// The client calls fetch itself, so the retry happens here. Every operation is a read.
		handler: async (error?: Error) => {
			const wait = error instanceof ApiError ? error.retryAfter : undefined;
			if ((wait ?? 0) > 60_000) return { maxRetries: 0 };
			return {
				maxRetries: 3,
				retryStrategy: 'exponential_backoff' as const,
				headersRetryAfterMs: wait,
			};
		},
	},
	AUTH_ERROR: {
		match: (error: Error) =>
			error instanceof ApiError && [401, 403].includes(error.status),
		handler: stop,
	},
	// The full-text search answers about one call in ten with a 500 and the next one normally (24 calls, 2026-12-28).
	SERVER_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status >= 500,
		handler: async () => ({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff' as const,
		}),
	},
	DEFAULT: { match: () => true, handler: stop },
} satisfies CorsairErrorHandler;
