import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { rpcMethodOf } from './client';
import { serpstatEndpointMeta } from './endpoints/catalog';
import { serpstatOperations } from './endpoints/manifest';

// Serpstat answers a rate limit with HTTP 200 and error code 429 in the body;
// the client raises it as an ApiError with status 429 after its own retries.
// The status is the signal; the message text is a fallback for an error that
// lost it.
function text(error: Error): string {
	return error.message.toLowerCase();
}

function status(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

/** JSON-RPC methods that only read (every call is POST /). */
const READ_METHODS = new Set(
	serpstatOperations
		.filter(
			(operation) =>
				serpstatEndpointMeta[operation.id as keyof typeof serpstatEndpointMeta]
					?.riskLevel === 'read',
		)
		.map((operation) => operation.rpcMethod),
);

function isRead(error: Error): boolean {
	if (!(error instanceof ApiError)) return false;
	const method = rpcMethodOf(error.request);
	return method !== undefined && READ_METHODS.has(method);
}

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			if (code !== undefined) return code === 429;
			const msg = text(error);
			return msg.includes('too many requests') || msg.includes('rate limit');
		},
		// The client has already retried this 429 three times (after 1, 2 and 4
		// seconds; core does the same for an HTTP 429) before it reaches a
		// handler. Retrying the endpoint again would multiply the attempts.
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
		// Only reads are retried: a write may already have happened, and
		// Serpstat documents no idempotency keys.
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
