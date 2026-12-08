import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => {
			if (
				error instanceof ApiError &&
				(error.status === 429 ||
					(error.status === 400 && error.body?.error?.code === 'API002'))
			)
				return true;
			const msg = error.message.toLowerCase();
			return msg.includes('429') || msg.includes('too many requests');
		},
		// The transport extracts Retry-After without retrying; the handler owns
		// bounded retries for these idempotent GET operations.
		handler: async (error: Error) => {
			const retryAfter =
				error instanceof ApiError ? error.retryAfter : undefined;
			return {
				maxRetries: 3,
				...(retryAfter === undefined
					? {}
					: { headersRetryAfterMs: retryAfter }),
			};
		},
	},
	AUTH_ERROR: {
		match: (error: Error) => {
			if (error instanceof ApiError && [401, 403].includes(error.status))
				return true;
			const msg = error.message.toLowerCase();
			return msg.includes('unauthorized') || msg.includes('invalid api key');
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	BAD_REQUEST_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status === 400,
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status === 404,
		handler: async () => ({ maxRetries: 0 }),
	},
	SERVICE_UNAVAILABLE_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status === 503,
		handler: async () => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
