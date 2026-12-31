import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

function statusOf(error: Error): number | undefined {
	if (error instanceof ApiError) return error.status;
	return undefined;
}

export const errorHandlers = {
	// NetAPI answers 429 rate_limited for both the per-minute and the daily
	// limit, with retry_after up to the 00:00 UTC reset. Not retried here.
	RATE_LIMIT_ERROR: {
		match: (error: Error) => statusOf(error) === 429,
		handler: async (_error: Error) => ({ maxRetries: 0 }),
	},
	// 401 missing_token, 403 invalid_token / plan_too_low / account_blocked.
	AUTH_ERROR: {
		match: (error: Error) => statusOf(error) === 401 || statusOf(error) === 403,
		handler: async (_error: Error) => ({ maxRetries: 0 }),
	},
	// 400 invalid_domain / invalid_ip, 404 invalid_tld.
	INVALID_INPUT_ERROR: {
		match: (error: Error) => statusOf(error) === 400 || statusOf(error) === 404,
		handler: async (_error: Error) => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: (_error: Error) => true,
		handler: async (_error: Error) => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
