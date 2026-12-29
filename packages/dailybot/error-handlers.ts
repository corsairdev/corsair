import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { dailybotEndpointMeta } from './endpoints/catalog';
import { dailybotOperations } from './endpoints/manifest';

// Dailybot errors keep its detail and code and drop the request data.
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
	dailybotOperations
		.filter(
			(operation) =>
				dailybotEndpointMeta[operation.id as keyof typeof dailybotEndpointMeta]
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
 * Plan refusals (developers/errors, machine codes): a 403 whose code says the
 * organization's plan lacks the route. A paid plan fixes it; signing in again
 * doesn't.
 */
const PLAN_CODES = new Set([
	'plan_upgrade_required',
	'plan_free_api_keys_forbidden',
	'plan_missing_core_api_integrations',
]);

function needsPlan(error: Error): boolean {
	if (!(error instanceof ApiError)) return false;
	// `unknown` because the error body is untrusted provider JSON.
	const body = error.body as { code?: unknown } | null | undefined;
	return typeof body?.code === 'string' && PLAN_CODES.has(body.code);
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
				return code === 401 || (code === 403 && !needsPlan(error));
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
					(code === 403 && needsPlan(error)) ||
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
		// Dailybot documents no idempotency keys.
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
