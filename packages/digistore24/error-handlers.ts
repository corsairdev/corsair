import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';

const once = async () => ({ maxRetries: 0 });
const routeOf = (error: ApiError): Route | undefined =>
	Object.hasOwn(routes, error.request.url)
		? routes[error.request.url as keyof typeof routes]
		: undefined;

export const errorHandlers = {
	RATE_LIMIT: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		// The client calls fetch itself, so core's own 429 retry never runs. Retry
		// short waits on reads, and leave long waits and changes to the caller.
		handler: async (error?: Error) => {
			if (
				!(error instanceof ApiError) ||
				routeOf(error)?.riskLevel !== 'read' ||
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
		handler: once,
	},
	NOT_FOUND: {
		match: (error: Error) => error instanceof ApiError && error.status === 404,
		handler: once,
	},
	DEFAULT: { match: () => true, handler: once },
} satisfies CorsairErrorHandler;
