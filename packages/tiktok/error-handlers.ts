import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { tiktokEndpointMeta } from './endpoints/catalog';
import { tiktokOperations } from './endpoints/manifest';

// TikTok returns an HTTP status for API errors.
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
	tiktokOperations
		.filter(
			(operation) =>
				tiktokEndpointMeta[operation.id as keyof typeof tiktokEndpointMeta]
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
 * 403 codes that refuse a post rather than the sign-in: a daily post or
 * draft cap, a banned creator, the app's daily cap of posting users, an
 * unaudited app posting publicly, an unverified URL prefix, or a privacy level
 * the creator can't use (developers.tiktok.com/doc/content-posting-api-reference-direct-post).
 */
const POST_REFUSALS = [
	'spam_risk',
	'reached_active_user_cap',
	'unaudited_client_can_only_post_to_private_accounts',
	'url_ownership_unverified',
	'privacy_level_option_mismatch',
];

function isPostRefusal(error: Error): boolean {
	const msg = text(error);
	return POST_REFUSALS.some((code) => msg.includes(code));
}

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			if (code !== undefined) return code === 429;
			const msg = text(error);
			return msg.includes('too many requests') || msg.includes('rate limit');
		},
		// TikTok's limits are one-minute sliding windows with no reset header
		// (see TIKTOK_RATE_LIMIT_CONFIG): a quick retry only spends another call.
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			if (code !== undefined)
				return code === 401 || (code === 403 && !isPostRefusal(error));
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
		// TikTok documents no idempotency keys.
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
