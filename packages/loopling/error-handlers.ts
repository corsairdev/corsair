import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { isOutcomeUnknown, LooplingAPIError } from './client';

const hasStatus = (error: Error, status: number) =>
	error instanceof ApiError && error.status === status;

/**
 * Every operation can be repeated after an unclear failure: videos.create
 * sends the same Idempotency-Key again (endpoints/videos.ts), a second cancel
 * answers like the first, the same file keeps its id, and the rest are reads.
 */
export const errorHandlers = {
	// Core's request() has already retried a 429 three times.
	RATE_LIMIT_ERROR: {
		match: (error: Error) => hasStatus(error, 429),
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		match: (error: Error) => hasStatus(error, 401),
		handler: async () => ({ maxRetries: 0 }),
	},
	SERVER_ERROR: {
		match: (error, { operation }) =>
			// A 502 or 503 loopling wrote itself has ended this submit: its key
			// stays with the failed video, so sending it again only repeats that.
			operation === 'videos.create'
				? isOutcomeUnknown(error)
				: error instanceof LooplingAPIError ||
					(error instanceof ApiError && error.status >= 500),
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
