import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		// `X-Rate-Limit-Reset` is relative seconds in MaintainX's docs; core stores
		// that numeric value as milliseconds in rateLimitReset. A 429 is rejected
		// before the operation runs, so retrying it after the reset is safe.
		handler: async (error: Error) => {
			if (!(error instanceof ApiError)) return { maxRetries: 0 };
			if (error.body?.maintainxQuota === 'manual_meter_reading_daily') {
				return { maxRetries: 0 };
			}
			const waitMs = error.retryAfter ?? error.rateLimitReset;
			if (waitMs === undefined || waitMs < 0) return { maxRetries: 0 };
			return { maxRetries: 4, headersRetryAfterMs: waitMs + 1_000 };
		},
	},
	AUTH_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status === 401,
		handler: async () => ({ maxRetries: 0 }),
	},
	PERMISSION_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status === 403,
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status === 404,
		handler: async () => ({ maxRetries: 0 }),
	},
	VALIDATION_ERROR: {
		match: (error: Error) =>
			error instanceof ApiError && [400, 422].includes(error.status),
		handler: async () => ({ maxRetries: 0 }),
	},
	SERVER_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status >= 500,
		handler: async () => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
