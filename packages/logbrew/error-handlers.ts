import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { LogBrewAPIError } from './client';

function statusOf(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

/**
 * LogBrew answers every failure with a JSON body that carries `code`
 * (`unauthorized`, `forbidden`, `not_found`, `validation_failed`,
 * `rate_limited`, …) next to the HTTP status:
 *
 * - `401` is a missing, expired or revoked token.
 * - `403` is a valid token without the scope the route needs, such as
 *   `telemetry:read`, or a project outside the token's project list.
 * - `404` is an ID the token cannot read; LogBrew does not tell unknown and
 *   forbidden IDs apart.
 * - `422` is a rejected filter, cursor or time range.
 * - `429` is the request rate or the limit of 8 reads at once. Core has already
 *   retried it three times with `Retry-After` before a handler sees it.
 * - `5xx` and network errors are retried: every operation in this plugin is a
 *   read, so a retry cannot change data.
 */
export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => statusOf(error) === 429,
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		match: (error: Error) => {
			const status = statusOf(error);
			return status === 401 || status === 403;
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	VALIDATION_ERROR: {
		match: (error: Error) =>
			error.name === 'ZodError' ||
			statusOf(error) === 400 ||
			statusOf(error) === 422,
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => statusOf(error) === 404,
		handler: async () => ({ maxRetries: 0 }),
	},
	SERVER_ERROR: {
		match: (error: Error) =>
			(statusOf(error) ?? 0) >= 500 || error instanceof LogBrewAPIError,
		handler: async () => ({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff' as const,
		}),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;

/**
 * Handlers match in key order and `DEFAULT` matches everything, so it stays
 * last. A caller's handlers go first, so they win over the built-in ones.
 */
export function mergeErrorHandlers(
	user: CorsairErrorHandler | undefined,
): CorsairErrorHandler {
	if (!user) return errorHandlers;
	const { DEFAULT: userDefault, ...userRest } = user;
	const { DEFAULT: builtinDefault, ...builtinRest } = errorHandlers;
	const builtinOnly = Object.entries(builtinRest).filter(
		([name]) => !(name in userRest),
	);
	return {
		...userRest,
		...Object.fromEntries(builtinOnly),
		DEFAULT: userDefault ?? builtinDefault,
	};
}
