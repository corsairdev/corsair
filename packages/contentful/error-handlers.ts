import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

export class ReadTransportError extends Error {}
export const errorHandlers = {
	RATE_LIMIT: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		// This client uses fetch directly. Let the endpoint binder handle short
		// throttles, and leave longer cooldowns and writes to the caller.
		handler: async (error?: Error) => {
			if (
				!(error instanceof ApiError) ||
				error.request.method !== 'GET' ||
				(error.retryAfter ?? 0) > 60_000
			)
				return { maxRetries: 0 };
			return {
				maxRetries: 3,
				retryStrategy: 'exponential_backoff' as const,
				headersRetryAfterMs: error.retryAfter,
			};
		},
	},
	NETWORK_ERROR: {
		match: (error: Error) => error instanceof ReadTransportError,
		handler: async () => ({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff' as const,
		}),
	},
	SERVER_ERROR: {
		match: (error: Error) =>
			error instanceof ApiError &&
			error.request.method === 'GET' &&
			[500, 502, 503, 504].includes(error.status),
		handler: async (error: Error) =>
			error instanceof ApiError && (error.retryAfter ?? 0) <= 60_000
				? {
						maxRetries: 2,
						retryStrategy: 'exponential_backoff' as const,
						headersRetryAfterMs: error.retryAfter,
					}
				: { maxRetries: 0 },
	},
	AUTH: {
		match: (error: Error) =>
			error instanceof ApiError &&
			(error.status === 401 || error.status === 403),
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND: {
		match: (error: Error) => error instanceof ApiError && error.status === 404,
		handler: async () => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
