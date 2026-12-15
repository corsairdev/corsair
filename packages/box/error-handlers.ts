import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { BoxAPIError } from './client';

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error, context) => {
			if (
				(error instanceof ApiError || error instanceof BoxAPIError) &&
				error.status === 429
			) {
				return true;
			}
			const errorMessage = error.message.toLowerCase();
			return (
				errorMessage.includes('rate_limit_exceeded') ||
				errorMessage.includes('too_many_requests') ||
				error.message.includes('429')
			);
		},
		handler: async (error, context) => {
			let retryAfterMs: number | undefined;
			if (
				(error instanceof ApiError || error instanceof BoxAPIError) &&
				error.retryAfter !== undefined
			) {
				retryAfterMs = error.retryAfter;
			}

			// An error with a status came through request(), which already retried
			// the 429; don't stack another loop. Uploads use plain fetch and carry no
			// status, so they still retry here.
			const alreadyRetried =
				(error instanceof ApiError || error instanceof BoxAPIError) &&
				error.status !== undefined;
			return {
				maxRetries: alreadyRetried ? 0 : 5,
				headersRetryAfterMs: retryAfterMs,
			};
		},
	},
	AUTH_ERROR: {
		match: (error, context) => {
			if (
				(error instanceof ApiError || error instanceof BoxAPIError) &&
				error.status === 401
			) {
				return true;
			}
			const errorMessage = error.message.toLowerCase();
			return (
				errorMessage.includes('invalid_token') ||
				errorMessage.includes('unauthorized') ||
				errorMessage.includes('authentication_error')
			);
		},
		handler: async (error, context) => {
			console.warn(
				`[BOX:${context.operation}] Authentication failed - check your access token`,
			);

			return {
				maxRetries: 0,
			};
		},
	},
	PERMISSION_ERROR: {
		match: (error, context) => {
			if (error instanceof ApiError && error.status === 403) {
				return true;
			}
			const errorMessage = error.message.toLowerCase();
			return (
				errorMessage.includes('access_denied') ||
				errorMessage.includes('forbidden') ||
				errorMessage.includes('insufficient_scope')
			);
		},
		handler: async (error, context) => {
			console.warn(
				`[BOX:${context.operation}] Permission denied: ${error.message}`,
			);

			return {
				maxRetries: 0,
			};
		},
	},
	NOT_FOUND_ERROR: {
		match: (error, context) => {
			return error instanceof ApiError && error.status === 404;
		},
		handler: async (error, context) => {
			console.warn(
				`[BOX:${context.operation}] Resource not found: ${error.message}`,
			);

			return {
				maxRetries: 0,
			};
		},
	},
	DEFAULT: {
		match: (error, context) => {
			return true;
		},
		handler: async (error, context) => {
			console.error(
				`[BOX:${context.operation}] Unhandled error: ${error.message}`,
			);

			return {
				maxRetries: 0,
			};
		},
	},
} satisfies CorsairErrorHandler;
