import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

function status(error: Error, ...codes: number[]) {
	return error instanceof ApiError && codes.includes(error.status);
}

const stop = async () => ({ maxRetries: 0 });

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => status(error, 429),
		handler: stop,
	},
	QUOTA_ERROR: { match: (error: Error) => status(error, 402), handler: stop },
	AUTH_ERROR: {
		match: (error: Error) => status(error, 401, 403),
		handler: stop,
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => status(error, 404),
		handler: stop,
	},
	DEFAULT: { match: () => true, handler: stop },
} satisfies CorsairErrorHandler;
