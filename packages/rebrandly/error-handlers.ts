import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { rebrandlyEndpointMeta } from './endpoints/catalog';
import { rebrandlyOperations } from './endpoints/manifest';

// Rebrandly errors keep its code, message and the fields it names, and drop the request data.
// The status is the signal; the message text is a fallback for an error that
// lost it.
function text(error: Error): string {
	return error.message.toLowerCase();
}

function status(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

/**
 * Rebrandly answers 403 for bad input and plan limits as well as for missing
 * permissions (developers.rebrandly.com/docs/validation-errors,
 * /docs/403-already-exists-errors, /docs/403-limit-exceeded). A 403 that names
 * a field, lists `errors`, or carries a code other than `Forbidden` or
 * `Unauthorized` is the request's fault, not the connection's.
 */
export function isRebrandlyRequestError(error: Error): boolean {
	if (!(error instanceof ApiError) || error.status !== 403) return false;
	const body = error.body;
	if (typeof body !== 'object' || body === null || Array.isArray(body)) {
		return false;
	}
	// `unknown` because the error body is untrusted provider JSON.
	const fields = body as Record<string, unknown>;
	if (typeof fields.property === 'string' || Array.isArray(fields.errors)) {
		return true;
	}
	return (
		typeof fields.code === 'string' &&
		!/^(forbidden|unauthorized)$/i.test(fields.code)
	);
}

/** Routes that only read, whatever their method (a search sent as POST). */
const READ_ROUTES = new Set(
	rebrandlyOperations
		.filter(
			(operation) =>
				rebrandlyEndpointMeta[
					operation.id as keyof typeof rebrandlyEndpointMeta
				]?.riskLevel === 'read',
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
			if (code !== undefined) return code === 429;
			const msg = text(error);
			return msg.includes('too many requests') || msg.includes('rate limit');
		},
		// The client has already retried this 429 (up to three times, when the
		// wait is a minute or less) before it reaches a handler. Retrying the endpoint again
		// would multiply the attempts.
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			if (code !== undefined) {
				return (
					code === 401 || (code === 403 && !isRebrandlyRequestError(error))
				);
			}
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
					code === 422 ||
					isRebrandlyRequestError(error)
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
		// Rebrandly documents no idempotency keys.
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
