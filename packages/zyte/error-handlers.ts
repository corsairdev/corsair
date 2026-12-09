import type { CorsairErrorHandler, ErrorContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { isZyteOverload } from './client';
import { zyteEndpointMeta } from './endpoints/catalog';

// Zyte answers a rate limit with 429, or with 503 when Zyte API or its
// automatic extraction is overloaded (`/limits/over-global-limit`,
// `/extractor/over-global-limit`): https://docs.zyte.com/zyte-api/usage/errors.html
// The status is the signal; the message text is a fallback for an error that
// lost it.
function text(error: Error): string {
	return error.message.toLowerCase();
}

function status(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

/**
 * Zyte API has one route, POST /extract, shared by the read presets and
 * extract.run, which can send writes to the target site: the operation
 * decides whether a failure may be retried, not the route.
 */
function isReadOperation(operation: string): boolean {
	return (
		zyteEndpointMeta[operation as keyof typeof zyteEndpointMeta]?.riskLevel ===
		'read'
	);
}

/**
 * Session actions run when Zyte creates a session, and a retried request can
 * create a new one from the same parameters: an action that submits a form
 * would run again, so such a request is not retried after a 5xx.
 */
// `unknown` because the input is the caller's validated request body.
function hasSessionActions(input: unknown): boolean {
	if (typeof input !== 'object' || input === null) return false;
	const parameters = (input as { sessionContextParameters?: unknown })
		.sessionContextParameters;
	if (typeof parameters !== 'object' || parameters === null) return false;
	const actions = (parameters as { actions?: unknown }).actions;
	return Array.isArray(actions) && actions.length > 0;
}

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			if (code !== undefined) {
				return (
					code === 429 ||
					(error instanceof ApiError && isZyteOverload(code, error.body))
				);
			}
			const msg = text(error);
			return msg.includes('too many requests') || msg.includes('rate limit');
		},
		// Core's request() has already retried this 429 or 503 (three times, honouring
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
		// Zyte documents no idempotency keys.
		handler: async (_error: Error, context: ErrorContext) =>
			isReadOperation(context.operation) && !hasSessionActions(context.input)
				? { maxRetries: 2, retryStrategy: 'exponential_backoff' as const }
				: { maxRetries: 0 },
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
