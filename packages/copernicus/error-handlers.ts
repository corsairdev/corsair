import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

const noRetry = async () => ({ maxRetries: 0 });

export const errorHandlers = {
	// The client already waited out short limits. What reaches here is a longer wait or a spent monthly quota.
	RATE_LIMIT_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		handler: noRetry,
	},
	// A POST may have started a job before the connection failed, so only reads run again.
	SERVER_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status >= 500,
		handler: async (error: Error) =>
			error instanceof ApiError && error.request.method === 'GET'
				? { maxRetries: 2, retryStrategy: 'exponential_backoff' as const }
				: { maxRetries: 0 },
	},
	DEFAULT: { match: () => true, handler: noRetry },
} satisfies CorsairErrorHandler;
