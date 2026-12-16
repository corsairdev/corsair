import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { isSpentQuota } from './client';

function status(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

export const errorHandlers = {
	// Checked before the rate-limit retry: a spent allowance also answers 429,
	// and retrying it only sends more requests against nothing.
	QUOTA_EXCEEDED_ERROR: {
		match: (error: Error) => isSpentQuota(error),
		handler: async () => ({ maxRetries: 0 }),
	},
	RATE_LIMIT_ERROR: {
		// The transport's own 429 loop is off (client.ts), so this is the only
		// retry. Serper refused the call before running it, so a retry is safe for
		// every operation.
		match: (error: Error) => status(error) === 429,
		handler: async (error: Error) => ({
			maxRetries: 3,
			headersRetryAfterMs:
				error instanceof ApiError ? (error.retryAfter ?? 1000) : 1000,
		}),
	},
	AUTH_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			return code === 401 || code === 403;
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: (_error: Error) => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
