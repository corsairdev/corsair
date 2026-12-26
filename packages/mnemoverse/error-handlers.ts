import type { CorsairErrorHandler, ErrorContext } from 'corsair/core';
import { ApiError } from 'corsair/http';

// Error bodies follow one shape, {code, message, requestId, retryable,
// details}: https://mnemoverse.com/docs/api/reference#error-responses

function statusOf(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

// The API says in the body whether a retry can succeed. Of its three 429s
// only the per-minute limit is retryable; a spent daily quota (back at 00:00
// UTC) and a write blocked by the subscription or atom limit are not.
function isRetryable(error: Error): boolean {
	if (!(error instanceof ApiError)) return false;
	const body: unknown = error.body;
	return (
		typeof body === 'object' &&
		body !== null &&
		(body as { retryable?: unknown }).retryable === true
	);
}

// The per-minute window is one minute, so a longer Retry-After means some
// other limit answered; that one is not retried.
const MAX_RATE_LIMIT_WAIT_MS = 60_000;

const READ_OPERATIONS = new Set([
	'memory.read',
	'memory.recent',
	'memory.stats',
]);

// A 5xx or a network failure is retried only where a second call cannot store
// anything twice: the reads, and a batch sent with an Idempotency-Key, which
// the API answers from its cache for 24 hours. A single write or a rating may
// already have landed.
function isReplayable(context: ErrorContext): boolean {
	if (READ_OPERATIONS.has(context.operation)) return true;
	const key = context.input?.idempotency_key;
	return (
		context.operation === 'memory.writeBatch' &&
		typeof key === 'string' &&
		key.length > 0
	);
}

function isNetworkFailure(error: Error): boolean {
	return (
		!(error instanceof ApiError) &&
		(error.name === 'TimeoutError' ||
			(error.name === 'TypeError' && error.message === 'fetch failed'))
	);
}

const stop = async () => ({ maxRetries: 0 });

export const errorHandlers = {
	// The per-minute limit, retryable: true with Retry-After. client.ts turns
	// core's own 429 retries off, so this is the only place a 429 is retried.
	// Any operation may retry it: the API refused the request before running it.
	RATE_LIMIT_ERROR: {
		match: (error: Error) =>
			statusOf(error) === 429 &&
			isRetryable(error) &&
			((error as ApiError).retryAfter ?? 0) <= MAX_RATE_LIMIT_WAIT_MS,
		handler: async (error: Error) => ({
			maxRetries: 3,
			headersRetryAfterMs:
				error instanceof ApiError ? error.retryAfter : undefined,
			retryStrategy: 'exponential_backoff' as const,
		}),
	},
	// The other 429s: the daily quota or a write blocked by the subscription.
	// Waiting a few seconds cannot help.
	QUOTA_ERROR: {
		match: (error: Error) => statusOf(error) === 429,
		handler: stop,
	},
	// 401: missing, malformed, unknown or revoked key; details.reason says which.
	AUTH_ERROR: {
		match: (error: Error) => statusOf(error) === 401,
		handler: stop,
	},
	PERMISSION_ERROR: {
		match: (error: Error) => statusOf(error) === 403,
		handler: stop,
	},
	// 400 for any rejected body; 422 only from a batch that carries supersedes.
	VALIDATION_ERROR: {
		match: (error: Error) => {
			const status = statusOf(error);
			return error.name === 'ZodError' || status === 400 || status === 422;
		},
		handler: stop,
	},
	// A supersedes target that does not exist in the organization.
	NOT_FOUND_ERROR: {
		match: (error: Error) => statusOf(error) === 404,
		handler: stop,
	},
	// A supersedes target already replaced, an external_ref already used, or an
	// Idempotency-Key reused with a different batch.
	CONFLICT_ERROR: {
		match: (error: Error) => statusOf(error) === 409,
		handler: stop,
	},
	SERVER_ERROR: {
		match: (error: Error, context: ErrorContext) =>
			(statusOf(error) ?? 0) >= 500 && isReplayable(context),
		handler: async () => ({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff' as const,
		}),
	},
	NETWORK_ERROR: {
		match: (error: Error, context: ErrorContext) =>
			isNetworkFailure(error) && isReplayable(context),
		handler: async () => ({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff' as const,
		}),
	},
	DEFAULT: {
		match: () => true,
		handler: stop,
	},
} satisfies CorsairErrorHandler;
