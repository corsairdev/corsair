import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

const status = (error: Error) => (error instanceof ApiError ? error.status : 0);
const stop = async () => ({ maxRetries: 0 });

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => status(error) === 429,
		handler: stop,
	},
	AUTH_ERROR: { match: (error: Error) => status(error) === 401, handler: stop },
	CREDIT_ERROR: {
		match: (error: Error) =>
			status(error) === 403 && /credits?|auto.top.up/i.test(error.message),
		handler: stop,
	},
	FORBIDDEN_ERROR: {
		match: (error: Error) => status(error) === 403,
		handler: stop,
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => status(error) === 404,
		handler: stop,
	},
	BAD_REQUEST_ERROR: {
		match: (error: Error) => [400, 410, 422].includes(status(error)),
		handler: stop,
	},
	DEFAULT: { match: () => true, handler: stop },
} satisfies CorsairErrorHandler;
