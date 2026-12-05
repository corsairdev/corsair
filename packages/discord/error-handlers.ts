import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	DiscordAPIError,
	discordRetryAfterMs,
	isGlobalRateLimit,
} from './client';

const statusOf = (error: Error): number | undefined =>
	error instanceof ApiError || error instanceof DiscordAPIError
		? error.status
		: undefined;

/**
 * Errors from Discord arrive as core `ApiError`s in both modes (with your own
 * bot, and through Corsair Hub with the shared bot), so these match on status.
 * A refusal from Hub itself is a `DiscordAPIError` with code `hub_refused`.
 */
export const errorHandlers = {
	/**
	 * Discord 429. The client has already waited and retried (up to 3 times,
	 * when Discord asks for 30 seconds or less), so nothing retries here again.
	 * The wait Discord asked for is on `error.retryAfter` (ms).
	 */
	RATE_LIMIT_ERROR: {
		match: (error) => statusOf(error) === 429,
		handler: async (error, context) => {
			const retryAfterMs = discordRetryAfterMs(error);
			console.warn(
				`[DISCORD:${context.operation}] Rate limited${isGlobalRateLimit(error) ? ' (global limit)' : ''}${retryAfterMs !== undefined ? `; Discord asks to wait ${Math.ceil(retryAfterMs / 1000)}s` : ''}`,
			);
			return {
				maxRetries: 0,
				headersRetryAfterMs: retryAfterMs,
			};
		},
	},
	/**
	 * 401 from Discord: the bot token is wrong or was reset. 401 from Hub
	 * (managed mode): Hub did not accept the Corsair project key.
	 */
	AUTH_ERROR: {
		match: (error) => statusOf(error) === 401,
		handler: async (error, context) => {
			console.warn(
				error instanceof DiscordAPIError && error.code === 'hub_refused'
					? `[DISCORD:${context.operation}] Corsair Hub refused the project key: check hub.projectApiKey (and hub.apiUrl) in createCorsair()`
					: `[DISCORD:${context.operation}] Authentication failed: check the bot token, or reconnect Discord`,
			);
			return { maxRetries: 0 };
		},
	},
	/**
	 * 403: the bot lacks a permission in that server or channel (Discord), or
	 * the server is not one of this tenant's (Hub, managed mode).
	 */
	PERMISSION_ERROR: {
		match: (error) => statusOf(error) === 403,
		handler: async (error, context) => {
			console.warn(
				`[DISCORD:${context.operation}] Permission denied: ${error.message}`,
			);
			return { maxRetries: 0 };
		},
	},
	/** 404: unknown channel, message, member or server. */
	NOT_FOUND_ERROR: {
		match: (error) => statusOf(error) === 404,
		handler: async (_error, context) => {
			console.warn(
				`[DISCORD:${context.operation}] Not found: check the ids, and that the bot can see the channel`,
			);
			return { maxRetries: 0 };
		},
	},
	DEFAULT: {
		match: () => true,
		handler: async (error, context) => {
			console.error(
				`[DISCORD:${context.operation}] Unhandled error: ${error.message}`,
			);
			return { maxRetries: 0 };
		},
	},
} satisfies CorsairErrorHandler;
