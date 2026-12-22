import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/** https://www.socialfetch.dev/docs/authentication: the key goes in `x-api-key`. */
export const SOCIALFETCH_API_BASE = 'https://api.socialfetch.dev';

/** Social Fetch asks for at least two minutes on its slowest lookups. */
export const SOCIALFETCH_TIMEOUT_MS = 180_000;

/**
 * An account that ran out of credits is answered 429 with a one hour
 * Retry-After. Core would sleep through it, so error-handlers.ts decides which
 * refusals are worth waiting for.
 */
const NO_CLIENT_RETRIES: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

// `unknown`: each of the 1,203 routes answers in its own shape. The caller parses the
// answer with that operation's schema, so a type here would claim an unchecked one.
export async function makeSocialfetchRequest(
	key: string,
	options: Pick<
		ApiRequestOptions,
		'method' | 'url' | 'query' | 'body' | 'headers'
	> & {
		/** The path before its values were filled in, for errors. */
		route?: string;
	},
): Promise<unknown> {
	const { route = options.url, ...call } = options;
	// Without a key a paid route offers a crypto payment (402). A key with other
	// characters would be printed whole by the header error.
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('socialfetch', 'api_key');
	const config: OpenAPIConfig = {
		BASE: SOCIALFETCH_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: SOCIALFETCH_TIMEOUT_MS,
		HEADERS: { 'x-api-key': key, Accept: 'application/json' },
	};
	try {
		return await request<unknown>(
			config,
			{
				...call,
				...(call.body === undefined ? {} : { mediaType: 'application/json' }),
				includeServerRetryAfter: true,
			},
			{ rateLimitConfig: NO_CLIENT_RETRIES },
		);
	} catch (error) {
		if (error instanceof ApiError) throw withoutRequestData(error, route, key);
		if (options.method === 'GET') throw error;
		throw new Error(
			'The connection to Social Fetch failed. Check the outcome before retrying.',
			{ cause: error },
		);
	}
}

type ErrorDetails = {
	code?: string;
	message?: string;
	reason?: string;
	requestId?: string;
};

/** `{ "error": { "code", "message", "requestId", "reason"? } }` on every failed call. */
export function errorDetails(error: ApiError): ErrorDetails {
	// `unknown`: a proxy or an outage can answer with anything, so each field is checked.
	const body: unknown = error.body;
	if (typeof body !== 'object' || body === null || !('error' in body))
		return {};
	const details = body.error;
	if (typeof details !== 'object' || details === null) return {};
	const text = (name: string) => {
		const value = Object.entries(details).find(([key]) => key === name)?.[1];
		return typeof value === 'string' && value ? value : undefined;
	};
	return {
		code: text('code'),
		message: text('message'),
		reason: text('reason'),
		requestId: text('requestId'),
	};
}

/**
 * Handles, search terms and links people look up can be personal, so the error
 * names the route (`/v1/tiktok/profiles/{handle}`) without what was filled in.
 */
function withoutRequestData(
	error: ApiError,
	route: string,
	key: string,
): ApiError {
	// Core keeps the key out of its own message. This one is built from the API's
	// answer again, so it has to do the same.
	const hide = (text: string) => text.replaceAll(key, '[REDACTED]');
	const { requestId, ...details } = errorDetails(error);
	const [code, message, reason] = [
		details.code,
		details.message,
		details.reason,
	].map((text) => text && hide(text));
	const note = [code, reason].filter(Boolean).join(', ');
	const text = (message ?? error.statusText) || `HTTP ${error.status}`;
	return new ApiError(
		{ method: error.request.method, url: route },
		{
			url: route,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: { error: { code, message, reason, requestId } },
		},
		`Social Fetch: ${text.slice(0, 400)}${note ? ` (${note})` : ''}`,
		{ retryAfter: error.retryAfter },
	);
}
