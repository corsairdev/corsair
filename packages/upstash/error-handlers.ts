import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

export function errorHandlers(
	overrides: CorsairErrorHandler = {},
): CorsairErrorHandler {
	const { DEFAULT: fallback, ...specific } = overrides;
	return {
		...specific,
		RATE_LIMIT_ERROR: specific.RATE_LIMIT_ERROR ?? {
			match: (error) => error instanceof ApiError && error.status === 429,
			// corsair/http already retries rate-limited requests.
			handler: async () => ({ maxRetries: 0 }),
		},
		DEFAULT: fallback ?? {
			match: () => true,
			handler: async () => ({ maxRetries: 0 }),
		},
	};
}
