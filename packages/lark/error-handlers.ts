import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { LARK_RETRYABLE_POSTS } from './client';
import { larkOperations } from './endpoints/manifest';

// Lark errors keep its code, msg and violations and drop the request data.
// The status is the signal; the message text is a fallback for an error that
// lost it.
function text(error: Error): string {
	return error.message.toLowerCase();
}

function status(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

/**
 * Routes that may be sent again after a server error: every GET, and the
 * POST routes that only query (`LARK_RETRYABLE_POSTS`). Set apart from risk
 * levels, so a write or a job start is never repeated.
 */
const RETRYABLE_POSTS = new Set(
	larkOperations
		.filter((operation) => LARK_RETRYABLE_POSTS.has(operation.id))
		.map((operation) => `${operation.method} ${operation.path}`),
);

function isRetryable(error: Error): boolean {
	if (!(error instanceof ApiError)) return false;
	const method = error.request?.method;
	if (method === 'GET') return true;
	return RETRYABLE_POSTS.has(`${method} ${error.request?.url}`);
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
		// Only GETs and the listed query POSTs are retried: a write may
		// already have happened. Some writes take an idempotency key (`uuid`
		// on messages.create/reply/forward, chats.create,
		// approvalInstances.create...; `client_token` on Base records and
		// fields, document blocks, departments.create...), but it is optional
		// and only dedupes when the caller sent one, so those aren't retried
		// either.
		handler: async (error: Error) =>
			isRetryable(error)
				? { maxRetries: 2, retryStrategy: 'exponential_backoff' as const }
				: { maxRetries: 0 },
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
