import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const SEARCHAPI_BASE = 'https://www.searchapi.io';

// SearchAPI gives up on a search after 90 seconds, and charges for one that finishes after we stop waiting. Most take
// 1 to 10; kayak_flights has taken 22 and gemini 46, past core's default of 20.
const TIMEOUT_MS = 95_000;

const NO_TRANSPORT_RETRIES: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

async function send<T>(
	apiKey: string | undefined,
	options: ApiRequestOptions,
	accept: string,
): Promise<T> {
	const key = apiKey?.trim() ?? '';
	// Headers refuses a line break or the like with an error that quotes the whole header, key included.
	if (/[^\x20-\x7e]/.test(key)) {
		throw new Error(
			'searchapi: the API key has a line break or another character a key never has. Copy it again from https://www.searchapi.io/api_tokens.',
		);
	}
	const config: OpenAPIConfig = {
		BASE: SEARCHAPI_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: TIMEOUT_MS,
		// In a header, not SearchAPI's api_key query parameter: URLs end up in logs and error messages.
		HEADERS: { Accept: accept, Authorization: `Bearer ${key}` },
	};
	try {
		return await request<T>(config, options, {
			rateLimitConfig: NO_TRANSPORT_RETRIES,
		});
	} catch (error) {
		if (error instanceof ApiError) throw withReason(error, key);
		throw error;
	}
}

export function searchApiGet<T>(
	apiKey: string | undefined,
	url: string,
	query?: Record<string, string | number | boolean | undefined>,
	accept = 'application/json',
): Promise<T> {
	return send<T>(apiKey, { method: 'GET', url, query }, accept);
}

export function searchApiPost<T>(
	apiKey: string | undefined,
	url: string,
	// unknown: each caller sends its own validated body.
	body: Record<string, unknown>,
): Promise<T> {
	return send<T>(
		apiKey,
		{ method: 'POST', url, body, mediaType: 'application/json' },
		'application/json',
	);
}

const EMAIL_PATTERN = /[^\s@'"<>()]+@[^\s@'"<>()]+\.[a-z]{2,}/gi;

/**
 * SearchAPI's error body is `{ error }`, and it says what to change ("Missing required parameter: q"), so it becomes the
 * message. The query string (the search) and any key or email address are left out: on Corsair's key the message also
 * goes to Hub.
 */
function withReason(error: ApiError, key: string): ApiError {
	const said = asRecord(error.body)?.error;
	let reason = typeof said === 'string' ? said : undefined;
	if (reason && key) reason = reason.split(key).join('[redacted]');
	// Cut once before the email scan, which is slow on a very long text, and again after it.
	reason = reason
		?.slice(0, 1000)
		.replace(EMAIL_PATTERN, '[email]')
		.slice(0, 300);
	const path = (url: string | undefined) => url?.split('?')[0] ?? '';
	return new ApiError(
		{ method: error.request.method, url: path(error.request.url) },
		{
			url: path(error.url),
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: reason ? { error: reason } : undefined,
		},
		`SearchAPI HTTP ${error.status}${reason ? `: ${reason}` : ''}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

// Responses arrive as untyped JSON; callers narrow each field before use.
export function asRecord(value: unknown): Record<string, unknown> | undefined {
	return value && typeof value === 'object'
		? (value as Record<string, unknown>)
		: undefined;
}
