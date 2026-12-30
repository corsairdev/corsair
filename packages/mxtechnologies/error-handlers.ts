import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		// MX says rate limits reset every second; this handler owns retries so there is no transport/handler multiplication.
		handler: async (error: Error) => ({
			maxRetries: 2,
			retryStrategy: 'linear_1s',
			...(error instanceof ApiError && error.retryAfter !== undefined
				? { headersRetryAfterMs: error.retryAfter }
				: {}),
		}),
	},
	AUTH_ERROR: {
		match: (error: Error) =>
			error instanceof ApiError &&
			(error.status === 401 || error.status === 403),
		handler: async () => ({ maxRetries: 0 }),
	},
	BAD_REQUEST_ERROR: {
		match: (error: Error) =>
			error instanceof ApiError &&
			(error.status === 400 || error.status === 422),
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status === 404,
		handler: async () => ({ maxRetries: 0 }),
	},
	SERVER_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status >= 500,
		// A failed write may have reached MX; never replay a write automatically.
		handler: async () => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;

export function mergeMXTechnologiesErrorHandlers(
	builtins: CorsairErrorHandler,
	custom?: CorsairErrorHandler,
): CorsairErrorHandler {
	const { DEFAULT: builtinDefault, ...builtInHandlers } = builtins;
	const { DEFAULT: customDefault, ...customHandlers } = custom ?? {};
	return {
		...customHandlers,
		...builtInHandlers,
		DEFAULT: customDefault ?? builtinDefault,
	};
}
