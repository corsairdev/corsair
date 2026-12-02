import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

function statusIs(error: Error, statuses: readonly number[]): boolean {
	return error instanceof ApiError && statuses.includes(error.status);
}

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => statusIs(error, [429]),
		// The shared transport owns 429 retries and honours Retry-After; do not retry again at endpoint level.
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		match: (error: Error) => statusIs(error, [401, 403]),
		handler: async () => ({ maxRetries: 0 }),
	},
	PAYMENT_REQUIRED_ERROR: {
		match: (error: Error) => statusIs(error, [402]),
		handler: async () => ({ maxRetries: 0 }),
	},
	BAD_REQUEST_ERROR: {
		match: (error: Error) => statusIs(error, [400, 422]),
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => statusIs(error, [404]),
		handler: async () => ({ maxRetries: 0 }),
	},
	SERVER_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status >= 500,
		handler: async () => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
