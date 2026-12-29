import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

const noRetry = async () => ({ maxRetries: 0 });

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		handler: noRetry,
	},
	AUTH_ERROR: {
		match: (error: Error) =>
			error instanceof ApiError && [401, 403].includes(error.status),
		handler: noRetry,
	},
	BAD_REQUEST_ERROR: {
		match: (error: Error) =>
			error instanceof ApiError &&
			[400, 405, 409, 415, 422].includes(error.status),
		handler: noRetry,
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status === 404,
		handler: noRetry,
	},
	SERVER_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status >= 500,
		handler: async (error: Error) =>
			error instanceof ApiError &&
			['GET', 'HEAD'].includes(error.request.method)
				? { maxRetries: 2, retryStrategy: 'exponential_backoff' as const }
				: { maxRetries: 0 },
	},
	DEFAULT: { match: () => true, handler: noRetry },
} satisfies CorsairErrorHandler;
