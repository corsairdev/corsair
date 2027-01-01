import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { reasonOf } from './client';

const statusOf = (error: Error) =>
	error instanceof ApiError ? error.status : undefined;

// Spotify can ask for a wait of hours. A caller should hear that at once.
const LONGEST_WAIT_MS = 5_000;

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error) => statusOf(error) === 429,
		handler: async (error) => {
			const refused = error as ApiError;
			const { retryAfter } = refused;
			const waits =
				reasonOf(refused) !== 'QUOTA_EXCEEDED' &&
				(retryAfter ?? 0) <= LONGEST_WAIT_MS;
			return { maxRetries: waits ? 2 : 0, headersRetryAfterMs: retryAfter };
		},
	},
	AUTH_ERROR: {
		match: (error) => statusOf(error) === 401,
		handler: async () => ({ maxRetries: 0 }),
	},
	PERMISSION_ERROR: {
		match: (error) => statusOf(error) === 403,
		handler: async () => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
