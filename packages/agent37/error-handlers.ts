import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { operationKey, operations } from './endpoints/operations';

const reads = new Set<string>(
	operations.filter((o) => o.riskLevel === 'read').map(operationKey),
);

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		// request() has already repeated a GET. A write is sent once.
		handler: async (error: Error) => ({
			maxRetries: 0,
			headersRetryAfterMs:
				error instanceof ApiError ? error.retryAfter : undefined,
		}),
	},
	AUTH_ERROR: {
		match: (error: Error) =>
			error instanceof ApiError &&
			(error.status === 401 || error.status === 403),
		handler: async () => ({ maxRetries: 0 }),
	},
	// Only an operation that reads runs again: a write may already have landed.
	READ_FAILED: {
		match: (error: Error, context: { operation: string }) =>
			error instanceof ApiError &&
			[500, 502, 503].includes(error.status) &&
			reads.has(context.operation),
		handler: async () => ({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff_jitter' as const,
		}),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
