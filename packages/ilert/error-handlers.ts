import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

export const errorHandlers = {
	RATE_LIMIT: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		handler: async (error) => {
			// Retry only a read with a short, explicit provider delay. Leave long quotas to the caller.
			if (
				!(error instanceof ApiError) ||
				error.request.method !== 'GET' ||
				!error.retryAfter ||
				error.retryAfter > 30000
			)
				return { maxRetries: 0 };
			return { maxRetries: 1, headersRetryAfterMs: error.retryAfter };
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
