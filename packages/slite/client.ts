import type { OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const SLITE_API_BASE = 'https://api.slite.com/v1';

function config(apiKey: string | undefined): OpenAPIConfig {
	return {
		BASE: SLITE_API_BASE,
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
		return await request<unknown>(config(apiKey), {
			method: call.method,
			url: call.path,
			query: call.query,
			...(call.body === undefined
				? {}
				: { body: call.body, mediaType: 'application/json' }),
		});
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
		{ method: error.request.method, url: error.request.url },
		{
			url: error.url,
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
