import type { OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const RAWG_API_BASE = 'https://api.rawg.io/api';

const CONFIG: OpenAPIConfig = {
	BASE: RAWG_API_BASE,
	VERSION: '1',
	WITH_CREDENTIALS: false,
	CREDENTIALS: 'omit',
	HEADERS: { Accept: 'application/json' },
};

/** One path value: an id or slug, never a path of its own. */
export function segment(value: string | number): string {
	const text = String(value);
	if (!text || text.includes('/') || text === '.' || text === '..') {
		throw new Error('Invalid RAWG id or slug');
	}
	return encodeURIComponent(text);
}

/**
 * One GET to RAWG through core's transport, which retries a 429 three times
 * (honouring Retry-After) and throws `ApiError` with the status. The key is
 * RAWG's `key` query value; core redacts `key` from the URL and query it
 * keeps on `ApiError`.
 */
export async function rawgRequest(
	apiKey: string | undefined,
	path: string,
	query: Record<string, string | number | boolean> = {},
): Promise<unknown> {
	try {
		return await request<unknown>(CONFIG, {
			method: 'GET',
			url: path,
			query: { ...query, key: apiKey ?? '' },
		});
	} catch (error) {
		throw error instanceof ApiError ? withReason(error) : error;
	}
}

/**
 * Core's message is the bare status text ("Not Found"). RAWG's body says
 * why (`{ "error": "The key parameter is not provided" }`,
 * `{ "detail": "Not found." }`), so the error is rebuilt with that reason.
 * Status, rate-limit fields, the (already redacted) request and the body
 * are kept as they were.
 */
export function withReason(error: ApiError): ApiError {
	const body: unknown = error.body;
	const fields =
		body && typeof body === 'object' && !Array.isArray(body)
			? (body as Record<string, unknown>)
			: {};
	const reason = [fields.error, fields.detail]
		.filter((part): part is string => typeof part === 'string' && !!part)
		.join(' ');
	if (!reason) return error;
	return new ApiError(
		error.request,
		{
			url: error.url,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: error.body,
		},
		`RAWG ${error.status}: ${reason.slice(0, 300)}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

/**
 * RAWG's `next` and `previous` links repeat the caller's key
 * (`...?key=<key>&page=2`). Removes it and returns the page number the
 * link points at.
 */
export function withoutKey(link: unknown): {
	link: string | null;
	page: number | null;
} {
	if (typeof link !== 'string' || link.length === 0) {
		return { link: null, page: null };
	}
	try {
		const url = new URL(link);
		url.searchParams.delete('key');
		const raw = url.searchParams.get('page');
		const page = raw ? Number.parseInt(raw, 10) : 1;
		return {
			link: url.toString(),
			page: Number.isFinite(page) ? page : null,
		};
	} catch {
		return { link: null, page: null };
	}
}

/** Adds `next_page` and strips the key from a page envelope's links. */
export function cleanPage(body: unknown): unknown {
	if (!body || typeof body !== 'object' || Array.isArray(body)) return body;
	// `unknown` values: the envelope is validated by the output schema next.
	const page = { ...(body as Record<string, unknown>) };
	if (!Array.isArray(page.results)) return body;
	const next = withoutKey(page.next);
	const previous = withoutKey(page.previous);
	page.next = next.link;
	page.previous = previous.link;
	page.next_page = next.page;
	return page;
}
