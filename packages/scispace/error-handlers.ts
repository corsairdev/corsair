import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

export const errorHandlers = {
	RATE_LIMIT: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		handler: async (error?: Error) => {
			// SciSpace refused the request before it ran, so any of them can go again. A spend limit lasts for the month.
			if (
				!(error instanceof ApiError) ||
				error.body?.code === 'spend_limit_exceeded' ||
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
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
