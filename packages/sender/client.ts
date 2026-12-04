import type { OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const SENDER_API_BASE = 'https://api.sender.net';

function config(apiKey: string | undefined): OpenAPIConfig {
	return {
		BASE: SENDER_API_BASE,
		VERSION: '2',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${apiKey ?? ''}`,
		},
	};
}

/** One path value: an id, email or phone, never a path of its own. */
export function segment(value: string | number): string {
	const text = String(value);
	if (!text || text.includes('/') || text === '.' || text === '..') {
		throw new Error('Invalid Sender id');
	}
	return encodeURIComponent(text);
}

export type SenderRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query?: Record<string, unknown>;
	body?: Record<string, unknown>;
};

/**
 * One call to Sender through core's transport, which retries a 429 three
 * times (honouring Retry-After) and throws `ApiError` with the status.
 */
export async function senderRequest(
	apiKey: string | undefined,
	call: SenderRequest,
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
 * Sender's error body says why (`{ "message": "...", "errors": { "email":
 * [...] } }`). The error is rebuilt with that message and the names of the
 * invalid fields, without their values or the request body (both can hold
 * a subscriber's email or phone). Status and rate-limit fields are kept.
 */
export function withReason(error: ApiError): ApiError {
	const body: unknown = error.body;
	const fields =
		body && typeof body === 'object' && !Array.isArray(body)
			? (body as Record<string, unknown>)
			: {};
	const parts: string[] = [];
	if (typeof fields.message === 'string' && fields.message) {
		parts.push(redact(fields.message));
	}
	if (fields.errors && typeof fields.errors === 'object') {
		const names = Object.keys(fields.errors as Record<string, unknown>);
		if (names.length) parts.push(`invalid: ${names.join(', ')}`);
	}
	const reason = parts.join('; ').slice(0, 300) || error.statusText || 'error';
	return new ApiError(
		{ method: error.request.method, url: safeUrl(error.request.url) },
		{
			url: safeUrl(error.url),
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: undefined,
		},
		`Sender ${error.status}: ${reason}`,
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
 * A few Sender writes answer HTTP 200 with `{ "success": false, "message" }`
 * when nothing happened. That is an error, not a result.
 */
export function checkResult(result: unknown): void {
	if (!result || typeof result !== 'object' || Array.isArray(result)) return;
	const body = result as Record<string, unknown>;
	if (body.success !== false) return;
	const message =
		typeof body.message === 'string' && body.message
			? redact(body.message).slice(0, 300)
			: 'the request was not carried out';
	throw new Error(`Sender: ${message}`);
}
