import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { gotNoAnswer } from './client';

const status = (error: Error) =>
	error instanceof ApiError ? error.status : undefined;
/** A longer wait goes back to the caller, with the error's retryAfter. */
const LONGEST_WAIT_MS = 30_000;
const stop = async () => ({ maxRetries: 0 });
// Safe for all three operations: two only read, and mail.create always sends an
// Idempotency-Key, with which the API answers a repeat with the same draft.
const onceMore = async () => ({
	maxRetries: 1,
	retryStrategy: 'exponential_backoff' as const,
});

export const errorHandlers = {
	// The client leaves the retry to this handler. A 429 did nothing yet, so the
	// same call can go out again.
	RATE_LIMIT_ERROR: {
		match: (error) => status(error) === 429,
		handler: async (error?: Error) => {
			const wait = error instanceof ApiError ? error.retryAfter : undefined;
			if (wait === undefined || wait > LONGEST_WAIT_MS)
				return { maxRetries: 0 };
			return {
				maxRetries: 3,
				retryStrategy: 'exponential_backoff' as const,
				headersRetryAfterMs: wait,
			};
		},
	},
	AUTH_ERROR: {
		match: (error) => [401, 403].includes(status(error) ?? 0),
		handler: stop,
	},
	SERVER_ERROR: {
		match: (error) => (status(error) ?? 0) >= 500 && status(error) !== 501,
		handler: onceMore,
	},
	TRANSPORT_ERROR: { match: gotNoAnswer, handler: onceMore },
	// Everything else is about the request itself: the error's `fix` says what to change.
	DEFAULT: { match: () => true, handler: stop },
} satisfies CorsairErrorHandler;
