import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { slackGeneratedEndpointMeta } from './endpoints/generated/catalog';

/**
 * Operations safe to send again after a dropped connection. A write may have
 * reached Slack before the connection dropped, and core reruns the whole call,
 * so a write (a scheduled message, a post) would happen twice. Reads are the
 * hand-written ones below plus every generated `read`.
 */
const READS = new Set<string>([
	'channels.get',
	'channels.list',
	'channels.listMine',
	'channels.getHistory',
	'channels.getMembers',
	'channels.getReplies',
	'users.get',
	'users.list',
	'users.getProfile',
	'users.getPresence',
	'userGroups.list',
	'files.download',
	'files.get',
	'files.list',
	'messages.getPermalink',
	'messages.search',
	'reactions.get',
	'stars.list',
	'admin.listTeams',
	'admin.conversationsSearch',
	'admin.conversationsGetTeams',
	...Object.entries(slackGeneratedEndpointMeta)
		.filter(([, meta]) => meta.riskLevel === 'read')
		.map(([id]) => id),
]);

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
				error.message.includes('429')
			);
		},
		handler: async (error, context) => {
			let retryAfterMs: number | undefined;
			if (error instanceof ApiError && error.retryAfter !== undefined) {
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
			const errorMessage = error.message.toLowerCase();
			return (
				errorMessage.includes('invalid_auth') ||
				errorMessage.includes('token_revoked') ||
				errorMessage.includes('token_expired') ||
				errorMessage.includes('not_authed')
			);
		},
		handler: async (error, context) => {
			console.warn(
				`[SLACK:${context.operation}] Authentication failed - check your bot token`,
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
				errorMessage.includes('missing_scope') ||
				errorMessage.includes('account_inactive') ||
				errorMessage.includes('token_required') ||
				errorMessage.includes('permission_denied') ||
				errorMessage.includes('insufficient_permissions') ||
				errorMessage.includes('access_denied')
			);
		},
		handler: async (error, context) => {
			console.warn(
				`[SLACK:${context.operation}] Permission denied: ${error.message}`,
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
			const read = READS.has(context.operation);
			console.warn(
				`[SLACK:${context.operation}] Network error${read ? '' : ' on a write, not retried'}: ${error.message}`,
			);

			return {
				maxRetries: read ? 3 : 0,
			};
		},
	},
	NOT_FOUND_ERROR: {
		match: (error, context) => {
			const errorMessage = error.message.toLowerCase();
			return (
				errorMessage.includes('channel_not_found') ||
				errorMessage.includes('user_not_found') ||
				errorMessage.includes('file_not_found') ||
				errorMessage.includes('message_not_found')
			);
		},
		handler: async (error, context) => {
			console.warn(
				`[SLACK:${context.operation}] Resource not found: ${error.message}`,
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
				`[SLACK:${context.operation}] Unhandled error: ${error.message}`,
			);

			return {
				maxRetries: 0,
			};
		},
	},
} satisfies CorsairErrorHandler;
