import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

const hasStatus = (status: number) => (error: Error) =>
	error instanceof ApiError && error.status === status;

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: hasStatus(429),
		// Core's request() has already retried this 429, honouring Retry-After.
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		match: hasStatus(401),
		handler: async () => ({ maxRetries: 0 }),
	},
	PLAN_ERROR: {
		match: hasStatus(402),
		handler: async () => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
