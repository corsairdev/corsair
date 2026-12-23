import type { OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const GRANOLA_API_BASE = 'https://public-api.granola.ai';

function config(apiKey: string | undefined): OpenAPIConfig {
	return {
		BASE: GRANOLA_API_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${apiKey ?? ''}`,
		},
	};
}

/** One path value: a note, folder, hold or endpoint id, never a path of its own. */
export function segment(value: string | number): string {
	const text = String(value);
	if (!text || text.includes('/') || text === '.' || text === '..') {
		throw new Error('Invalid Granola id');
	}
	return encodeURIComponent(text);
}

export type GranolaRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	// `unknown` values: one shared transport for 23 operations whose query and
	// body fields differ; each operation validates its own with zod first.
	query?: Record<string, unknown>;
	body?: Record<string, unknown>;
	headers?: Record<string, string>;
};

/**
 * One call to Granola through core's transport, which retries a 429 three
 * times (honouring Retry-After) and throws `ApiError` with the status.
 */
export async function granolaRequest(
	apiKey: string | undefined,
	call: GranolaRequest,
	// `unknown`: the raw response; the calling operation parses it with its
	// output schema before anything reads it.
): Promise<unknown> {
	try {
		return await request<unknown>(config(apiKey), {
			method: call.method,
			url: call.path,
			query: call.query,
			...(call.headers ? { headers: call.headers } : {}),
			...(call.body === undefined
				? {}
				: { body: call.body, mediaType: 'application/json' }),
		});
	} catch (error) {
		throw error instanceof ApiError ? withReason(error) : error;
	}
}

/**
 * Granola's error body says why: `{ "code": "VALIDATION_ERROR", "message":
 * "...", "details": [{ "field": "page_size", "issue": "..." }], "requestId":
 * "..." }`. The error is rebuilt with the code, the message, the names of
 * the invalid fields and the request id (Granola support asks for it),
 * without the issue texts or the request body (search keywords, emails).
 * Status and rate-limit fields are kept.
 */
export function withReason(error: ApiError): ApiError {
	// `unknown`: an error body is whatever the server sent; narrowed below.
	const body: unknown = error.body;
	const fields =
		body && typeof body === 'object' && !Array.isArray(body)
			? // Narrowed to a plain object just above; its fields are checked one by one.
				(body as Record<string, unknown>)
			: {};
	let reason =
		typeof fields.message === 'string' && fields.message
			? redact(fields.message)
			: error.statusText || 'error';
	if (typeof fields.code === 'string' && fields.code) {
		reason = `${fields.code}: ${reason}`;
	}
	if (Array.isArray(fields.details)) {
		const names = fields.details
			.map((detail) =>
				detail && typeof detail === 'object'
					? // An object, per the check above; only its `field` string is read.
						(detail as Record<string, unknown>).field
					: undefined,
			)
			.filter((name): name is string => typeof name === 'string' && !!name);
		if (names.length) reason += `; invalid: ${names.join(', ')}`;
	}
	if (typeof fields.requestId === 'string' && fields.requestId) {
		reason += ` (request ${fields.requestId})`;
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
		`Granola ${error.status}: ${reason}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

/** A URL safe to keep on an error: no query string (dates, cursors, filters). */
export function safeUrl(url: string): string {
	const [path = ''] = url.split(/[?#]/);
	return path;
}

/** Masks email addresses a message may repeat (custodians are named by email). */
function redact(text: string): string {
	return text.replace(/[^\s@"']+@[^\s@"']+/g, '<email>');
}
