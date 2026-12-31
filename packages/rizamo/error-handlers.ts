import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { isReplayable } from './client';

const statusOf = (error: Error) =>
	error instanceof ApiError ? error.status : undefined;

const stop = async () => ({ maxRetries: 0 });
const tryAgain = async () => ({
	maxRetries: 2,
	retryStrategy: 'exponential_backoff' as const,
});

/**
 * Nothing is logged here: Rizamo's messages can name an account or quote a
 * network's answer. Callers read them on the ApiError.
 * https://docs.rizamo.com/errors
 */
export const errorHandlers = {
	// Core's request() has already waited out this 429 three times.
	RATE_LIMIT_ERROR: {
		match: (error: Error) => statusOf(error) === 429,
		handler: stop,
	},
	// 401: the key was deleted or expired.
	AUTH_ERROR: {
		match: (error: Error) => statusOf(error) === 401,
		handler: stop,
	},
	// 403: the key lacks the scope, which the message names.
	PERMISSION_ERROR: {
		match: (error: Error) => statusOf(error) === 403,
		handler: stop,
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => statusOf(error) === 404,
		handler: stop,
	},
	// The request has to change: a field, a full queue (409), a reused Idempotency-Key (422).
	VALIDATION_ERROR: {
		match: (error: Error) => {
			const status = statusOf(error);
			return status !== undefined && status >= 400 && status < 500;
		},
		handler: stop,
	},
	// A write may have landed before a 5xx or a lost answer, so only reads and keyed writes run again.
	SERVER_ERROR: {
		match: (error: Error) =>
			(statusOf(error) ?? 0) >= 500 && isReplayable(error),
		handler: tryAgain,
	},
	NETWORK_ERROR: {
		match: (error: Error) =>
			!(error instanceof ApiError) && isReplayable(error),
		handler: tryAgain,
	},
	DEFAULT: {
		match: () => true,
		handler: stop,
	},
} satisfies CorsairErrorHandler;

/**
 * The caller's handlers run before the plugin's, and a DEFAULT, which matches
 * every error, stays last.
 */
export function mergeErrorHandlers(
	own: CorsairErrorHandler,
	callers: CorsairErrorHandler | undefined,
): CorsairErrorHandler {
	if (!callers) return own;
	const { DEFAULT: callersDefault, ...callersRest } = callers;
	const { DEFAULT: ownDefault, ...ownRest } = own;
	const kept = Object.entries(ownRest).filter(
		([name]) => !(name in callersRest),
	);
	const fallback = callersDefault ?? ownDefault;
	return {
		...callersRest,
		...Object.fromEntries(kept),
		...(fallback ? { DEFAULT: fallback } : {}),
	};
}
