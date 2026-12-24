import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { QuotaError } from './client';
import { mathpixEndpointMeta as operations } from './endpoints';

export const errorHandlers = {
	RATE_LIMIT: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		// The binder retries the entire operation. Never replay a change.
		handler: async (error, { operation }) => {
			if (
				!(error instanceof ApiError) ||
				error instanceof QuotaError ||
				(error.retryAfter ?? 0) > 60000 ||
				!Object.hasOwn(operations, operation) ||
				operations[operation as keyof typeof operations].riskLevel !== 'read'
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
