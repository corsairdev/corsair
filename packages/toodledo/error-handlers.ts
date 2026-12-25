import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

const status = (...codes: number[]) => ({
	match: (error: Error) =>
		error instanceof ApiError && codes.includes(error.status),
	handler: async () => ({ maxRetries: 0 }),
});

export const errorHandlers = {
	// The client has already asked for a new token. More tries would use up the
	// 10 tokens an hour that Toodledo allows.
	RATE_LIMIT: status(429),
	AUTH: status(401, 403),
	NOT_FOUND: status(404),
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
