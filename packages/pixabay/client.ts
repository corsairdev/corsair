import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Pixabay allows 100 requests in 60 seconds per key. X-RateLimit-Reset is the
 * number of seconds left, not a time, so it is read the way Retry-After is.
 * A 429 is not retried here: the wait can be a full minute, longer than a
 * hosted call may run. The error says how long to wait instead.
 * https://pixabay.com/api/docs/#api_rate_limit
 */
const RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'x-ratelimit-reset' },
};

const MAX_DETAIL_LENGTH = 300;

/**
 * The readable part of a Pixabay error. Errors are plain text, such as
 * `[ERROR 400] Invalid API key. Note: This value is case-sensitive.`
 * A page of HTML comes from the CDN in front of the API and says nothing useful.
 */
export function describePixabayError(
	// unknown: the body is untyped until the string check narrows it.
	body: unknown,
	fallback: string,
): string {
	if (typeof body !== 'string') return fallback;
	const text = body.replace(/^\s*\[ERROR \d+\]\s*/, '').trim();
	if (!text || text.startsWith('<')) return fallback;
	return text.slice(0, MAX_DETAIL_LENGTH);
}

/** Both ways the key can be written in a request: as it is, and URL-encoded. */
const keyForms = (apiKey: string): string[] =>
	[...new Set([apiKey, encodeURIComponent(apiKey)])].filter(Boolean);

const withoutKey = (text: string, apiKey: string): string =>
	keyForms(apiKey).reduce(
		(clean, form) => clean.split(form).join('[redacted]'),
		text,
	);

// unknown: whatever fetch threw.
/** Whether an error, or anything it was caused by, quotes the key. */
function quotesKey(error: unknown, apiKey: string): boolean {
	const forms = keyForms(apiKey);
	let current = error;
	for (let depth = 0; depth < 5 && current instanceof Error; depth++) {
		const text = `${current.message}\n${current.stack ?? ''}`;
		if (forms.some((form) => text.includes(form))) return true;
		current = current.cause;
	}
	return false;
}

export type PixabayQuery = Record<
	string,
	string | number | boolean | undefined
>;

export type PixabayRequest = {
	/** The trailing slash is part of both routes. */
	path: '/api/' | '/api/videos/';
	query: PixabayQuery;
};

/**
 * One authenticated GET. Pixabay takes the key only as the `key` query
 * parameter, so it is part of the URL. No error leaves here with that URL, the
 * search or the key in it.
 * https://pixabay.com/api/docs/
 */
export async function makePixabayRequest(
	apiKey: string,
	{ path, query }: PixabayRequest,
	// unknown: callers parse the response with the endpoint's zod schema, so the
	// client cannot name a stricter return type.
): Promise<unknown> {
	const config: OpenAPIConfig = {
		BASE: 'https://pixabay.com',
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: { Accept: 'application/json' },
	};
	const requestOptions: ApiRequestOptions = {
		method: 'GET',
		url: path,
		query: { ...query, key: apiKey },
		requireJsonResponse: true,
	};

	try {
		// unknown: the endpoint's schema validates the body next.
		return await request<unknown>(config, requestOptions, {
			rateLimitConfig: RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) {
			// The key comes out before the text is cut to length. The other way
			// round, a key across the cut would leave its first part behind.
			const detail = describePixabayError(
				typeof error.body === 'string'
					? withoutKey(error.body, apiKey)
					: undefined,
				withoutKey(error.statusText || 'request failed', apiKey),
			);
			const wait =
				error.status === 429 && error.retryAfter !== undefined
					? ` Try again in ${Math.ceil(error.retryAfter / 1000)} seconds.`
					: '';
			// R8: core's own ApiError, rebuilt without the request, so its status
			// and retryAfter survive for the handlers.
			throw new ApiError(
				{ method: 'GET', url: path },
				{
					url: path,
					ok: false,
					status: error.status,
					statusText: withoutKey(error.statusText, apiKey),
					body: detail,
				},
				`Pixabay ${error.status}: ${detail}${wait && !/[.!?]$/.test(detail) ? '.' : ''}${wait}`,
				{ retryAfter: error.retryAfter },
			);
		}
		// Timeouts and network failures don't quote the URL today. One that did
		// would carry the key, so it is replaced and not passed on.
		if (quotesKey(error, apiKey)) {
			throw new Error('Pixabay: the request failed before an answer came back');
		}
		throw error;
	}
}
