import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

function status(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => status(error) === 429,
		// Core's request() has already retried this 429 three times, honouring
		// Retry-After, before it reaches a handler.
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		// 401 a wrong key; 403 a key without the scope (a personal key on an
		// organization route, a read-only key on a write).
		match: (error: Error) => status(error) === 401 || status(error) === 403,
		handler: async () => ({ maxRetries: 0 }),
	},
	SERVER_ERROR: {
		match: (error: Error) => (status(error) ?? 0) >= 500,
		// Reads are safe to repeat; a write may already have landed.
		handler: async (error: Error) => ({
			maxRetries:
				error instanceof ApiError && error.request?.method === 'GET' ? 2 : 0,
			retryStrategy: 'exponential_backoff' as const,
		}),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
