import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import { TOO_FAST, USED_UP } from './used-up';

export const errorHandlers = {
	RATE_LIMIT: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		// Only reads are sent again, and only after a short wait. A write may have gone through.
		// A used-up day answers like a short limit, and each refused call counts. So the wait has to be one that Cvent names, or its two seconds after too many calls at once.
		handler: async (error?: Error) => {
			const wait =
				error instanceof ApiError
					? (error.retryAfter ??
						(error.message.includes(TOO_FAST) ? 2000 : undefined))
					: undefined;
			if (
				!(error instanceof ApiError) ||
				!Object.hasOwn(routes, error.request.url) ||
				routes[error.request.url as keyof typeof routes].riskLevel !== 'read' ||
				error.message.includes(USED_UP) ||
				wait === undefined ||
				wait > 60_000
			)
				return { maxRetries: 0 };
			return {
				maxRetries: 3,
				retryStrategy: 'exponential_backoff' as const,
				headersRetryAfterMs: wait,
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
