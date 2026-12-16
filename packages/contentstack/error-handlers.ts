import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

const hasStatus =
	(...codes: number[]) =>
	(error: Error) =>
		error instanceof ApiError && codes.includes(error.status);
const stop = async () => ({ maxRetries: 0 });

export const errorHandlers = {
	RATE_LIMIT_ERROR: { match: hasStatus(429), handler: stop },
	AUTH_ERROR: { match: hasStatus(401, 412), handler: stop },
	FORBIDDEN_ERROR: { match: hasStatus(403), handler: stop },
	NOT_FOUND_ERROR: { match: hasStatus(404), handler: stop },
	BAD_REQUEST_ERROR: { match: hasStatus(400, 422), handler: stop },
	DEFAULT: { match: () => true, handler: stop },
} satisfies CorsairErrorHandler;
