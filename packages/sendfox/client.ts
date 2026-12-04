import type { OpenAPIConfig, RateLimitConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const SENDFOX_API_BASE = 'https://api.sendfox.com';

function config(apiKey: string | undefined): OpenAPIConfig {
	return {
		BASE: SENDFOX_API_BASE,
		VERSION: '1',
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
		throw new Error('Invalid SendFox id');
	}
	return encodeURIComponent(text);
}

export type SendfoxRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query?: Record<string, unknown>;
	body?: Record<string, unknown>;
	/** Extra request headers, such as Idempotency-Key on transactional sends. */
	headers?: Record<string, string>;
};

/**
 * A 429 from a test send can mean the account's 30-a-day test limit is
 * used up, with a Retry-After of hours, so core does not wait and retry it.
 */
const NO_RETRY: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};
const TEST_SEND = /^\/campaigns\/[^/]+\/send-test$/;

/**
 * One call to SendFox through core's transport, which retries a 429 three
 * times (honouring Retry-After) and throws `ApiError` with the status.
 */
export async function sendfoxRequest(
	apiKey: string | undefined,
	call: SendfoxRequest,
): Promise<unknown> {
	try {
		return await request<unknown>(
			config(apiKey),
			{
				method: call.method,
				url: call.path,
				query: call.query,
				...(call.headers ? { headers: call.headers } : {}),
				...(call.body === undefined
					? {}
					: { body: call.body, mediaType: 'application/json' }),
			},
			TEST_SEND.test(call.path) ? { rateLimitConfig: NO_RETRY } : undefined,
		);
	} catch (error) {
		throw error instanceof ApiError ? withReason(error, apiKey) : error;
	}
}

/**
 * SendFox's error body says why: `{ "message": "...", "errors": { "email":
 * [...] } }` on validation errors, `{ "error": "...", "code":
 * "account_restricted" }` on a restricted account, and the 402 a Free plan
 * gets outside its endpoints. The error is rebuilt with that message, the
 * code and the names of the invalid fields, without their values or the
 * request body (both can hold a contact's email). Status and rate-limit
 * fields are kept.
 */
export function withReason(error: ApiError, apiKey?: string): ApiError {
	const body: unknown = error.body;
	const fields =
		body && typeof body === 'object' && !Array.isArray(body)
			? (body as Record<string, unknown>)
			: {};
	const said =
		typeof fields.message === 'string' && fields.message
			? fields.message
			: typeof fields.error === 'string' && fields.error
				? fields.error
				: '';
	const clean = (text: string) =>
		redact(apiKey ? text.split(apiKey).join('<redacted>') : text);
	let reason = said ? clean(said) : error.statusText || 'error';
	if (typeof fields.code === 'string' && fields.code)
		reason += ` (${clean(fields.code)})`;
	if (fields.errors && typeof fields.errors === 'object') {
		const names = Object.keys(fields.errors as Record<string, unknown>);
		if (names.length) reason += `; invalid: ${clean(names.join(', '))}`;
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
		`SendFox ${error.status}: ${reason}`,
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
 * SendFox reports failures with HTTP status codes. A test send answers 200
 * with `{ "sent": false, "notice" }` when nothing went out; that is an error.
 */
export function checkResult(result: unknown): void {
	if (!result || typeof result !== 'object' || Array.isArray(result)) return;
	const body = result as Record<string, unknown>;
	if (body.sent !== false) return;
	const notice =
		typeof body.notice === 'string' && body.notice
			? redact(body.notice).slice(0, 300)
			: 'nothing was sent';
	throw new Error(`SendFox: ${notice}`);
}
