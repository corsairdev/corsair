import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { difyEndpointMeta } from './endpoints/catalog';
import { difyOperations } from './endpoints/manifest';

// Dify documents 429 `too_many_requests` (too many concurrent requests for one app) and `rate_limit_error` (the Dify Cloud workflow execution quota), which core retries. Dify Cloud's plans also cap knowledge base requests per minute and answer the cap with a 403 (seen live on Sandbox), read here as a rate limit.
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
	difyOperations
		.filter(
			(operation) =>
				difyEndpointMeta[operation.id as keyof typeof difyEndpointMeta]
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
			const msg = text(error);
			// Dify Cloud answers its per-plan knowledge base request limit with a
			// 403 ("...knowledge base request rate limit of your subscription").
			if (code === 403 && msg.includes('rate limit')) return true;
			if (code !== undefined) return code === 429;
			return msg.includes('too many requests') || msg.includes('rate limit');
		},
		// The client has already retried a 429 (three times, waiting out a
		// Retry-After of a minute or less) before it reaches a handler, and the 403 limit is per
		// minute, so a retry seconds later fails the same way.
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
		// Only reads are retried: a write may already have happened. The
		// knowledge-fs writes that take an idempotency key are left to the caller.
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
