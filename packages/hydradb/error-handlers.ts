import type { CorsairErrorHandler } from 'corsair/core';
import { HydraDbApiError } from './errors';

// Envelope error.code strings, matched before any status fallback.
// https://docs.hydradb.com — error codes and the retry contract.
const AUTH_CODES = new Set(['UNAUTHORIZED']);
const PERMISSION_CODES = new Set(['FORBIDDEN']);
const NOT_FOUND_CODES = new Set([
	'DATABASE_NOT_FOUND',
	'FILE_NOT_FOUND',
	'NOT_FOUND',
]);
// Ingest pipeline states (TENANT_INFRA_NOT_READY, SOURCE_PROCESSING,
// PROCESSING_FAILED) and conflicts (DATABASE_ALREADY_EXISTS) all need the
// request to change before a retry can work.
const VALIDATION_CODES = new Set([
	'INVALID_INPUT',
	'VALIDATION_ERROR',
	'PARSE_ERROR',
	'DATABASE_ALREADY_EXISTS',
	'TENANT_INFRA_NOT_READY',
	'SOURCE_PROCESSING',
	'PROCESSING_FAILED',
]);

function of(error: Error): HydraDbApiError | undefined {
	return error instanceof HydraDbApiError ? error : undefined;
}

function codeOf(error: Error): string | undefined {
	return of(error)?.code;
}

function statusOf(error: Error): number | undefined {
	return of(error)?.status;
}

// HydraDB says to retry 429/500/502/503 honouring Retry-After. The core HTTP
// layer has already retried this 429 (three times, honouring Retry-After)
// before it reaches a handler, so this one does not retry again. Retrying a
// failed write could repeat it, so 5xx is replayed only on reads: GETs and
// the idempotent POST reads (query.search, context.list).
export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) =>
			statusOf(error) === 429 || codeOf(error) === 'RATE_LIMITED',
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		match: (error: Error) =>
			codeOf(error) !== undefined
				? AUTH_CODES.has(codeOf(error) ?? '')
				: statusOf(error) === 401,
		handler: async () => ({ maxRetries: 0 }),
	},
	PERMISSION_ERROR: {
		match: (error: Error) =>
			codeOf(error) !== undefined
				? PERMISSION_CODES.has(codeOf(error) ?? '')
				: statusOf(error) === 403,
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) =>
			codeOf(error) !== undefined
				? NOT_FOUND_CODES.has(codeOf(error) ?? '')
				: statusOf(error) === 404,
		handler: async () => ({ maxRetries: 0 }),
	},
	VALIDATION_ERROR: {
		match: (error: Error) => {
			const code = codeOf(error);
			if (code !== undefined) return VALIDATION_CODES.has(code);
			const status = statusOf(error);
			return (
				error.name === 'ZodError' ||
				status === 400 ||
				status === 409 ||
				status === 413 ||
				status === 415 ||
				status === 422
			);
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	SERVER_ERROR: {
		match: (error: Error) => {
			const status = statusOf(error);
			return (
				(status === 500 || status === 502 || status === 503) &&
				(of(error)?.method === 'GET' || of(error)?.replaySafe === true)
			);
		},
		handler: async (error: Error) => ({
			maxRetries: 3,
			retryStrategy: 'exponential_backoff' as const,
			headersRetryAfterMs:
				of(error)?.retryAfter !== undefined
					? (of(error)?.retryAfter ?? 0) * 1000
					: undefined,
		}),
	},
	// Transport failures (status undefined, a cause kept from the original
	// error). Replayed only on reads, like a 5xx.
	NETWORK_ERROR: {
		match: (error: Error) =>
			error instanceof HydraDbApiError &&
			error.status === undefined &&
			error.cause !== undefined &&
			(error.method === 'GET' || error.replaySafe),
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
// last even when the caller adds or overrides handlers. Caller keys spread
// first; builtin keys keep their own entries.
export function mergeErrorHandlers(
	builtin: CorsairErrorHandler,
	user: CorsairErrorHandler | undefined,
): CorsairErrorHandler {
	if (!user) return builtin;
	const { DEFAULT: builtinDefault, ...builtinRest } = builtin;
	const { DEFAULT: userDefault, ...userRest } = user;
	const fallback = userDefault ?? builtinDefault;
	return fallback
		? { ...userRest, ...builtinRest, DEFAULT: fallback }
		: { ...userRest, ...builtinRest };
}
