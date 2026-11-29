import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) =>
			error instanceof ApiError
				? error.status === 429
				: error.message.toLowerCase().includes('429'),
		// corsair/http owns 429 transport retries and Retry-After parsing; avoid a second retry loop here.
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		match: (error: Error) =>
			error instanceof ApiError
				? error.status === 401 || error.status === 403
				: /unauthorized|forbidden|invalid token/i.test(error.message),
		handler: async () => ({ maxRetries: 0 }),
	},
	BAD_REQUEST_ERROR: {
		match: (error: Error) =>
			error instanceof ApiError
				? error.status === 400 || error.status === 422
				: /bad request|invalid request/i.test(error.message),
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) =>
			error instanceof ApiError
				? error.status === 404
				: error.message.toLowerCase().includes('not found'),
		handler: async () => ({ maxRetries: 0 }),
	},
	SERVER_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status >= 500,
		// Provider documentation does not specify replay or backoff behavior for 5xx responses.
		handler: async () => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
