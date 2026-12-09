import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

function statusOf(error: Error): number | undefined {
	if (error instanceof ApiError) return error.status;
	return undefined;
}

/** The `error.error_code` of the documented `{ error: { error_code, error_message } }` body. */
function errorCodeOf(error: Error): number | undefined {
	if (!(error instanceof ApiError)) return undefined;
	const body: unknown = error.body;
	if (!body || typeof body !== 'object' || !('error' in body)) return undefined;
	const inner = (body as { error?: unknown }).error;
	if (!inner || typeof inner !== 'object' || !('error_code' in inner)) {
		return undefined;
	}
	const code = (inner as { error_code?: unknown }).error_code;
	return typeof code === 'number' ? code : undefined;
}

/**
 * Error codes from the docs: 10000 invalid API key (401), 10001 invalid IP
 * (400), 10003 invalid language (400), 10004 translation not on the plan
 * (400), 10005 blocked IP (403), 10006 insufficient credits (402), 10007
 * keyless daily quota used up (429). The docs page says an exhausted free
 * monthly quota is also a 429; the OpenAPI file says 401 with code 10000.
 * Both are handled here, and none of them is retried.
 */
export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) =>
			statusOf(error) === 429 || errorCodeOf(error) === 10007,
		handler: async (_error: Error) => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		match: (error: Error) =>
			statusOf(error) === 401 || errorCodeOf(error) === 10000,
		handler: async (_error: Error) => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: (_error: Error) => true,
		handler: async (_error: Error) => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
