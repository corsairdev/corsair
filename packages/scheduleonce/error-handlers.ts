import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { ScheduleonceAPIError } from './client';

function oncehubOf(error: Error): ScheduleonceAPIError | undefined {
	return error instanceof ScheduleonceAPIError ? error : undefined;
}

// A failed write may have gone through (book, cancel, reschedule carry no
// idempotency keys), so only GETs are replayed.
async function readsOnly(error: Error) {
	return oncehubOf(error)?.method === 'GET'
		? { maxRetries: 2, retryStrategy: 'exponential_backoff' as const }
		: { maxRetries: 0 };
}

// Error types and statuses: https://oncehub.readme.io/reference/errors.md.
// OnceHub allows 5 requests per second per account and 200 per 5 minutes per
// IP; a 429 means the request was dropped unprocessed, so a replay cannot
// repeat it, whatever the method was.
export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) =>
			(error instanceof ScheduleonceAPIError &&
				(error.status === 429 || error.errorType === 'rate_limit_error')) ||
			(error instanceof ApiError && error.status === 429),
		handler: async (error: Error) => ({
			maxRetries: 3,
			headersRetryAfterMs: oncehubOf(error)?.retryAfter,
			// OnceHub documents no Retry-After header, so the first backoff
			// step, 1000ms, is the fallback delay.
			retryStrategy: 'exponential_backoff' as const,
		}),
	},
	// A wrong or missing key. No retry can fix it.
	AUTH_ERROR: {
		match: (error: Error) =>
			oncehubOf(error)?.status === 401 ||
			oncehubOf(error)?.errorType === 'authentication_error',
		handler: async () => ({ maxRetries: 0 }),
	},
	// The OnceHub API is Enterprise-gated: a non-Enterprise key gets 403
	// "Your account plan does not support API access." Permanent until the
	// account upgrades, so never retried.
	PLAN_ERROR: {
		match: (error: Error) =>
			oncehubOf(error)?.status === 403 &&
			oncehubOf(error)?.message.includes('plan does not support') === true,
		handler: async () => ({ maxRetries: 0 }),
	},
	// Any other 403, e.g. a scoping or permission problem. Never retried.
	FORBIDDEN_ERROR: {
		match: (error: Error) => oncehubOf(error)?.status === 403,
		handler: async () => ({ maxRetries: 0 }),
	},
	// Unknown id: a 404, or the documented not-found body, an
	// invalid_request_error carrying param "id".
	NOT_FOUND_ERROR: {
		match: (error: Error) => {
			const oncehub = oncehubOf(error);
			return (
				oncehub?.status === 404 ||
				(oncehub?.errorType === 'invalid_request_error' &&
					oncehub?.param === 'id')
			);
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	// Bad input; the same request will fail the same way.
	INVALID_REQUEST_ERROR: {
		match: (error: Error) => {
			const oncehub = oncehubOf(error);
			return (
				oncehub?.status === 400 ||
				oncehub?.status === 422 ||
				oncehub?.errorType === 'invalid_request_error'
			);
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	TIMEOUT_ERROR: {
		match: (error: Error) => {
			const oncehub = oncehubOf(error);
			if (oncehub === undefined) return false;
			// A fetch timeout arrives as a DOMException named TimeoutError;
			// DOMException can fail instanceof Error across realms (jest's
			// per-context one does), so the cause is checked by name.
			const cause = oncehub.cause as { name?: string } | undefined;
			return (
				oncehub.status === 408 ||
				(oncehub.isTransport && cause?.name === 'TimeoutError')
			);
		},
		handler: readsOnly,
	},
	// OnceHub answers 5xx with the api_error type; both mean "try later".
	API_ERROR: {
		match: (error: Error) => {
			const oncehub = oncehubOf(error);
			return (
				oncehub !== undefined &&
				((oncehub.status ?? 0) >= 500 || oncehub.errorType === 'api_error')
			);
		},
		handler: readsOnly,
	},
	// No response at all: network reset, DNS failure or abort.
	TRANSPORT_ERROR: {
		match: (error: Error) => oncehubOf(error)?.isTransport === true,
		handler: readsOnly,
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;

// Core matches handlers in key order and takes the first one, so a caller
// key placed after the same builtin name would never run. Caller keys come
// first, then any builtin the caller did not name, and DEFAULT stays last
// even when the caller replaces it.
export function mergeErrorHandlers(
	builtin: CorsairErrorHandler,
	user: CorsairErrorHandler | undefined,
): CorsairErrorHandler {
	if (!user) return builtin;
	const { DEFAULT: userDefault, ...userRest } = user;
	const { DEFAULT: builtinDefault, ...builtinRest } = builtin;
	const merged: CorsairErrorHandler = { ...userRest };
	for (const [name, entry] of Object.entries(builtinRest)) {
		if (!(name in merged) && entry) merged[name] = entry;
	}
	const fallback = userDefault ?? builtinDefault;
	if (fallback) merged.DEFAULT = fallback;
	return merged;
}
