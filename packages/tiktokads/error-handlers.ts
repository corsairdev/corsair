import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { tiktokadsEndpointMeta } from './endpoints/catalog';
import { tiktokadsOperations } from './endpoints/manifest';

// TikTok Ads answers HTTP 200 with a return code for API errors
// (business-api.tiktok.com/portal/docs?id=1737172488964097); the client raises
// those with the code in the body. The code is the signal, then the HTTP
// status (a wrong path is a real 404), then the message text.
function text(error: Error): string {
	return error.message.toLowerCase();
}

function status(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

/** TikTok's return code on a failed call (`code` in the body), when there is one. */
function returnCode(error: Error): number | undefined {
	if (!(error instanceof ApiError)) return undefined;
	const body = error.body;
	if (typeof body !== 'object' || body === null) return undefined;
	// `unknown` because the body is TikTok's JSON.
	const code = (body as Record<string, unknown>).code;
	return typeof code === 'number' && code !== 0 && code !== 20001
		? code
		: undefined;
}

/** "Requests made too frequently": per app (40100, 40016), per ad account (40133), per pixel (40132). */
const RATE_LIMIT_CODES = new Set([40100, 40133, 40016, 40132]);
/** Access token expired, empty, invalid, or not the token of that account's user; 40001 is no permission. */
const AUTH_CODES = new Set([40001, 40102, 40104, 40105, 40106]);

/** Routes that only read, whatever their method (a search sent as POST). */
const READ_ROUTES = new Set(
	tiktokadsOperations
		.filter(
			(operation) =>
				tiktokadsEndpointMeta[
					operation.id as keyof typeof tiktokadsEndpointMeta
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
			const rc = returnCode(error);
			if (rc !== undefined) return RATE_LIMIT_CODES.has(rc);
			const code = status(error);
			if (code !== undefined) return code === 429;
			const msg = text(error);
			return msg.includes('too many requests') || msg.includes('rate limit');
		},
		// TikTok asks for a 5-minute pause after a per-minute limit and the next
		// UTC day after a daily one (see TIKTOKADS_RATE_LIMIT_CONFIG).
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		match: (error: Error) => {
			const rc = returnCode(error);
			if (rc !== undefined) return AUTH_CODES.has(rc);
			const code = status(error);
			if (code !== undefined) return code === 401 || code === 403;
			const msg = text(error);
			return msg.includes('unauthorized') || msg.includes('forbidden');
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => {
			const rc = returnCode(error);
			if (rc !== undefined) return rc === 40007;
			const code = status(error);
			if (code !== undefined) return code === 404;
			return text(error).includes('not found');
		},
		// A record that was deleted: retrying won't bring it back.
		handler: async () => ({ maxRetries: 0 }),
	},
	BAD_REQUEST_ERROR: {
		match: (error: Error) => {
			const rc = returnCode(error);
			if (rc !== undefined) return rc >= 40000 && rc < 50000;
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
			// "Return codes starting with 5 (for instance, 51003) indicate service errors."
			const rc = returnCode(error);
			if (rc !== undefined) return rc >= 50000;
			const code = status(error);
			return code !== undefined && code >= 500;
		},
		// Only reads are retried: a write may already have happened, and
		// TikTokAds documents no idempotency keys.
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
