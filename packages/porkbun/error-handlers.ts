import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

export const errorHandlers = {
	RATE_LIMIT: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		// This client uses fetch directly. Let the endpoint binder handle short
		// throttles, and leave longer cooldowns and writes to the caller.
		handler: async (error?: Error) => {
			if (
				!(error instanceof ApiError) ||
				(error.request.method !== 'GET' &&
					!(
						error.request.method === 'POST' &&
						Object.hasOwn(routes, error.request.url) &&
						routes[error.request.url as keyof typeof routes].riskLevel ===
							'read'
					)) ||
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
