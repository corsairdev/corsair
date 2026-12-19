import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

const stop = async () => ({ maxRetries: 0 });
export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		handler: stop,
	},
	AUTH_ERROR: {
		match: (error: Error) =>
			error instanceof ApiError && [401, 403, 406].includes(error.status),
		handler: stop,
	},
	DEFAULT: { match: () => true, handler: stop },
} satisfies CorsairErrorHandler;
