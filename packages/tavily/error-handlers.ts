import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { TAVILY_QUOTA_STATUSES } from './client';

// Tavily errors: `{ detail: { error } }`. Documented statuses: 400 bad
// request, 401 missing or invalid key, 403 URL not supported, 429 rate limit
// (with Retry-After), 432 key or plan credits used up, 433 pay-as-you-go
// limit reached, 500 server error.

function status(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

export const errorHandlers = {
	// Checked first: a spent allowance won't clear by retrying.
	QUOTA_EXCEEDED_ERROR: {
		match: (error: Error) => TAVILY_QUOTA_STATUSES.has(status(error) ?? 0),
		handler: async () => ({ maxRetries: 0 }),
	},
	RATE_LIMIT_ERROR: {
		// The transport's own 429 loop is off (client.ts), so this is the only
		// retry. Tavily refused the call before running it, so a retry is safe.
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
