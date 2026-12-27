import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import { USED_UP } from './used-up';

export const errorHandlers = {
	RATE_LIMIT: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		// Only reads are sent again, and only after a short wait. A write may have gone through.
		// A used-up day answers like a short limit, and each refused call counts, so only a wait that Cvent names is trusted.
		handler: async (error?: Error) => {
			if (
				!(error instanceof ApiError) ||
				!Object.hasOwn(routes, error.request.url) ||
				routes[error.request.url as keyof typeof routes].riskLevel !== 'read' ||
				error.message.includes(USED_UP) ||
				error.retryAfter === undefined ||
				error.retryAfter > 60_000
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
