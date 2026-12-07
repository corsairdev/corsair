import type { CorsairErrorHandler } from 'corsair/core';
import { FraudLabsProAPIError } from './client';

function isTimeoutError(error: Error): boolean {
	if (error instanceof FraudLabsProAPIError && error.status === 408) {
		return true;
	}
	if (error.name === 'TimeoutError' || error.name === 'AbortError') {
		return true;
	}
	const cause = error.cause;
	return (
		(cause instanceof Error || cause instanceof DOMException) &&
		(cause.name === 'TimeoutError' || cause.name === 'AbortError')
	);
}

export const errorHandlers = {
	PERMISSION_ERROR: {
		match: (error: Error) =>
			error instanceof FraudLabsProAPIError && error.isPermissionError,
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		match: (error: Error) =>
			error instanceof FraudLabsProAPIError && error.isAuthError,
		handler: async () => ({ maxRetries: 0 }),
	},
	INSUFFICIENT_CREDITS_ERROR: {
		match: (error: Error) =>
			error instanceof FraudLabsProAPIError && error.isInsufficientCredits,
		handler: async () => ({ maxRetries: 0 }),
	},
	RATE_LIMIT_ERROR: {
		match: (error: Error) =>
			error instanceof FraudLabsProAPIError && error.isRateLimit,
		handler: async (error: Error) => ({
			maxRetries: 3,
			headersRetryAfterMs:
				error instanceof FraudLabsProAPIError ? error.retryAfter : undefined,
			retryStrategy: 'exponential_backoff' as const,
		}),
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) =>
			error instanceof FraudLabsProAPIError && error.isNotFound,
		handler: async () => ({ maxRetries: 0 }),
	},
	CONFLICT_ERROR: {
		match: (error: Error) =>
			error instanceof FraudLabsProAPIError && error.isConflict,
		handler: async () => ({ maxRetries: 0 }),
	},
	VALIDATION_ERROR: {
		match: (error: Error) =>
			error.name === 'ZodError' ||
			(error instanceof FraudLabsProAPIError &&
				(error.status === 400 || error.status === 422)),
		handler: async () => ({ maxRetries: 0 }),
	},
	TIMEOUT_ERROR: {
		match: (error: Error) => isTimeoutError(error),
		handler: async (error: Error) =>
			error instanceof FraudLabsProAPIError && error.replayable
				? {
						maxRetries: 2,
						retryStrategy: 'exponential_backoff' as const,
					}
				: { maxRetries: 0 },
	},
	NETWORK_ERROR: {
		match: (error: Error) =>
			error instanceof FraudLabsProAPIError &&
			error.isTransportError &&
			error.replayable,
		handler: async () => ({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff' as const,
		}),
	},
	SERVER_ERROR: {
		match: (error: Error) =>
			error instanceof FraudLabsProAPIError &&
			error.replayable &&
			(error.status ?? 0) >= 500,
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

// Caller keys stay first. DEFAULT stays last because it matches everything.
export function mergeErrorHandlers(
	builtin: CorsairErrorHandler,
	user: CorsairErrorHandler | undefined,
): CorsairErrorHandler {
	if (!user) return builtin;
	const { DEFAULT: userDefault, ...userRest } = user;
	const { DEFAULT: builtinDefault, ...builtinRest } = builtin;
	const merged: CorsairErrorHandler = { ...userRest };
	for (const [name, entry] of Object.entries(builtinRest)) {
		if (!(name in merged)) merged[name] = entry;
	}
	const fallback = userDefault ?? builtinDefault;
	if (fallback) merged.DEFAULT = fallback;
	return merged;
}
