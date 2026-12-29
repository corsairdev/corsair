import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { isCapacityCode } from './client';
import { convertapiEndpointMeta } from './endpoints/catalog';
import { convertapiOperations } from './endpoints/manifest';

// ConvertAPI limits concurrent conversions by plan (Developer 1, Startup 2, Growth 3, Business 4). Over the limit it answers 503 with Retry-After, and its docs ask for retries after 5, 10 and 15 seconds (https://www.convertapi.com/llms.txt, "Throttle and Fallback").
// The status is the signal; the message text is a fallback for an error that
// lost it.
function text(error: Error): string {
	return error.message.toLowerCase();
}

function status(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

/** ConvertAPI's own error code (`Code` in the body): 4030 is "no conversions left". */
function convertapiCode(error: Error): number | undefined {
	if (!(error instanceof ApiError)) return undefined;
	const body = error.body;
	if (typeof body !== 'object' || body === null) return undefined;
	// `unknown` because the error body is untrusted provider JSON.
	const code = (body as { Code?: unknown }).Code;
	return typeof code === 'number' ? code : undefined;
}

/** Routes that only read, whatever their method (a search sent as POST). */
const READ_ROUTES = new Set(
	convertapiOperations
		.filter(
			(operation) =>
				convertapiEndpointMeta[
					operation.id as keyof typeof convertapiEndpointMeta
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
			const code = status(error);
			if (code !== undefined) {
				return (
					code === 429 ||
					(code === 503 &&
						error instanceof ApiError &&
						isCapacityCode(error.body))
				);
			}
			const msg = text(error);
			return msg.includes('too many requests') || msg.includes('rate limit');
		},
		// The client has already retried this 429 or capacity 503 (three times,
		// waiting out a Retry-After of a minute or less) before it reaches a
		// handler. Retrying the
		// endpoint again would multiply the attempts.
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			// A 403 with code 4030 is an account out of conversions, not a bad key.
			if (code !== undefined)
				return code === 401 || (code === 403 && convertapiCode(error) !== 4030);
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
					(code === 403 && convertapiCode(error) === 4030) ||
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
		// ConvertAPI documents no idempotency keys.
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
