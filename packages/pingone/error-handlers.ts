import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { pingoneEndpointMeta } from './endpoints/catalog';
import { pingoneOperations } from './endpoints/manifest';

// Errors retain the provider reason, HTTP status, and retry metadata. Request data is redacted.
// The status is the signal; the message text is a fallback for an error that
// lost it.
function text(error: Error): string {
	return error.message.toLowerCase();
}

function status(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

type RiskId = keyof typeof pingoneEndpointMeta;

/** Method and route of every operation that does more than read. */
const NOT_READ = new Set(
	pingoneOperations
		.filter((o) => pingoneEndpointMeta[o.id as RiskId]?.riskLevel !== 'read')
		.map((o) => `${o.method} ${o.path}`),
);

/**
 * Whether a failed call only read, so a 5xx may be retried: a GET, else the
 * risk of the operation core names in the handler context. Variants share a
 * route (flows.validate reads, flows.clone writes), so without an operation id
 * a route counts only when every operation on it reads.
 */
function isRead(error: Error, operation?: string): boolean {
	if (!(error instanceof ApiError)) return false;
	const method = error.request?.method;
	if (method === 'GET') return true;
	const meta = operation ? pingoneEndpointMeta[operation as RiskId] : undefined;
	if (meta) return meta.riskLevel === 'read';
	const route = `${method} ${error.request?.url}`;
	return (
		pingoneOperations.some((o) => `${o.method} ${o.path}` === route) &&
		!NOT_READ.has(route)
	);
}

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			if (code !== undefined) return code === 429;
			const msg = text(error);
			return msg.includes('too many requests') || msg.includes('rate limit');
		},
		// Core's request() has already retried this 429 (three times, honouring
		// Retry-After) before it reaches a handler. Retrying the endpoint again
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
		// Only reads are retried: a write may already have happened, and
		// PingOne documents no idempotency keys.
		handler: async (error: Error, context?: { operation?: string }) =>
			isRead(error, context?.operation)
				? { maxRetries: 2, retryStrategy: 'exponential_backoff' as const }
				: { maxRetries: 0 },
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
