import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const SCHEDULEONCE_API_BASE = 'https://api.oncehub.com/v2';

// OnceHub allows 5 requests per second per account and answers a 429 with a
// `{type: 'rate_limit_error'}` body and no Retry-After header (live-checked
// 12-02: only RateLimit-Limit/-Remaining/-Reset, Reset in seconds from now).
// Core's request() retries the 429 itself with a 1s, 2s, 4s backoff; a
// dropped request was never run, so the retry is safe for every method.
const SCHEDULEONCE_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

/**
 * No response arrived (network reset, DNS failure, abort or timeout). Carries
 * the method so error-handlers.ts can replay reads only: a write may already
 * have landed. HTTP errors are never wrapped: core's ApiError (request already
 * redacted, so no API-Key header) reaches the caller unchanged.
 */
export class ScheduleonceTransportError extends Error {
	readonly method: string;

	constructor(method: string, cause: unknown) {
		const message =
			cause instanceof Error || cause instanceof DOMException
				? cause.message
				: 'ScheduleOnce request failed before a response arrived';
		super(message, { cause });
		this.name = 'ScheduleonceTransportError';
		this.method = method;
	}
}

/** OnceHub error bodies are `{ type, message, param? }`. */
export function oncehubErrorBody(error: Error): {
	type?: string;
	param?: string;
	message?: string;
} {
	if (!(error instanceof ApiError)) return {};
	const body: unknown = error.body; // unknown: provider error body
	if (body === null || typeof body !== 'object') return {};
	const record = body as Record<string, unknown>; // unknown: read field by field below
	const read = (key: string) =>
		typeof record[key] === 'string' ? (record[key] as string) : undefined;
	return { type: read('type'), param: read('param'), message: read('message') };
}

/**
 * Rebuilds core's ApiError where OnceHub's body needs it, keeping status,
 * redacted request and rate-limit fields:
 * - 401/403: core names these by status text only ("Unauthorized",
 *   "Forbidden"), hiding OnceHub's reason, such as "Your account plan does not
 *   support API access." The reason is added to the message.
 * - 409: the duplicate-name message repeats the webhook name the caller sent,
 *   which can be anything (an email address), so message and body keep only
 *   the error type and the field name.
 * Every other error passes through as core built it.
 */
function withOncehubMessage(error: ApiError): ApiError {
	const { type, param, message: reason } = oncehubErrorBody(error);
	let message: string;
	let body: unknown = error.body; // unknown: provider error body
	if (error.status === 401 || error.status === 403) {
		if (!reason || error.message.includes(reason)) return error;
		message = `${error.message}: ${reason}`;
	} else if (error.status === 409) {
		message = `Conflict: ${type ?? 'invalid_request_error'}${param ? ` on ${param}` : ''} (a webhook with this name already exists)`;
		body = { type, param };
	} else {
		return error;
	}
	return new ApiError(
		error.request,
		{
			url: error.url,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body,
		},
		message,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

/** Path segment for an ID the caller passed; keeps `/` or `?` inside it. */
export function seg(id: string): string {
	return encodeURIComponent(id);
}

export async function makeScheduleonceRequest<T>(
	endpoint: string,
	apiKey: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		body?: Record<string, unknown>; // unknown: zod input schema validated it
		query?: Record<string, string | number | boolean | undefined>;
	} = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;

	// The key travels raw in the API-Key header. TOKEN cannot carry it: core
	// renders TOKEN as `Authorization: Bearer`, which OnceHub rejects.
	const config: OpenAPIConfig = {
		BASE: SCHEDULEONCE_API_BASE,
		VERSION: '2.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: { Accept: 'application/json', 'API-Key': apiKey },
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		query,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: body === undefined ? undefined : 'application/json',
	};

	try {
		return await request<T>(config, requestOptions, {
			rateLimitConfig: SCHEDULEONCE_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) throw withOncehubMessage(error);
		throw new ScheduleonceTransportError(method, error);
	}
}
