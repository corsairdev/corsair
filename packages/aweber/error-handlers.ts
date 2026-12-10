import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { aweberEndpointMeta } from './endpoints/catalog';
import { aweberOperations } from './endpoints/manifest';

// AWeber errors keep its type and message and drop the request data.
// The status is the signal; the message text is a fallback for an error that
// lost it.
function text(error: Error): string {
	return error.message.toLowerCase();
}

function status(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

/** AWeber's "try again using an exponential backoff" 403s (Troubleshooting). */
const TRY_LATER = /at this time/;

/**
 * 403s about the account's state (Troubleshooting): suspended, on hold,
 * subscriber complaints, the plan's subscriber limit, a body over 1 MB.
 * Reconnecting doesn't change any of them.
 */
const ACCOUNT_STATE =
	/account temporarily suspended|not available while the account is on hold|subscriber complaints error|subscriber limit reached|resource temporarily unavailable/;

/** Routes that only read, whatever their method (a search sent as POST). */
const READ_ROUTES = new Set(
	aweberOperations
		.filter(
			(operation) =>
				aweberEndpointMeta[operation.id as keyof typeof aweberEndpointMeta]
					?.riskLevel === 'read',
		)
		.map((operation) => `${operation.method} ${operation.path}`),
);

function isRead(error: Error): boolean {
	if (!(error instanceof ApiError)) return false;
	const method = error.request?.method;
	if (method === 'GET') return true;
	return READ_ROUTES.has(`${method} ${error.request?.url}`);
}

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			// AWeber answers a rate limit with 403 "Rate Limit Error", not 429.
			if (code === 403) return text(error).includes('rate limit error');
			if (code !== undefined) return code === 429;
			const msg = text(error);
			return msg.includes('too many requests') || msg.includes('rate limit');
		},
		// The client has already retried this rate limit (up to three times,
		// when the wait is a minute or less) before it reaches a handler. Retrying the endpoint again
		// would multiply the attempts.
		handler: async () => ({ maxRetries: 0 }),
	},
	// The client has already retried a read; a write is reported as refused
	// for now, never as a sign-in problem.
	TEMPORARY_REFUSAL: {
		match: (error: Error) =>
			status(error) === 403 && TRY_LATER.test(text(error)),
		handler: async () => ({ maxRetries: 0 }),
	},
	PERMISSION_ERROR: {
		match: (error: Error) =>
			status(error) === 403 && ACCOUNT_STATE.test(text(error)),
		handler: async () => ({ maxRetries: 0 }),
	},
	// A 401 (after the client's one refresh), or a 403 about the app's access:
	// the "Manage All Email Communications" permission, or an OAuth scope.
	AUTH_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			if (code !== undefined) return code === 401 || code === 403;
			const msg = text(error);
			return msg.includes('unauthorized') || msg.includes('forbidden');
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			if (code !== undefined) return code === 404;
			return text(error).includes('not found');
		},
		// A record that was deleted: retrying won't bring it back.
		handler: async () => ({ maxRetries: 0 }),
	},
	BAD_REQUEST_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			if (code !== undefined)
				return (
					code === 400 ||
					code === 402 ||
					code === 405 ||
					code === 406 ||
					code === 409 ||
					code === 413 ||
					code === 415 ||
					code === 422
				);
			const msg = text(error);
			return msg.includes('bad request') || msg.includes('invalid input');
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	SERVER_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			return code !== undefined && code >= 500;
		},
		// Only reads are retried: a write may already have happened, and
		// AWeber documents no idempotency keys.
		handler: async (error: Error) =>
			isRead(error)
				? { maxRetries: 2, retryStrategy: 'exponential_backoff' as const }
				: { maxRetries: 0 },
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
