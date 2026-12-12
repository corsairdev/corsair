import type { ApiRequestOptions, ApiResult } from 'corsair/http';
import { ApiError } from 'corsair/http';

/**
 * Importly returns HTTP 429 with a `Retry-After` header (and
 * `retryAfterSeconds` in the body) once the account's rate limit is exceeded.
 * https://www.importly.io/docs
 */
const MAX_RETRY_DELAY_MS = 60_000;

const IMPORTLY_API_BASE = 'https://api.importly.io';
const REQUEST_TIMEOUT_MS = 20_000;

/**
 * Reads `Retry-After`, which may be either a delay in seconds or an HTTP date.
 * The result is capped so a long server-supplied delay cannot stall a run.
 */
export function extractRetryAfterMs(res: Response): number | undefined {
	const retryAfter = res.headers.get('retry-after');
	if (!retryAfter) {
		return undefined;
	}

	let delayMs: number | undefined;

	const seconds = Number(retryAfter);
	if (Number.isInteger(seconds) && seconds >= 0) {
		delayMs = seconds * 1000;
	} else {
		const retryAt = Date.parse(retryAfter);
		if (!Number.isNaN(retryAt)) {
			delayMs = Math.max(0, retryAt - Date.now());
		}
	}

	return delayMs === undefined
		? undefined
		: Math.min(delayMs, MAX_RETRY_DELAY_MS);
}

function numericHeader(res: Response, name: string): number | undefined {
	const raw = res.headers.get(name);
	if (!raw) return undefined;
	const value = Number(raw);
	return Number.isFinite(value) ? value : undefined;
}

/**
 * Strips the API key out of a value before it is attached to an error.
 *
 * ApiError keeps the response body verbatim, so if an error body ever echoes
 * the supplied key it would travel into every log line, error report and retry
 * record produced from that failure. Redacting is cheap insurance.
 */
function redactKey<T>(value: T, apiKey: string): T {
	if (!apiKey) return value;
	if (typeof value === 'string') {
		return value.split(apiKey).join('[REDACTED]') as T;
	}
	if (Array.isArray(value)) {
		return value.map((item) => redactKey(item, apiKey)) as T;
	}
	if (value && typeof value === 'object') {
		return Object.fromEntries(
			Object.entries(value).map(([key, item]) => [
				key,
				redactKey(item, apiKey),
			]),
		) as T;
	}
	return value;
}

/**
 * Builds the message for a failed request from Importly's standard error
 * payload (`{ success: false, error, code, documentationUrl }`), falling back
 * to the status line when the body is empty or not JSON. `error` is already a
 * plain-English sentence.
 */
// unknown: provider error/response JSON has no single stable schema
function errorMessage(body: unknown, res: Response): string {
	if (body && typeof body === 'object') {
		// unknown: provider error JSON fields vary; narrowed after typeof object check
		const record = body as Record<string, unknown>;
		if (typeof record.error === 'string' && record.error.length > 0) {
			return record.error;
		}
		if (typeof record.message === 'string' && record.message.length > 0) {
			return record.message;
		}
	}
	if (typeof body === 'string' && body.length > 0) {
		return body;
	}
	return `Importly API error: ${res.status} ${res.statusText}`;
}

// unknown: response body is untyped JSON/text until the caller parses it
async function parseBody(res: Response): Promise<unknown> {
	if (res.status === 204) return undefined;
	const text = await res.text();
	if (!text) return undefined;
	const contentType = res.headers.get('content-type') ?? '';
	if (!contentType.includes('application/json')) return text;
	try {
		// unknown: JSON.parse returns any-shaped value; treat as unknown until validated
		return JSON.parse(text) as unknown;
	} catch {
		return text;
	}
}

export async function makeImportlyRequest(
	endpoint: string,
	apiKey: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		// unknown: request body keys differ per operation; Zod validates upstream
		body?: Record<string, unknown>;
		query?: Record<string, string | number | boolean | string[] | undefined>;
		/** Extra request headers, such as `Idempotency-Key`. */
		headers?: Record<string, string>;
		/** Overrides the default 20s deadline, e.g. for a `wait`ing transcript. */
		timeoutMs?: number;
	} = {},
	// unknown: response body is untyped JSON/text until the caller parses it
): Promise<unknown> {
	const {
		method = 'GET',
		body,
		query,
		headers: extraHeaders,
		timeoutMs = REQUEST_TIMEOUT_MS,
	} = options;

	const url = new URL(`${IMPORTLY_API_BASE}/${endpoint.replace(/^\//, '')}`);

	if (query) {
		for (const [key, value] of Object.entries(query)) {
			if (value === undefined) continue;
			if (Array.isArray(value)) {
				for (const item of value) url.searchParams.append(key, item);
			} else {
				url.searchParams.set(key, String(value));
			}
		}
	}

	const requestBody =
		method === 'POST' || method === 'PUT' || method === 'PATCH'
			? JSON.stringify(body ?? {})
			: undefined;

	const headers: Record<string, string> = {
		Accept: 'application/json',
		...extraHeaders,
		Authorization: `Bearer ${apiKey}`,
	};
	if (requestBody !== undefined) {
		headers['Content-Type'] = 'application/json';
	}

	// Headers and the request body are deliberately left off the ApiError
	// request record: ApiError redacts the URL and query string but stores
	// headers and body verbatim, which would put the API key, a media URL's
	// signed token or a storage path into every thrown error.
	const errorRequest: ApiRequestOptions = {
		method,
		url: url.toString(),
	};

	let res: Response;
	try {
		// redirect: 'error' keeps the Authorization header from being forwarded to
		// a redirect target. corsair/http's request() wrapper does not expose a
		// redirect option, so fetch() is used directly here — the same approach
		// taken by the vestaboard and castingwords plugins.
		res = await fetch(url, {
			method,
			redirect: 'error',
			headers,
			body: requestBody,
			signal: AbortSignal.timeout(timeoutMs),
		});
	} catch (error) {
		// Network failures, refused redirects and timeouts are not retryable.
		throw error instanceof Error ? error : new Error('Network error');
	}

	const parsed = await parseBody(res);

	if (!res.ok) {
		const safeBody = redactKey(parsed, apiKey);
		const result: ApiResult = {
			url: url.toString(),
			ok: res.ok,
			status: res.status,
			statusText: res.statusText,
			body: safeBody,
		};
		// 429s are thrown once so Corsair's RATE_LIMIT_ERROR handler owns retries.
		throw new ApiError(errorRequest, result, errorMessage(safeBody, res), {
			retryAfter: extractRetryAfterMs(res),
			rateLimitReset: numericHeader(res, 'x-ratelimit-reset'),
			rateLimitRemaining: numericHeader(res, 'x-ratelimit-remaining'),
			rateLimitLimit: numericHeader(res, 'x-ratelimit-limit'),
		});
	}

	return parsed;
}
