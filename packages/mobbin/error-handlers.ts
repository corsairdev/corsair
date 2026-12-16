import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

function status(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		// Core's request() already retried this 429 three times, honouring
		// Mobbin's Retry-After header, so the plugin doesn't retry again (R8).
		match: (error: Error) => status(error) === 429,
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		// 401: missing or invalid key. 403: the workspace isn't on a Team or
		// Enterprise plan. Neither clears on retry.
		match: (error: Error) => {
			const code = status(error);
			return code === 401 || code === 403;
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: (_error: Error) => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
