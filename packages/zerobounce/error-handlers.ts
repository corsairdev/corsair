import type { CorsairErrorHandler } from 'corsair/core';
import {
	isReplayableZeroBounceRequest,
	isZeroBounceAuthOrCreditsError,
	ZeroBounceAPIError,
	zeroBounceErrorCode,
	zeroBounceErrorStatus,
} from './client';

// An HTTP error arrives as core's ApiError; a 200 whose body reports a failure,
// or a request that got no answer, arrives as ZeroBounceAPIError.
// Reference: https://www.zerobounce.net/docs/api-dashboard/api-error-codes
export const errorHandlers = {
	// ZeroBounce sends one message for a refused key and a spent balance
	// ("Invalid API Key or your account ran out of credits"). Neither clears on
	// a retry, and 200 bad-key calls in an hour lock the key for an hour (a day
	// on getcredits), so this is never retried.
	AUTH_ERROR: {
		match: (error: Error) => isZeroBounceAuthOrCreditsError(error),
		handler: async () => ({ maxRetries: 0 }),
	},
	// A 429 means the key is blocked: for a minute on validate, ten minutes on
	// a batch, an hour on most endpoints and a day on getcredits. No Retry-After
	// is sent, and a retry seconds later lands in the same block, so the caller
	// gets the error instead.
	RATE_LIMIT_ERROR: {
		match: (error: Error) => zeroBounceErrorStatus(error) === 429,
		handler: async () => ({ maxRetries: 0 }),
	},
	// A missing or malformed parameter, or a 400/403/404/405 from the firewall.
	// A retry sends the same request, and 100 bad requests in a minute block
	// the key for an hour.
	VALIDATION_ERROR: {
		match: (error: Error) => {
			const status = zeroBounceErrorStatus(error);
			const code = zeroBounceErrorCode(error);
			return (
				error.name === 'ZodError' ||
				code === 'INVALID_INPUT' ||
				code === 'NOT_FOUND' ||
				status === 400 ||
				status === 403 ||
				status === 404 ||
				status === 405
			);
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	// 500, 520 and 524 are ZeroBounce's own failures ("retry at your earliest
	// convenience"). A free read is replayed. A paid call is not: ZeroBounce
	// does not say whether a 5xx was charged, and a replay could spend credits
	// twice. Filter add and delete are free but are writes, so they are not
	// replayed either.
	SERVER_ERROR: {
		match: (error: Error) => (zeroBounceErrorStatus(error) ?? 0) >= 500,
		handler: async (error: Error) => ({
			maxRetries: isReplayableZeroBounceRequest(error) ? 2 : 0,
			retryStrategy: 'exponential_backoff' as const,
		}),
	},
	// A timeout or dropped connection does not prove the request never reached
	// ZeroBounce, so only a free read is replayed. TIMEOUT sits before NETWORK
	// because a timeout is also a transport failure.
	TIMEOUT_ERROR: {
		match: (error: Error) =>
			error instanceof ZeroBounceAPIError && error.timedOut,
		handler: async (error: Error) => ({
			maxRetries: isReplayableZeroBounceRequest(error) ? 1 : 0,
			retryStrategy: 'linear_2s' as const,
		}),
	},
	NETWORK_ERROR: {
		match: (error: Error) =>
			error instanceof ZeroBounceAPIError && error.transport,
		handler: async (error: Error) => ({
			maxRetries: isReplayableZeroBounceRequest(error) ? 2 : 0,
			retryStrategy: 'exponential_backoff' as const,
		}),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;

// Handlers match in key order and DEFAULT matches everything, so caller
// handlers go first, every builtin the caller did not name follows, and the
// fallback stays last.
export function mergeErrorHandlers(
	builtin: CorsairErrorHandler,
	user: CorsairErrorHandler | undefined,
): CorsairErrorHandler {
	if (!user) return builtin;
	const { DEFAULT: builtinDefault, ...builtinRest } = builtin;
	const { DEFAULT: userDefault, ...userRest } = user;
	const merged: CorsairErrorHandler = { ...userRest };
	for (const [name, entry] of Object.entries(builtinRest)) {
		if (!(name in merged)) merged[name] = entry;
	}
	const fallback = userDefault ?? builtinDefault;
	if (fallback) merged.DEFAULT = fallback;
	return merged;
}
