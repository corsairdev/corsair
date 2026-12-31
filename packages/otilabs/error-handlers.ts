import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

const hasStatus = (error: Error, ...statuses: number[]) =>
	error instanceof ApiError && statuses.includes(error.status);

/**
 * Nothing is retried here. Core's request() has already retried a 429 three
 * times, honouring Retry-After, and none of the other answers changes on a
 * second try.
 */
export const errorHandlers = {
	/** Too many requests a minute for this key. */
	RATE_LIMIT_ERROR: {
		match: (error: Error) => hasStatus(error, 429),
		handler: async (error: Error) => ({
			maxRetries: 0,
			headersRetryAfterMs:
				error instanceof ApiError ? error.retryAfter : undefined,
		}),
	},
	/** The key is missing, unknown or revoked. */
	AUTH_ERROR: {
		match: (error: Error) => hasStatus(error, 401),
		handler: async () => ({ maxRetries: 0 }),
	},
	/** The month's free lookups and any credits are used up. */
	QUOTA_ERROR: {
		match: (error: Error) => hasStatus(error, 402),
		handler: async () => ({ maxRetries: 0 }),
	},
	/** Not a domain name. */
	VALIDATION_ERROR: {
		match: (error: Error) => hasStatus(error, 400, 422),
		handler: async () => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
