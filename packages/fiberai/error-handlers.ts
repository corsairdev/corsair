import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

const status = (error: Error) => (error instanceof ApiError ? error.status : 0);
const stop = async () => ({ maxRetries: 0 });

export const errorHandlers = {
	CREDIT_ERROR: {
		match: (error: Error) => status(error) === 402,
		handler: stop,
	},
	AUTH_ERROR: {
		match: (error: Error) =>
			status(error) === 401 ||
			(status(error) === 403 && /invalid api key/i.test(error.message)),
		handler: stop,
	},
	RATE_LIMIT_ERROR: {
		match: (error: Error) => status(error) === 429,
		handler: stop,
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => status(error) === 404,
		handler: stop,
	},
	DEFAULT: { match: () => true, handler: stop },
} satisfies CorsairErrorHandler;
