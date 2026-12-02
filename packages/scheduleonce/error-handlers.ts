import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { oncehubErrorBody, ScheduleonceTransportError } from './client';

function statusOf(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

// A failed write may have gone through (book, cancel, reschedule, reassign
// carry no idempotency keys), so only GETs are replayed after a 5xx, a
// timeout or a dropped connection.
function isRead(error: Error): boolean {
	if (error instanceof ScheduleonceTransportError) {
		return error.method === 'GET';
	}
	return error instanceof ApiError && error.request.method === 'GET';
}

async function readsOnly(error: Error) {
	return isRead(error)
		? { maxRetries: 2, retryStrategy: 'exponential_backoff' as const }
		: { maxRetries: 0 };
}

// Error types and statuses: https://help.oncehub.com/developers/overview/error-handling.
// Core runs the first handler whose match passes, in key order, so the
// specific matchers sit above the broad ones.
export const errorHandlers = {
	// 5 requests per second per account. Core's request() has already retried
	// the 429 three times with backoff, so nothing retries it again here.
	RATE_LIMIT_ERROR: {
		match: (error: Error) =>
			statusOf(error) === 429 ||
			oncehubErrorBody(error).type === 'rate_limit_error',
		handler: async () => ({ maxRetries: 0 }),
	},
	// A wrong or missing key (401 authentication_error, "Invalid API key.").
	AUTH_ERROR: {
		match: (error: Error) =>
			statusOf(error) === 401 ||
			oncehubErrorBody(error).type === 'authentication_error',
		handler: async () => ({ maxRetries: 0 }),
	},
	// 403: the plan has no API access ("Your account plan does not support API
	// access.", Enterprise and trials only) or the key lacks a permission.
	// Permanent until the account changes, so never retried.
	FORBIDDEN_ERROR: {
		match: (error: Error) => statusOf(error) === 403,
		handler: async () => ({ maxRetries: 0 }),
	},
	// Unknown id: a 404, or the documented not-found body, an
	// invalid_request_error carrying param "id".
	NOT_FOUND_ERROR: {
		match: (error: Error) => {
			const body = oncehubErrorBody(error);
			return (
				statusOf(error) === 404 ||
				(body.type === 'invalid_request_error' && body.param === 'id')
			);
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	// Bad input (400, 409 duplicate webhook name, 422); the same request fails
	// the same way.
	INVALID_REQUEST_ERROR: {
		match: (error: Error) => {
			const status = statusOf(error);
			return (
				status === 400 ||
				status === 409 ||
				status === 422 ||
				oncehubErrorBody(error).type === 'invalid_request_error'
			);
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	// OnceHub answers 5xx with the api_error type; a 408 is a gateway timeout.
	API_ERROR: {
		match: (error: Error) => {
			const status = statusOf(error);
			return (
				status === 408 ||
				(status !== undefined && status >= 500) ||
				oncehubErrorBody(error).type === 'api_error'
			);
		},
		handler: readsOnly,
	},
	// No response at all: network reset, DNS failure, abort or fetch timeout.
	TRANSPORT_ERROR: {
		match: (error: Error) => error instanceof ScheduleonceTransportError,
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
	// A key the caller set to undefined counts as absent, as it does in core.
	const merged: CorsairErrorHandler = Object.fromEntries(
		Object.entries(userRest).filter(([, entry]) => entry !== undefined),
	);
	for (const [name, entry] of Object.entries(builtinRest)) {
		if (merged[name] === undefined && entry) merged[name] = entry;
	}
	const fallback = userDefault ?? builtinDefault;
	if (fallback) merged.DEFAULT = fallback;
	return merged;
}
