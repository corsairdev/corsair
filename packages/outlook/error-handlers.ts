import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { UnfinishedDraftError, UploadPieceError } from './client';

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error, context) => {
			// A status is sure. Only without one is the message read: a byte count or an id can hold the digits 429.
			if (error instanceof ApiError) return error.status === 429;
			if (
				error instanceof UnfinishedDraftError ||
				error instanceof UploadPieceError
			) {
				return false;
			}
			const errorMessage = error.message.toLowerCase();
			return (
				errorMessage.includes('rate_limited') ||
				errorMessage.includes('ratelimited') ||
				errorMessage.includes('applicationthrottled') ||
				error.message.includes('429')
			);
		},
		handler: async (error, context) => {
			let retryAfterMs: number | undefined;
			if (error instanceof ApiError && error.retryAfter !== undefined) {
				retryAfterMs = error.retryAfter;
			}

			return {
				maxRetries: 5,
				headersRetryAfterMs: retryAfterMs,
			};
		},
	},
	AUTH_ERROR: {
		match: (error, context) => {
			if (error instanceof ApiError && error.status === 401) {
				return true;
			}
			const errorMessage = error.message.toLowerCase();
			return (
				errorMessage.includes('invalidauthenticationtoken') ||
				errorMessage.includes('unauthorized') ||
				errorMessage.includes('authentication failed') ||
				errorMessage.includes('access_denied')
			);
		},
		handler: async (error, context) => {
			console.warn(
				`[OUTLOOK:${context.operation}] Authentication failed - check your access token`,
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
				errorMessage.includes('accessdenied') ||
				errorMessage.includes('forbidden') ||
				errorMessage.includes('insufficientpermissions')
			);
		},
		handler: async (error, context) => {
			console.warn(
				`[OUTLOOK:${context.operation}] Permission denied: ${error.message}`,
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
				`[OUTLOOK:${context.operation}] Unhandled error: ${error.message}`,
			);
			return {
				maxRetries: 0,
			};
		},
	},
} satisfies CorsairErrorHandler;
