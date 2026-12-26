import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, RateLimitConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { ZernioOperationId } from './endpoints/operation-types';
import type { ZernioContext } from './index';
import { isSignedIn, withRenewal } from './signin';

export const ZERNIO_API_BASE = 'https://zernio.com/api';

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
) {
	try {
		return (await getter()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

/** A path parameter is one segment, including when a provider ID contains a slash. */
function encodeSegment(value: string): string {
	if (!value || value === '.' || value === '..')
		throw new Error('Invalid Zernio path parameter');
	return encodeURIComponent(value);
}

// YouTube counts each thumbnail upload against the channel's daily allowance.
const thumbnailQuota: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: {
		retryAfter: 'retry-after',
		resetTime: 'x-ratelimit-reset',
		remaining: 'x-ratelimit-remaining',
		limit: 'x-ratelimit-limit',
	},
};

/** The area on Zernio's consent screen that holds an operation's access. */
function consentArea(id: ZernioOperationId): string {
	if (id.startsWith('webhookEndpoints.')) return 'Contacts and webhooks';
	if (id.startsWith('profiles.')) return 'Accounts and profiles';
	return id.startsWith('accounts.') && id !== 'accounts.listPosts'
		? 'Accounts and profiles'
		: 'Posts';
}

/** Sends one request, renewing an expired sign-in token once. */
// Response data stays unknown until the operation validates its provider schema.
export async function sendRequest(
	ctx: ZernioContext,
	id: ZernioOperationId,
	options: ApiRequestOptions,
): Promise<unknown> {
	try {
		return await withRenewal(ctx, (key) => send(key, id, options));
	} catch (error) {
		// The person can lower or switch off each area when they sign in.
		if (isSignedIn(ctx) && error instanceof ApiError && error.status === 403) {
			error.message += `. This sign-in may not include the access this needs. Sign in to Zernio again and allow "Read and write" for "${consentArea(id)}", or connect with a Zernio API key.`;
		}
		throw error;
	}
}

// Response data stays unknown until the operation validates its provider schema.
async function send(
	key: string,
	id: ZernioOperationId,
	options: ApiRequestOptions,
): Promise<unknown> {
	if (!key) throw new AuthMissingError('zernio', 'api_key');
	try {
		return await request(
			{
				BASE: ZERNIO_API_BASE,
				VERSION: '1',
				CREDENTIALS: 'omit',
				WITH_CREDENTIALS: false,
				ENCODE_PATH: encodeSegment,
				// Drive copies during post creation can take four minutes.
				TIMEOUT: id === 'posts.create' ? 5 * 60_000 : 60_000,
				HEADERS: {
					Accept: 'application/json',
					Authorization: `Bearer ${key}`,
				},
			},
			options,
			id === 'posts.updateMetadata' &&
				options.body?.platform === 'youtube' &&
				options.body.thumbnailUrl
				? { rateLimitConfig: thumbnailQuota }
				: undefined,
		);
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;
		// The provider can echo query terms, post content or credentials in errors.
		throw new ApiError(
			{ method: options.method, url: options.url },
			{
				url: options.url,
				ok: false,
				status: error.status,
				statusText: error.statusText,
				body:
					id === 'posts.create' &&
					error.status === 409 &&
					error.body?.code === 'idempotency_conflict'
						? { code: 'idempotency_conflict' }
						: undefined,
			},
			`Zernio ${error.status} on ${options.method} ${options.url}`,
			{
				retryAfter: error.retryAfter,
				rateLimitReset: error.rateLimitReset,
				rateLimitRemaining: error.rateLimitRemaining,
				rateLimitLimit: error.rateLimitLimit,
			},
		);
	}
}
