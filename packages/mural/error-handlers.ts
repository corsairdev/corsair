import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

const statusIs = (error: Error, status: number): boolean =>
	error instanceof ApiError && error.status === status;

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) =>
			statusIs(error, 429) || error.message.toLowerCase().includes('429'),
		// The shared transport owns 429 retries and already observes Retry-After.
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		match: (error: Error) =>
			statusIs(error, 401) || /unauthorized|token_expired/i.test(error.message),
		handler: async () => ({ maxRetries: 0 }),
	},
	PERMISSION_ERROR: {
		match: (error: Error) => statusIs(error, 403),
		handler: async () => ({ maxRetries: 0 }),
	},
	BAD_REQUEST_ERROR: {
		match: (error: Error) => statusIs(error, 400) || statusIs(error, 422),
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => statusIs(error, 404),
		handler: async () => ({ maxRetries: 0 }),
	},
	SERVER_ERROR: {
		match: (error: Error) =>
			error instanceof ApiError && error.status >= 500 && error.status <= 599,
		handler: async () => ({ maxRetries: 0 }),
	},
	TIMEOUT_ERROR: {
		match: (error: Error) => /timeout|timed out/i.test(error.message),
		handler: async () => ({ maxRetries: 0 }),
	},
	NETWORK_ERROR: {
		match: (error: Error) => /network|fetch failed/i.test(error.message),
		handler: async () => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
