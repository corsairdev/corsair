import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

const stop = async () => ({ maxRetries: 0 });
export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		// The client calls fetch itself, so the retry happens here. Every operation is a read.
		handler: async (error?: Error) => {
			const wait = error instanceof ApiError ? error.retryAfter : undefined;
			// Without a waiting time it is the hourly limit, where trying again at once is no use.
			if (wait === undefined || wait > 60_000) return { maxRetries: 0 };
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
	DEFAULT: { match: () => true, handler: stop },
} satisfies CorsairErrorHandler;
