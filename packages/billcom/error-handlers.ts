import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { billcomErrorCode } from './client';
import { billcomEndpointMeta } from './endpoints/catalog';
import { billcomOperations } from './endpoints/manifest';

// BILL errors keep their code (BDC_xxxx) and message and drop the request data.
// The status is the signal; the message text is a fallback for an error that
// lost it.
function text(error: Error): string {
	return error.message.toLowerCase();
}

function status(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

/** BILL's error code (BDC_xxxx), which names the reason whatever the status. */
function bdc(error: Error): string | undefined {
	return error instanceof ApiError ? billcomErrorCode(error.body) : undefined;
}

/** BDC_1144: the hourly call or sign-in limit. BDC_1322: a fourth concurrent call. */
const RATE_LIMIT_CODES = new Set(['BDC_1144', 'BDC_1322']);
/** BDC_1109: the session ended. BDC_1101/BDC_1102: wrong sign-in or developer key. */
const AUTH_CODES = new Set(['BDC_1109', 'BDC_1101', 'BDC_1102']);

/** Routes that only read, whatever their method (a search sent as POST). */
const READ_ROUTES = new Set(
	billcomOperations
		.filter(
			(operation) =>
				billcomEndpointMeta[operation.id as keyof typeof billcomEndpointMeta]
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
			if (RATE_LIMIT_CODES.has(bdc(error) ?? '')) return true;
			const code = status(error);
			if (code !== undefined) return code === 429;
			const msg = text(error);
			return msg.includes('too many requests') || msg.includes('rate limit');
		},
		// The client has already retried a 429 or a BDC_1322 (up to three times,
		// when the wait is a minute or less); BDC_1144, the hourly limit, is never
		// retried. Retrying the endpoint again would multiply the attempts.
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		match: (error: Error) => {
			if (AUTH_CODES.has(bdc(error) ?? '')) return true;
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
		// BILL takes idempotency keys on two webhook routes only.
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
