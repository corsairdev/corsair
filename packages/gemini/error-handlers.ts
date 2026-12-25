import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

const status = (error: Error): number | undefined =>
	error instanceof ApiError ? error.status : undefined;

/**
 * Calls that are safe to repeat after a server error: Google doesn't bill a
 * failed one, and it leaves nothing behind. An interaction may have started an
 * agent or a render, and an upload may have landed.
 */
function repeatable(error: Error): boolean {
	if (!(error instanceof ApiError)) return false;
	const { method, url } = error.request;
	return method === 'GET' || /^\/models\/[^/]+:\w+$/.test(url);
}

/**
 * Error handlers for the Gemini plugin.
 *
 * client.ts rethrows ApiError instances as-is (unwrapped), so status codes
 * and Retry-After values are read directly off `error` here.
 */
export const errorHandlers = {
	// A prepaid project with no money left. Google labels it RESOURCE_EXHAUSTED,
	// the same as a rate limit, but waiting doesn't help.
	PAYMENT_ERROR: {
		match: (error: Error) => status(error) === 402,
		handler: async () => ({ maxRetries: 0 }),
	},
	RATE_LIMIT_ERROR: {
		// Core's request() has already retried it, honouring Retry-After.
		match: (error: Error) => status(error) === 429,
		handler: async (error: Error) => ({
			maxRetries: 0,
			headersRetryAfterMs:
				error instanceof ApiError ? error.retryAfter : undefined,
		}),
	},
	AUTH_ERROR: {
		// A wrong key is a 400 with this message, not a 401.
		match: (error: Error) =>
			status(error) === 401 ||
			status(error) === 403 ||
			error.message.toLowerCase().includes('api key not valid'),
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => status(error) === 404,
		handler: async () => ({ maxRetries: 0 }),
	},
	SERVER_ERROR: {
		match: (error: Error) => (status(error) ?? 0) >= 500,
		handler: async (error: Error) => ({
			maxRetries: repeatable(error) ? 3 : 0,
			retryStrategy: 'exponential_backoff' as const,
		}),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
