import type {
	ApiRequestOptions,
	BinaryResponse,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { z } from 'zod';

export const API_BASE = 'https://api.shortpixel.com';
export const CDN_API_BASE = 'https://no-cdn.shortpixel.ai';
export const CDN_BASE = 'https://cdn.shortpixel.ai';

// ShortPixel's 429-like answers (-404 queue full, -403 quota exceeded) come
// back as HTTP 200 with a negative Status.Code and are turned into ApiErrors
// below. A real HTTP 429 from the CDN is retried by core as usual.
const QUOTA_NO_RETRY: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

/**
 * Account-level Status.Code values that mean the call as a whole failed, with
 * the HTTP status we report them as. Per-image codes (-102 invalid URL, -201
 * invalid format, ...) stay in the result.
 */
const ACCOUNT_ERRORS: Record<string, number> = {
	'-401': 401, // invalid API key
	'-402': 401, // wrong API key
	'-403': 402, // quota exceeded
	'-404': 429, // optimization queue full, try again in a minute
	'-500': 503, // maintenance mode
};

export function redact(text: string, key: string): string {
	return key ? text.split(key).join('[api key]') : text;
}

function statusCodeOf(item: unknown): string | undefined {
	if (!item || typeof item !== 'object') return undefined;
	const status = (item as { Status?: unknown }).Status;
	if (status && typeof status === 'object' && 'Code' in status) {
		return String((status as { Code: unknown }).Code);
	}
	return undefined;
}

function messageOf(item: unknown): string {
	// The message is under Message, or under "0" on some Post-Reducer answers.
	const status = (item as { Status?: Record<string, unknown> }).Status;
	const message = status?.Message ?? status?.['0'];
	return typeof message === 'string' ? message : '';
}

/** Throws when ShortPixel reports an account-level failure inside a 200. */
function throwOnAccountError(body: unknown, url: string, key: string) {
	const items = Array.isArray(body) ? body : [body];
	if (items.length === 0) return;
	const codes = items.map(statusCodeOf);
	const first = codes[0];
	if (!first || !(first in ACCOUNT_ERRORS)) return;
	if (!codes.every((code) => code === first)) return;
	const status = ACCOUNT_ERRORS[first] ?? 400;
	const message = redact(messageOf(items[0]), key).slice(0, 300);
	throw new ApiError(
		{ method: 'POST', url },
		{
			url,
			ok: false,
			status,
			statusText: `ShortPixel ${first}`,
			body: { Status: { Code: first, Message: message } },
		},
		`ShortPixel request failed (code ${first})${message ? `: ${message}` : ''}`,
	);
}

/**
 * Rebuilds core's ApiError without the request (the key travels in the URL
 * path, the query or the body) and with the key removed from any text.
 */
function sanitizeError(error: ApiError, url: string, key: string): ApiError {
	const detail =
		typeof error.body === 'string' && !error.body.trimStart().startsWith('<')
			? redact(error.body.trim(), key).slice(0, 300)
			: '';
	return new ApiError(
		{ method: 'GET', url },
		{
			url,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: detail || undefined,
		},
		`ShortPixel request failed (HTTP ${error.status})${detail ? `: ${detail}` : ''}`,
		{ retryAfter: error.retryAfter },
	);
}

/** The CDN API answers JSON with a text/html content type. */
function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return body;
	}
}

type Call = {
	base: string;
	method: 'GET' | 'POST';
	/** Path as sent. May contain the key (CDN routes). */
	path: string;
	query?: Record<string, string>;
	body?: Record<string, unknown>;
	formData?: Record<string, unknown>;
	timeout?: number;
};

async function send(
	key: string,
	call: Call,
	responseType?: 'binary',
): Promise<unknown> {
	const safeUrl = redact(call.path, key);
	const options: ApiRequestOptions = {
		method: call.method,
		url: call.path,
		...(call.query ? { query: call.query } : {}),
		...(call.body ? { body: call.body, mediaType: 'application/json' } : {}),
		...(call.formData ? { formData: call.formData } : {}),
		...(responseType ? { responseType } : {}),
	};
	try {
		return await request<unknown>(
			{
				BASE: call.base,
				VERSION: '2',
				WITH_CREDENTIALS: false,
				CREDENTIALS: 'omit',
				TIMEOUT: call.timeout ?? 60_000,
				HEADERS: { Accept: responseType ? '*/*' : 'application/json' },
			},
			options,
			{ rateLimitConfig: QUOTA_NO_RETRY },
		);
	} catch (error) {
		if (error instanceof ApiError) throw sanitizeError(error, safeUrl, key);
		throw error;
	}
}

export async function spRequest<Output>(
	key: string,
	call: Call,
	output: z.ZodType<Output>,
): Promise<Output> {
	const safeUrl = redact(call.path, key);
	const body = decode(await send(key, call));
	throwOnAccountError(body, safeUrl, key);
	const parsed = output.safeParse(body);
	if (!parsed.success) {
		const where = parsed.error.issues
			.slice(0, 3)
			.map((issue) => `${issue.path.join('.') || '(root)'}: ${issue.message}`)
			.join('; ');
		throw new Error(
			`ShortPixel returned an unexpected response for ${safeUrl} (${where})`,
		);
	}
	return parsed.data;
}

export type FileResult = {
	contentType: string | null;
	byteLength: number;
	contentBase64?: string;
};

/** Fetches a file (optimized image) and returns its bytes as base64. */
export async function spBinary(
	key: string,
	call: Call,
	includeData: boolean,
): Promise<FileResult> {
	const safeUrl = redact(call.path, key);
	const result = (await send(key, call, 'binary')) as BinaryResponse;
	const bytes = result?.bytes;
	if (!(bytes instanceof Uint8Array)) {
		throw new Error(`ShortPixel returned no file for ${safeUrl}`);
	}
	// A JSON body instead of an image is an error report (Status.Code).
	if (result.contentType?.includes('json')) {
		const body = decode(new TextDecoder().decode(bytes));
		throwOnAccountError(body, safeUrl, key);
		const code = statusCodeOf(Array.isArray(body) ? body[0] : body);
		throw new ApiError(
			{ method: call.method, url: safeUrl },
			{
				url: safeUrl,
				ok: false,
				status: 422,
				statusText: `ShortPixel ${code ?? ''}`.trim(),
				body,
			},
			`ShortPixel returned no image (code ${code ?? 'unknown'})`,
		);
	}
	return {
		contentType: result.contentType,
		byteLength: bytes.byteLength,
		...(includeData
			? { contentBase64: Buffer.from(bytes).toString('base64') }
			: {}),
	};
}

/** Path segment for a value the caller passes (domain names). */
export function segment(value: string): string {
	if (!value || value.includes('/') || value === '.' || value === '..') {
		throw new Error('Invalid path segment');
	}
	return encodeURIComponent(value);
}
