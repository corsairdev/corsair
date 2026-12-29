import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const GTMETRIX_API_BASE = 'https://gtmetrix.com/api/2.0';

/** GTmetrix's JSON:API media type, required on every request body. */
export const JSON_API = 'application/vnd.api+json';

function config(apiKey: string | undefined): OpenAPIConfig {
	// HTTP Basic: the API key is the username, the password is empty.
	const basic = Buffer.from(`${apiKey ?? ''}:`).toString('base64');
	return {
		BASE: GTMETRIX_API_BASE,
		VERSION: '2.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: { Accept: JSON_API, Authorization: `Basic ${basic}` },
	};
}

/** One path value: an id, never a path of its own. */
export function segment(value: string | number): string {
	const text = String(value);
	if (!text || text.includes('/') || text === '.' || text === '..') {
		throw new Error('Invalid GTmetrix id');
	}
	return encodeURIComponent(text);
}

/**
 * Core parses only `application/json` bodies; GTmetrix answers with
 * `application/vnd.api+json`, which core hands back as text.
 */
export function parseJson(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	const text = body.trim();
	if (!text) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return body;
	}
}

type Query = Record<string, unknown>;

/**
 * One call to GTmetrix through core's transport, which retries a 429 three
 * times (honouring Retry-After) and throws `ApiError` with the status. The
 * key travels only in the Authorization header.
 */
export async function gtRequest(
	apiKey: string | undefined,
	method: 'GET' | 'POST' | 'DELETE',
	path: string,
	options: { query?: Query; body?: unknown } = {},
): Promise<unknown> {
	const requestOptions: ApiRequestOptions = {
		method,
		url: path,
		...(options.query ? { query: options.query } : {}),
		...(options.body === undefined
			? {}
			: { body: options.body, mediaType: JSON_API }),
	};
	try {
		return parseJson(await request<unknown>(config(apiKey), requestOptions));
	} catch (error) {
		throw error instanceof ApiError ? withReason(error) : error;
	}
}

/** A report file as bytes (screenshot, HAR, PDF, video, Lighthouse JSON). */
export async function gtFile(
	apiKey: string | undefined,
	path: string,
	query?: Query,
): Promise<{ bytes: Uint8Array; contentType: string | null }> {
	try {
		const result = await request<{
			bytes?: Uint8Array;
			contentType?: string | null;
		}>(config(apiKey), {
			method: 'GET',
			url: path,
			responseType: 'binary',
			...(query ? { query } : {}),
		});
		if (!(result?.bytes instanceof Uint8Array)) {
			throw new Error('GTmetrix answered without a file');
		}
		return { bytes: result.bytes, contentType: result.contentType ?? null };
	} catch (error) {
		throw error instanceof ApiError ? withReason(error) : error;
	}
}

/**
 * Core's message is the bare status text. GTmetrix's JSON:API error body says
 * why (`{"errors":[{"status":"402","code":"E40201","title":"Insufficient API
 * credits for this request"}]}`), so the error is rebuilt with that reason.
 * Status, rate-limit fields, the request and the parsed body are kept.
 */
export function withReason(error: ApiError): ApiError {
	const body = parseJson(error.body);
	const first =
		body &&
		typeof body === 'object' &&
		Array.isArray((body as { errors?: unknown }).errors)
			? (body as { errors: unknown[] }).errors[0]
			: undefined;
	const fields =
		first && typeof first === 'object' && !Array.isArray(first)
			? (first as Record<string, unknown>)
			: {};
	const reason = [fields.title, fields.detail]
		.filter((part): part is string => typeof part === 'string' && !!part)
		.join(': ');
	const code = typeof fields.code === 'string' ? ` (${fields.code})` : '';
	if (!reason) return error;
	return new ApiError(
		error.request,
		{
			url: error.url,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body,
		},
		`GTmetrix ${error.status}: ${reason.slice(0, 300)}${code}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

/**
 * The page number a list's `links.next` points at
 * (`/api/2.0/pages?page[number]=4`), or null on the last page.
 */
export function nextPage(body: unknown): number | null {
	const links =
		body && typeof body === 'object'
			? (body as { links?: unknown }).links
			: undefined;
	const next =
		links && typeof links === 'object'
			? (links as { next?: unknown }).next
			: undefined;
	if (typeof next !== 'string' || !next) return null;
	try {
		const raw = new URL(next, 'https://gtmetrix.com').searchParams.get(
			'page[number]',
		);
		const page = raw ? Number.parseInt(raw, 10) : Number.NaN;
		return Number.isFinite(page) ? page : null;
	} catch {
		return null;
	}
}
