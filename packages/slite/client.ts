import type { OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const SLITE_API_BASE = 'https://api.slite.com/v1';

/**
 * Ask can take about 50 seconds before it answers or hands back a thread to
 * poll, and longer with wait=true, so it gets 5 minutes; everything else
 * keeps core's 20 seconds.
 */
const ASK_TIMEOUT_MS = 300_000;

function config(apiKey: string | undefined, timeout?: number): OpenAPIConfig {
	return {
		BASE: SLITE_API_BASE,
		...(timeout ? { TIMEOUT: timeout } : {}),
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			'x-slite-api-key': apiKey ?? '',
		},
	};
}

/** One path value: an id, email or phone, never a path of its own. */
export function segment(value: string | number): string {
	const text = String(value);
	if (!text || text.includes('/') || text === '.' || text === '..') {
		throw new Error('Invalid Slite id');
	}
	return encodeURIComponent(text);
}

export type SliteRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query?: Record<string, unknown>;
	body?: Record<string, unknown>;
};

/**
 * One call to Slite through core's transport, which retries a 429 three
 * times (honouring Retry-After) and throws `ApiError` with the status.
 */
export async function sliteRequest(
	apiKey: string | undefined,
	call: SliteRequest,
): Promise<unknown> {
	try {
		return await request<unknown>(
			config(apiKey, call.path === '/ask' ? ASK_TIMEOUT_MS : undefined),
			{
				method: call.method,
				url: call.path,
				query: call.query,
				...(call.body === undefined
					? {}
					: { body: call.body, mediaType: 'application/json' }),
			},
		);
	} catch (error) {
		throw error instanceof ApiError ? withReason(error) : error;
	}
}

/**
 * Slite's error body says why (`{ "message": "...", "id": "not-found" }`, or
 * `{ "message": "Validation Failed", "details": { "<field>": {...} } }`). The
 * error is rebuilt with that message, the error id and the names of the
 * invalid fields, without the field values or the request body (note
 * content, emails). Status and rate-limit fields are kept.
 */
export function withReason(error: ApiError): ApiError {
	const body: unknown = error.body;
	const fields =
		body && typeof body === 'object' && !Array.isArray(body)
			? (body as Record<string, unknown>)
			: {};
	let reason =
		typeof fields.message === 'string' && fields.message
			? redact(fields.message)
			: error.statusText || 'error';
	if (typeof fields.id === 'string' && fields.id) reason += ` (${fields.id})`;
	if (fields.details && typeof fields.details === 'object') {
		const names = Object.keys(fields.details as Record<string, unknown>);
		if (names.length) reason += `; invalid: ${names.join(', ')}`;
	}
	reason = reason.slice(0, 300);
	return new ApiError(
		{ method: error.request.method, url: safeUrl(error.request.url) },
		{
			url: safeUrl(error.url),
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: undefined,
		},
		`Slite ${error.status}: ${reason}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

/**
 * A URL safe to keep on an error: no query string (search text, emails) and
 * no path segment that holds an email address or phone number (Sender and
 * SendFox address subscribers by email in the path).
 */
export function safeUrl(url: string): string {
	const [path = ''] = url.split(/[?#]/);
	return path
		.split('/')
		.map((part) => {
			const text = (() => {
				try {
					return decodeURIComponent(part);
				} catch {
					return part;
				}
			})();
			return text.includes('@') || /^\+?\d[\d\s-]{6,}$/.test(text)
				? '<redacted>'
				: part;
		})
		.join('/');
}

/** Masks email addresses and phone numbers a message may repeat. */
function redact(text: string): string {
	return text
		.replace(/[^\s@"']+@[^\s@"']+/g, '<email>')
		.replace(/\+?\d[\d\s-]{6,}\d/g, '<number>');
}

/**
 * Slite answers errors with HTTP status codes. The one acknowledgement it
 * has, `{ "ok": false }` from ask.deleteContent, means nothing was removed.
 */
export function checkResult(result: unknown): void {
	if (!result || typeof result !== 'object' || Array.isArray(result)) return;
	if ((result as Record<string, unknown>).ok === false) {
		throw new Error('Slite: the request was not carried out');
	}
}
