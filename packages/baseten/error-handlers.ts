import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		handler: async (error: Error) => {
			if (!(error instanceof ApiError)) return { maxRetries: 0 };
			return {
				maxRetries:
					error.retryAfter !== undefined && error.retryAfter > 2_147_483_647
						? 0
						: 3,
				headersRetryAfterMs: error.retryAfter,
				retryStrategy: 'exponential_backoff' as const,
			};
		},
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
