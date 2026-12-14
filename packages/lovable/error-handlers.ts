import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { LovableAPIError, LovableNetworkError } from './client';

function statusOf(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

function codeOf(error: Error): string | undefined {
	return error instanceof LovableAPIError ? error.code : undefined;
}

const PERMISSION_CODES = new Set([
	'forbidden',
	'insufficient_scope',
	'email_not_verified',
	'ip_restricted',
	'ip_allowlist_required',
	'unsupported_extension',
]);

const NOT_FOUND_CODES = new Set([
	'not_found',
	'project_not_found',
	'workspace_not_found',
]);

/**
 * Error vocabulary: https://docs.lovable.dev/api-reference/introduction
 * Match `type` before the HTTP status. A 402 is the plan, and a 403 is a
 * missing scope, an unverified email, or an IP rule, not a bad key.
 * POST is not idempotent, so only GET is replayed after a 5xx or a network
 * failure. A 429 is retried inside the HTTP client.
 */
export const errorHandlers: CorsairErrorHandler = {
	PLAN_ERROR: {
		match: (error: Error) =>
			error instanceof LovableAPIError && error.isPlanError,
		handler: async () => ({ maxRetries: 0 }),
	},
	RATE_LIMIT_ERROR: {
		match: (error: Error) =>
			codeOf(error) === 'rate_limited' || statusOf(error) === 429,
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		match: (error: Error) =>
			error instanceof LovableAPIError && error.isAuthError,
		handler: async () => ({ maxRetries: 0 }),
	},
	PERMISSION_ERROR: {
		match: (error: Error) => {
			const code = codeOf(error);
			return (
				statusOf(error) === 403 ||
				(code !== undefined && PERMISSION_CODES.has(code))
			);
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => {
			const code = codeOf(error);
			return (
				statusOf(error) === 404 ||
				(code !== undefined && NOT_FOUND_CODES.has(code))
			);
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	// 409 publish_visibility_requires_publish means the audience change has to
	// go through a publish. 410 is a retired version. Neither succeeds on retry.
	VALIDATION_ERROR: {
		match: (error: Error) => {
			const status = statusOf(error);
			return (
				error.name === 'ZodError' ||
				status === 400 ||
				status === 406 ||
				status === 409 ||
				status === 410
			);
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	SERVER_ERROR: {
		match: (error: Error) => {
			if (error instanceof LovableNetworkError) return error.method === 'GET';
			return (
				error instanceof LovableAPIError &&
				error.method === 'GET' &&
				error.status >= 500
			);
		},
		handler: async () => ({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff' as const,
		}),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
};

/**
 * Caller handlers run first and replace a builtin of the same name. DEFAULT
 * stays last because it matches every error.
 */
export function mergeErrorHandlers(
	builtin: CorsairErrorHandler,
	user: CorsairErrorHandler | undefined,
): CorsairErrorHandler {
	if (!user) return builtin;
	const { DEFAULT: builtinDefault, ...builtinRest } = builtin;
	const { DEFAULT: userDefault, ...userRest } = user;
	const rest = {
		...userRest,
		...Object.fromEntries(
			Object.entries(builtinRest).filter(
				([name]) => !Object.hasOwn(userRest, name),
			),
		),
	};
	const fallback = userDefault ?? builtinDefault;
	return fallback ? { ...rest, DEFAULT: fallback } : rest;
}
