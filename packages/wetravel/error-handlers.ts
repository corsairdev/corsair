import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

/** Reads, and the sign-in: when that is refused, the operation itself was never sent. */
const repeatable = (id: string) =>
	id === 'sign-in' ||
	(Object.hasOwn(routes, id) &&
		routes[id as keyof typeof routes].riskLevel === 'read');

export const errorHandlers = {
	RATE_LIMIT: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		// Only reads and the sign-in are sent again, and only after a short wait. A write may have gone through.
		handler: async (error?: Error) => {
			if (
				!(error instanceof ApiError) ||
				!repeatable(error.request.url) ||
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
