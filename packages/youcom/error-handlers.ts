import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { YoucomAPIError } from './client';

function httpStatus(error: Error): number | undefined {
	if (error instanceof YoucomAPIError && error.status !== undefined) {
		return error.status;
	}
	if (error instanceof ApiError) {
		return error.status;
	}
	return undefined;
}

function retryAfterMs(error: Error): number | undefined {
	if (error instanceof YoucomAPIError && error.retryAfter !== undefined) {
		return error.retryAfter;
	}
	if (error instanceof ApiError && error.retryAfter !== undefined) {
		return error.retryAfter;
	}
	return undefined;
}

export const errorHandlers = {
	// 402: the account can't make paid requests (credits or plan limit used
	// up). Retrying won't clear it.
	PAYMENT_REQUIRED_ERROR: {
		match: (error: Error) => httpStatus(error) === 402,
		handler: async () => ({ maxRetries: 0 }),
	},
	RATE_LIMIT_ERROR: {
		match: (error: Error) => {
			if (httpStatus(error) === 429) return true;
			const msg = error.message.toLowerCase();
			return msg.includes('rate_limited') || msg.includes('429');
		},
		handler: async (error: Error) => ({
			maxRetries: 5,
			headersRetryAfterMs: retryAfterMs(error),
		}),
	},
	AUTH_ERROR: {
		match: (error: Error) => {
			if (httpStatus(error) === 401) return true;
			const msg = error.message.toLowerCase();
			return msg.includes('unauthorized') || msg.includes('invalid_auth');
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	PERMISSION_ERROR: {
		match: (error: Error) => {
			if (httpStatus(error) === 403) return true;
			const msg = error.message.toLowerCase();
			return msg.includes('forbidden') || msg.includes('access_denied');
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
