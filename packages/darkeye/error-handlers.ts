import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

function statusOf(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

/**
 * Both products answer errors as `{ error, message }` (HaveIBeenRansom adds
 * an `error_code` on some 400s). The client lets core's `ApiError` through
 * unchanged, so these handlers match on its status alone.
 *
 * The 429 is the one to be careful with: both tokens are metered by a daily
 * query budget, so a 429 here means today's allowance is spent. Core's
 * `request()` already made its attempts (this plugin sets that to one — see
 * `client.ts`), and retrying the endpoint would only burn another request
 * against a quota that resets tomorrow.
 */
export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => statusOf(error) === 429,
		handler: async () => ({ maxRetries: 0 }),
	},
	// 401: no token, or a token the product does not recognise. Either way the
	// configured key for that product needs replacing, not retrying.
	AUTH_ERROR: {
		match: (error: Error) => statusOf(error) === 401,
		handler: async () => ({ maxRetries: 0 }),
	},
	// 403: the token is valid but the plan does not include the dataset
	// (HaveIBeenRansom gates parts of its API behind paid plans).
	PERMISSION_ERROR: {
		match: (error: Error) => statusOf(error) === 403,
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => statusOf(error) === 404,
		handler: async () => ({ maxRetries: 0 }),
	},
	// 400 (a bad `dataset`, Breach House's `missing_q` / `invalid_type`) and a
	// ZodError raised before any request was sent.
	VALIDATION_ERROR: {
		match: (error: Error) =>
			error.name === 'ZodError' || statusOf(error) === 400,
		handler: async () => ({ maxRetries: 0 }),
	},
	// A 5xx on a read may be a transient outage, and replaying a GET that
	// only spent lookup quota cannot double-apply anything — both operations
	// here are reads, but the method check keeps that true if a write joins.
	SERVER_ERROR: {
		match: (error: Error) =>
			error instanceof ApiError &&
			error.request.method === 'GET' &&
			error.status >= 500,
		handler: async () => ({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff' as const,
		}),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;

// Handlers match in key order and DEFAULT matches everything, so it stays
// last even when the caller adds or overrides handlers.
export function mergeErrorHandlers(
	builtin: CorsairErrorHandler,
	user: CorsairErrorHandler | undefined,
): CorsairErrorHandler {
	if (!user) return builtin;
	const { DEFAULT: builtinDefault, ...builtinRest } = builtin;
	const { DEFAULT: userDefault, ...userRest } = user;
	const fallback = userDefault ?? builtinDefault;
	return fallback
		? { ...builtinRest, ...userRest, DEFAULT: fallback }
		: { ...builtinRest, ...userRest };
}
