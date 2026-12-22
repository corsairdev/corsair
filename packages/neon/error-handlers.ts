import type { CorsairErrorHandler } from 'corsair/core';
import { NeonAPIError } from './client';

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => {
			// Only Neon's own 429. Matching message text would retry any error
			// that mentions 429 (a SQL error, a result count), and a retried
			// write may run twice.
			return error instanceof NeonAPIError && error.status === 429;
		},
		handler: async (error: Error) => {
			let retryAfterMs: number | undefined;
			if (error instanceof NeonAPIError && error.retryAfter !== undefined) {
				retryAfterMs = error.retryAfter;
			}
			return { maxRetries: 5, headersRetryAfterMs: retryAfterMs };
		},
	},
	AUTH_ERROR: {
		match: (error: Error) => {
			if (error instanceof NeonAPIError && error.status === 401) {
				return true;
			}
			const msg = error.message.toLowerCase();
			return msg.includes('unauthorized') || msg.includes('invalid_auth');
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
