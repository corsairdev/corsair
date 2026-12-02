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
 * The 409 duplicate-name message repeats the webhook name the caller sent,
 * which can be anything (an email address), so core's ApiError is rebuilt
 * with a message and body that keep only the error type and the field name,
 * and the same status, redacted request and rate-limit fields. Every other
 * error passes through as core built it; OnceHub's reason for a 401 or 403
 * stays readable on `error.body.message`.
 */
function withoutEchoedName(error: ApiError): ApiError {
	if (error.status !== 409) return error;
	const { type, param } = oncehubErrorBody(error);
	return new ApiError(
		error.request,
		{
			url: error.url,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: { type, param },
		},
		`Conflict: ${type ?? 'invalid_request_error'}${param ? ` on ${param}` : ''} (a webhook with this name already exists)`,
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

	// A key with a line break or NUL inside it makes fetch's Headers throw a
	// TypeError that quotes the header value, so it is refused here with a
	// message that leaves the key out. Surrounding whitespace is trimmed, as
	// fetch would.
	const key = apiKey.trim();
	if (/[\r\n\0]/.test(key)) {
		throw new Error(
			'The ScheduleOnce API key contains a line break or NUL character; save it again as a single line.',
		);
	}

	// The key travels raw in the API-Key header. TOKEN cannot carry it: core
	// renders TOKEN as `Authorization: Bearer`, which OnceHub rejects.
	const config: OpenAPIConfig = {
		BASE: SCHEDULEONCE_API_BASE,
		VERSION: '2.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: { Accept: 'application/json', 'API-Key': key },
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
		if (error instanceof ApiError) throw withoutEchoedName(error);
		throw new ScheduleonceTransportError(method, error);
	}
}
