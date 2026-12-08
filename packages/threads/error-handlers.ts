import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { threadsEndpointMeta } from './endpoints/catalog';
import { threadsOperations } from './endpoints/manifest';

// Threads returns an HTTP status for API errors.
// The status is the signal; the message text is a fallback for an error that
// lost it.
function text(error: Error): string {
	return error.message.toLowerCase();
}

function status(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

/** Routes that only read, whatever their method (a search sent as POST). */
const READ_ROUTES = new Set(
	threadsOperations
		.filter(
			(operation) =>
				threadsEndpointMeta[operation.id as keyof typeof threadsEndpointMeta]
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

/**
 * Meta's Graph error codes (developers.facebook.com/docs/graph-api/guides/error-handling):
 * 4, 17, 32 and 613 are rate limits; 102 and 190 are an expired, revoked or
 * invalid token; 10 and 200-299 are a missing permission. They arrive on
 * HTTP 400 or 403, so the code decides before the status.
 */
const GRAPH_RATE_LIMIT_CODES = new Set([4, 17, 32, 613]);

function graphCode(error: Error): number | undefined {
	if (!(error instanceof ApiError)) return undefined;
	const code = (error.body as { error?: { code?: unknown } } | undefined)?.error
		?.code;
	return typeof code === 'number' ? code : undefined;
}

function isGraphAuthCode(code: number): boolean {
	return (
		code === 102 || code === 190 || code === 10 || (code >= 200 && code < 300)
	);
}

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => {
			const graph = graphCode(error);
			if (graph !== undefined && GRAPH_RATE_LIMIT_CODES.has(graph)) return true;
			const code = status(error);
			if (code !== undefined) return code === 429;
			const msg = text(error);
			return msg.includes('too many requests') || msg.includes('rate limit');
		},
		// Threads' limits are rolling 24-hour windows (Meta's Threads API
		// overview: calls = 4800 x impressions, 250 posts, 1,000 replies, 100
		// deletes a day) and the error names no reset, so a retry minutes later
		// fails the same way: neither core nor this handler retries.
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		match: (error: Error) => {
			const graph = graphCode(error);
			if (graph !== undefined && isGraphAuthCode(graph)) return true;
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
		// Threads documents no idempotency keys.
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
