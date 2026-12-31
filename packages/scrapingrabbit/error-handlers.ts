import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

export const errorHandlers = {
	// Not retried: the client says why. `retryAfter` stays on the error.
	RATE_LIMIT_ERROR: {
		match: (error) => error instanceof ApiError && error.status === 429,
		handler: async () => ({ maxRetries: 0 }),
	},
	// 502, 503 and 504 mean the source failed. ScrapingRabbit doesn't charge for
	// them and every operation is a read, so one more try is safe.
	SERVER_ERROR: {
		match: (error) => error instanceof ApiError && error.status >= 500,
		handler: async () => ({ maxRetries: 1, retryStrategy: 'linear_2s' }),
	},
	// fetch reports a failed connection as a TypeError. The client's own timeout
	// has another name and isn't retried.
	NETWORK_ERROR: {
		match: (error) => error.name === 'TypeError',
		handler: async () => ({ maxRetries: 1, retryStrategy: 'linear_2s' }),
	},
	// Everything else fails the same way again: a wrong key (401), no credits
	// left (402), a suspended account (403), bad input (400), nothing found (404).
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
