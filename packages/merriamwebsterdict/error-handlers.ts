import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error, _context) => {
			if (error instanceof ApiError && error.status === 429) {
				return true;
			}
			const errorMessage = error.message.toLowerCase();
			return (
				errorMessage.includes('rate_limited') || errorMessage.includes('429')
			);
		},
		handler: async (error, _context) => {
			let retryAfterMs: number | undefined;
			if (error instanceof ApiError && error.retryAfter !== undefined) {
				retryAfterMs = error.retryAfter;
			}
			return {
				// Core has retried it three times already.
				maxRetries: 0,
				headersRetryAfterMs: retryAfterMs,
			};
		},
	},
	AUTH_ERROR: {
		match: (error, _context) => {
			return error instanceof ApiError && error.status === 401;
		},
		handler: async (error, context) => {
			console.warn(
				`[MERRIAMWEBSTERDICT:${context.operation}] Authentication failed`,
			);
			return { maxRetries: 0 };
		},
	},
	DEFAULT: {
		match: (_error, _context) => true,
		handler: async (error, context) => {
			console.error(
				`[MERRIAMWEBSTERDICT:${context.operation}] Unhandled error: ${error.message}`,
			);
			return { maxRetries: 0 };
		},
	},
} satisfies CorsairErrorHandler;
