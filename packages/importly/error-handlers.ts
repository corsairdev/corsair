import type { CorsairErrorHandler, ErrorContext } from 'corsair/core';
import { ApiError } from 'corsair/http';

/**
 * Importly's machine-readable error code, carried in the `code` field of the
 * standard error payload (`{ success: false, error, code, documentationUrl }`):
 * `UNAUTHORIZED`, `INSUFFICIENT_BALANCE`, `RATE_LIMITED`, `INVALID_URL`,
 * `PLAYLIST_NOT_SUPPORTED`, `INVALID_REQUEST`, `NOT_FOUND`, `INTERNAL_ERROR`.
 * https://www.importly.io/docs
 */
function importlyErrorCode(error: Error): string | undefined {
	if (!(error instanceof ApiError)) return undefined;
	// unknown: provider error/response JSON has no single stable schema
	const body: unknown = error.body;
	if (!body || typeof body !== 'object') return undefined;
	// unknown: request body keys differ per operation; Zod validates upstream
	const code = (body as Record<string, unknown>).code;
	return typeof code === 'string' ? code : undefined;
}

function hasStatus(error: Error, ...statuses: number[]): boolean {
	return error instanceof ApiError && statuses.includes(error.status);
}

/**
 * Operations that start a job. Importly may have accepted the first request
 * before a 5xx, a timeout or a dropped connection, so repeating it can start
 * (and bill) a second job. They are retried only when the caller passed an
 * `idempotencyKey`, which Importly uses to return the first job instead.
 */
const JOB_STARTS = new Set([
	'media.startImport',
	'transcript.start',
	'metadata.start',
	'metadata.startBasic',
	'collection.start',
]);

function unsafeToReplay(context: ErrorContext): boolean {
	return (
		JOB_STARTS.has(context.operation) &&
		typeof context.input?.idempotencyKey !== 'string'
	);
}

export const errorHandlers = {
	/** HTTP 429 / `RATE_LIMITED` — carries `Retry-After`. */
	RATE_LIMIT_ERROR: {
		match: (error: Error) =>
			hasStatus(error, 429) || importlyErrorCode(error) === 'RATE_LIMITED',
		handler: async (error: Error) => ({
			maxRetries: 5,
			retryStrategy: 'exponential_backoff_jitter' as const,
			...(error instanceof ApiError && error.retryAfter !== undefined
				? { headersRetryAfterMs: error.retryAfter }
				: {}),
		}),
	},

	/** HTTP 401 / `UNAUTHORIZED` — a missing or invalid API key. Never retried. */
	AUTH_ERROR: {
		match: (error: Error) =>
			hasStatus(error, 401) || importlyErrorCode(error) === 'UNAUTHORIZED',
		handler: async () => ({ maxRetries: 0 }),
	},

	/**
	 * HTTP 402 / `INSUFFICIENT_BALANCE` — the balance is below what the job
	 * needs. Retrying cannot change the outcome until credits are added.
	 */
	PERMISSION_ERROR: {
		match: (error: Error) =>
			hasStatus(error, 402, 403) ||
			importlyErrorCode(error) === 'INSUFFICIENT_BALANCE',
		handler: async () => ({ maxRetries: 0 }),
	},

	/** HTTP 404 / `NOT_FOUND` — an unknown job id. */
	NOT_FOUND_ERROR: {
		match: (error: Error) =>
			hasStatus(error, 404) || importlyErrorCode(error) === 'NOT_FOUND',
		handler: async () => ({ maxRetries: 0 }),
	},

	/**
	 * HTTP 400 — `INVALID_REQUEST`, `INVALID_URL`, `PLAYLIST_NOT_SUPPORTED`,
	 * `NOT_A_COLLECTION`, `COLLECTION_NOT_SUPPORTED` or `INVALID_CURSOR`.
	 * A malformed request is not retryable.
	 */
	BAD_REQUEST_ERROR: {
		match: (error: Error) =>
			hasStatus(error, 400, 415, 422) ||
			importlyErrorCode(error) === 'INVALID_REQUEST' ||
			importlyErrorCode(error) === 'INVALID_URL',
		handler: async () => ({ maxRetries: 0 }),
	},

	/** HTTP 5xx / `INTERNAL_ERROR` — transient on Importly's side. */
	SERVER_ERROR: {
		match: (error: Error) =>
			(error instanceof ApiError && error.status >= 500) ||
			importlyErrorCode(error) === 'INTERNAL_ERROR',
		handler: async (_error: Error, context: ErrorContext) => ({
			maxRetries: unsafeToReplay(context) ? 0 : 3,
			retryStrategy: 'exponential_backoff' as const,
		}),
	},

	/** The 20s request deadline in `client.ts` elapsed. */
	TIMEOUT_ERROR: {
		match: (error: Error) => error.name === 'TimeoutError',
		handler: async (_error: Error, context: ErrorContext) => ({
			maxRetries: unsafeToReplay(context) ? 0 : 2,
			retryStrategy: 'linear_2s' as const,
		}),
	},

	/** fetch() could not reach the API, or refused to follow a redirect. */
	NETWORK_ERROR: {
		match: (error: Error) =>
			!(error instanceof ApiError) &&
			(error.name === 'TypeError' ||
				/fetch failed|redirect/i.test(error.message)),
		handler: async (_error: Error, context: ErrorContext) => ({
			maxRetries: unsafeToReplay(context) ? 0 : 2,
			retryStrategy: 'linear_2s' as const,
		}),
	},

	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
