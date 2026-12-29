import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

const stop = async () => ({ maxRetries: 0 });
export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		// This client uses fetch directly. Let the endpoint binder handle short
		// throttles, and leave longer cooldowns and writes to the caller.
		handler: async (error?: Error) => {
			if (
				!(error instanceof ApiError) ||
				error.request.method !== 'GET' ||
				(error.retryAfter ?? 0) > 60_000
			)
				return { maxRetries: 0 };
			return {
				maxRetries: 3,
				retryStrategy: 'exponential_backoff' as const,
				headersRetryAfterMs: error.retryAfter,
			};
		},
	},
	AUTH_ERROR: {
		match: (error: Error) =>
			error instanceof ApiError && [401, 403, 406].includes(error.status),
		handler: stop,
	},
	DEFAULT: { match: () => true, handler: stop },
} satisfies CorsairErrorHandler;
