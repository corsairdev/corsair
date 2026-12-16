import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { TaskadeNetworkError } from './client';

/** Operations that only read. Taskade sends most reads as POST. */
const READ_ROUTES = new Set([
	'POST /listSpaces',
	'POST /listProjects',
	'POST /getProject',
	'POST /listTasks',
	'POST /listAgents',
	'GET /webhooks',
]);

function statusOf(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

function isRead(error: Error): boolean {
	if (!(error instanceof ApiError)) return false;
	return READ_ROUTES.has(`${error.request?.method} ${error.request?.url}`);
}

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => statusOf(error) === 429,
		// Core's request() has already retried this 429 three times and honored
		// Retry-After. Taskade allows 40 requests per 60 seconds for each IP.
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		match: (error: Error) => {
			const status = statusOf(error);
			return (
				status === 401 ||
				status === 403 ||
				error.name === 'TaskadeTokenFormatError'
			);
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	PLAN_ERROR: {
		// Webhook registration needs the Pro plan or higher.
		match: (error: Error) => statusOf(error) === 402,
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => statusOf(error) === 404,
		handler: async () => ({ maxRetries: 0 }),
	},
	VALIDATION_ERROR: {
		match: (error: Error) => {
			const status = statusOf(error);
			return error.name === 'ZodError' || status === 400 || status === 422;
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	SERVER_ERROR: {
		// A write can land before a 5xx, so only reads are retried.
		match: (error: Error) => {
			const status = statusOf(error);
			return status !== undefined && status >= 500 && isRead(error);
		},
		handler: async () => ({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff' as const,
		}),
	},
	NETWORK_ERROR: {
		match: (error: Error) =>
			error instanceof TaskadeNetworkError && error.readOnly,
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
 * Puts caller handlers ahead of the built-in ones and keeps DEFAULT last,
 * because DEFAULT matches every error. A caller handler with a built-in name
 * replaces that handler.
 */
export function mergeErrorHandlers(
	builtin: CorsairErrorHandler,
	user: CorsairErrorHandler | undefined,
): CorsairErrorHandler {
	if (!user) return builtin;
	const { DEFAULT: builtinDefault, ...builtinRest } = builtin;
	const { DEFAULT: userDefault, ...userRest } = user;
	const builtinOnly = Object.fromEntries(
		Object.entries(builtinRest).filter(([name]) => !(name in userRest)),
	);
	const fallback = userDefault ?? builtinDefault;
	return fallback
		? { ...userRest, ...builtinOnly, DEFAULT: fallback }
		: { ...userRest, ...builtinOnly };
}
