import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { linearOperation, linearOperationIds } from './endpoints/manifest';

// The hand-written operations that only read.
const HAND_WRITTEN_READS = new Set([
	'cycles.list',
	'workflowStates.list',
	'issueLabels.list',
	'issueRelations.list',
	'issues.list',
	'issues.get',
	'comments.list',
	'projects.list',
	'projects.get',
	'teams.list',
	'teams.get',
	'users.list',
	'users.get',
]);
const GENERATED = new Set(linearOperationIds);

/**
 * Every Linear call is a POST. After a network failure a query is safe to
 * send again; a mutation may already have run (a second `issues.batchCreate`
 * would create the issues twice), so it is not retried.
 */
export function isLinearReadOperation(operation: string): boolean {
	if (HAND_WRITTEN_READS.has(operation)) return true;
	return (
		GENERATED.has(operation) && linearOperation(operation).kind === 'query'
	);
}

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error, context) => {
			if (error instanceof ApiError && error.status === 429) {
				return true;
			}
			const errorMessage = error.message.toLowerCase();
			return (
				errorMessage.includes('rate_limited') ||
				errorMessage.includes('ratelimited') ||
				errorMessage.includes('rate limit') ||
				errorMessage.includes('too many requests') ||
				error.message.includes('429')
			);
		},
		handler: async (error, context) => {
			console.log(`[LINEAR:${context.operation}] Rate limit exceeded`);

			let retryAfterMs: number | undefined;
			if (error instanceof ApiError && error.retryAfter) {
				retryAfterMs = error.retryAfter;
			}

			return {
				maxRetries: 5,
				headersRetryAfterMs: retryAfterMs,
			};
		},
	},
	AUTH_ERROR: {
		match: (error, context) => {
			if (error instanceof ApiError && error.status === 401) {
				return true;
			}
			const errorMessage = error.message.toLowerCase();
			return (
				errorMessage.includes('unauthorized') ||
				errorMessage.includes('authentication') ||
				errorMessage.includes('invalid token') ||
				errorMessage.includes('token expired') ||
				errorMessage.includes('token revoked') ||
				errorMessage.includes('invalid api key') ||
				errorMessage.includes('forbidden') ||
				errorMessage.includes('access denied')
			);
		},
		handler: async (error, context) => {
			console.log(
				`[LINEAR:${context.operation}] Authentication failed - check your API key`,
			);

			return {
				maxRetries: 0,
			};
		},
	},
	NOT_FOUND_ERROR: {
		match: (error, context) => {
			if (error instanceof ApiError && error.status === 404) {
				return true;
			}
			const errorMessage = error.message.toLowerCase();
			return (
				errorMessage.includes('not found') ||
				errorMessage.includes('does not exist') ||
				errorMessage.includes('could not find') ||
				errorMessage.includes('issue not found') ||
				errorMessage.includes('team not found') ||
				errorMessage.includes('project not found') ||
				errorMessage.includes('comment not found') ||
				errorMessage.includes('user not found')
			);
		},
		handler: async (error, context) => {
			console.warn(
				`[LINEAR:${context.operation}] Resource not found: ${error.message}`,
			);

			return {
				maxRetries: 0,
			};
		},
	},
	PERMISSION_ERROR: {
		match: (error, context) => {
			if (error instanceof ApiError && error.status === 403) {
				return true;
			}
			const errorMessage = error.message.toLowerCase();
			return (
				errorMessage.includes('permission denied') ||
				errorMessage.includes('forbidden') ||
				errorMessage.includes('access denied') ||
				errorMessage.includes('insufficient permissions') ||
				errorMessage.includes('unauthorized access') ||
				errorMessage.includes('not authorized')
			);
		},
		handler: async (error, context) => {
			console.warn(
				`[LINEAR:${context.operation}] Permission denied: ${error.message}`,
			);

			return {
				maxRetries: 0,
			};
		},
	},
	NETWORK_ERROR: {
		match: (error, context) => {
			const errorMessage = error.message.toLowerCase();
			return (
				errorMessage.includes('network') ||
				errorMessage.includes('connection') ||
				errorMessage.includes('econnrefused') ||
				errorMessage.includes('enotfound') ||
				errorMessage.includes('etimedout') ||
				errorMessage.includes('fetch failed') ||
				errorMessage.includes('network error')
			);
		},
		handler: async (error, context) => {
			console.warn(
				`[LINEAR:${context.operation}] Network error: ${error.message}`,
			);

			return {
				maxRetries: isLinearReadOperation(context.operation) ? 3 : 0,
			};
		},
	},
	VALIDATION_ERROR: {
		match: (error, context) => {
			if (error instanceof ApiError && error.status === 400) {
				return true;
			}
			const errorMessage = error.message.toLowerCase();
			return (
				errorMessage.includes('validation') ||
				errorMessage.includes('invalid input') ||
				errorMessage.includes('bad request') ||
				errorMessage.includes('malformed') ||
				errorMessage.includes('required field') ||
				errorMessage.includes('graphql validation')
			);
		},
		handler: async (error, context) => {
			console.warn(
				`[LINEAR:${context.operation}] Validation error: ${error.message}`,
			);

			return {
				maxRetries: 0,
			};
		},
	},
	DEFAULT: {
		match: (error, context) => {
			return true;
		},
		handler: async (error, context) => {
			console.error(
				`[LINEAR:${context.operation}] Unhandled error: ${error.message}`,
			);

			return {
				maxRetries: 0,
			};
		},
	},
} satisfies CorsairErrorHandler;
