import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { anymailfinderEndpointMeta } from './endpoints/catalog';
import { anymailfinderOperations } from './endpoints/manifest';

// Anymail Finder documents no rate limit and no 429; a 429 that comes anyway
// is retried by core (client.ts). The status is the signal; the message text
// is a fallback for an error that lost it.
function text(error: Error): string {
	return error.message.toLowerCase();
}

function status(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

/** Routes that only read, whatever their method (a search sent as POST). */
const READ_ROUTES = new Set(
	anymailfinderOperations
		.filter(
			(operation) =>
				anymailfinderEndpointMeta[
					operation.id as keyof typeof anymailfinderEndpointMeta
				]?.riskLevel === 'read',
		)
		.map((operation) => `${operation.method} ${operation.path}`),
);

/**
 * Reads that start a search: a retried request could start a second one, and
 * Anymail Finder documents no idempotency key.
 */
const JOB_ROUTES = new Set(['POST /bulk/json', 'POST /geo-lead']);

function isRead(error: Error): boolean {
	if (!(error instanceof ApiError)) return false;
	const method = error.request?.method;
	if (method === 'GET') return true;
	const route = `${method} ${error.request?.url}`;
	return READ_ROUTES.has(route) && !JOB_ROUTES.has(route);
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
		// Only reads that start no search are retried: a write or a new search
		// may already have happened. A repeated find or verification within 30
		// days is free, so retrying one costs nothing more.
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
