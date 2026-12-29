import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export class SentryAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
		public readonly status?: number,
		public readonly retryAfter?: number,
	) {
		super(message);
		this.name = 'SentryAPIError';
	}
}

const SENTRY_API_BASE = 'https://sentry.io/api/0';

const SENTRY_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'Retry-After',
	},
};

export async function makeSentryRequest<T>(
	endpoint: string,
	apiKey: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		// Body values vary by endpoint (strings, numbers, arrays, nested objects);
		// unknown keeps callers type-safe while avoiding a premature union.
		body?: Record<string, unknown>;
		query?: Record<
			string,
			string | number | boolean | Array<string | number> | undefined
		>;
	} = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;

	const config: OpenAPIConfig = {
		BASE: SENTRY_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${apiKey}`,
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: 'application/json; charset=utf-8',
		query: method === 'GET' ? query : undefined,
	};

	try {
		const response = await request<T>(config, requestOptions, {
			rateLimitConfig: SENTRY_RATE_LIMIT_CONFIG,
		});
		return response;
	} catch (error) {
		if (error instanceof ApiError) {
			throw new SentryAPIError(
				error.message,
				undefined,
				error.status,
				error.retryAfter,
			);
		}
		if (error instanceof Error) {
			throw new SentryAPIError(error.message);
		}
		throw new SentryAPIError('Unknown error');
	}
}

/** The cursor of the next page in Sentry's Link header, or null on the last page. */
export function nextCursorFrom(link: string | null): string | null {
	const next = link
		?.split(/,\s*(?=<)/)
		.find(
			(part) =>
				/;\s*rel="next"/i.test(part) && /;\s*results="true"/i.test(part),
		);
	return next?.match(/;\s*cursor="([^"]+)"/i)?.[1] ?? null;
}

// corsair/http returns either a header or the body. For these two lists we need
// both from the same response, because the cursor describes that exact page.
export async function getSentryPage(
	endpoint: string,
	apiKey: string,
	query: Record<string, string | number | Array<string | number> | undefined>,
) {
	const url = new URL(`${SENTRY_API_BASE}/${endpoint}`);
	for (const [name, value] of Object.entries(query)) {
		if (value === undefined) continue;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	for (let attempt = 0; ; attempt++) {
		const response = await fetch(url, {
			headers: { Authorization: `Bearer ${apiKey}` },
			signal: AbortSignal.timeout(20000),
		});
		if (!response.ok) {
			await response.body?.cancel();
			const header = response.headers.get('retry-after');
			const retryAfter =
				header && /^\d+$/.test(header) ? Number(header) * 1000 : undefined;
			if (
				response.status === 429 &&
				attempt < SENTRY_RATE_LIMIT_CONFIG.maxRetries
			) {
				const delay =
					retryAfter ??
					SENTRY_RATE_LIMIT_CONFIG.initialRetryDelay *
						SENTRY_RATE_LIMIT_CONFIG.backoffMultiplier ** attempt;
				await new Promise((resolve) => setTimeout(resolve, delay));
				continue;
			}
			throw new SentryAPIError(
				`Sentry request failed (HTTP ${response.status})`,
				undefined,
				response.status,
				retryAfter,
			);
		}
		const nextCursor = nextCursorFrom(response.headers.get('link'));
		// Deploys and workflows have different wire shapes. Their endpoint schemas validate this JSON.
		const items: unknown = await response.json();
		return { items, nextCursor, hasMore: nextCursor !== null };
	}
}

export type SentryApiRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	/** The route with its path values filled in and encoded, starting with `/`. */
	path: string;
	query?: Record<string, unknown>;
	/** A JSON body. */
	json?: unknown;
	/** A multipart body. */
	form?: FormData;
	/** Send the key. Off only for routes Sentry serves without one. */
	auth?: boolean;
	/** The caller asked for a download: any non-empty body is the file. */
	file?: boolean;
};

export type SentryApiResponse = {
	status: number;
	/** The parsed JSON, the text of a text body, or undefined for no body. */
	data: unknown;
	/** A body that is neither JSON nor text: a downloaded file. */
	file?: { bytes: Uint8Array; contentType: string | null; filename?: string };
	nextCursor: string | null;
};

const ERROR_REASON_LIMIT = 200;

function queryValue(value: unknown): string {
	return typeof value === 'object' && value !== null
		? JSON.stringify(value)
		: String(value);
}

// Email addresses and long key-like values, which a provider message can quote.
const EMAIL = /[^\s@"'<>]+@[^\s@"'<>]+\.[A-Za-z]{2,}/g;
const KEY_LIKE = /[A-Za-z0-9_\-]{32,}/g;

/**
 * Sentry answers errors as `{ detail }` (a string, or `{ message, code }`) or,
 * for a rejected body, as `{ field: [messages] }`. A field message can quote
 * the value that was sent, so only the field names go into the error. The
 * detail is Sentry's own sentence; emails, key-like values and the call's key
 * are cut from it.
 */
function errorReason(text: string, apiKey: string): string | undefined {
	let reason: string | undefined;
	try {
		const body: unknown = JSON.parse(text);
		if (body && typeof body === 'object' && !Array.isArray(body)) {
			const record = body as Record<string, unknown>;
			const detail = record.detail;
			if (typeof detail === 'string') reason = detail;
			else if (detail && typeof detail === 'object') {
				const message = (detail as Record<string, unknown>).message;
				if (typeof message === 'string') reason = message;
			}
			if (!reason) {
				const fields = Object.keys(record)
					.filter((field) => /^[A-Za-z_][A-Za-z0-9_.]{0,63}$/.test(field))
					.slice(0, 5);
				if (fields.length) reason = `rejected ${fields.join(', ')}`;
			}
		}
	} catch {
		// Not JSON: an HTML error page or plain text, which is not quoted.
	}
	if (!reason) return undefined;
	if (apiKey) reason = reason.split(apiKey).join('[redacted]');
	reason = reason
		.replace(EMAIL, '[redacted]')
		.replace(KEY_LIKE, '[redacted]')
		.replace(/\s+/g, ' ')
		.trim();
	return reason.length > ERROR_REASON_LIMIT
		? `${reason.slice(0, ERROR_REASON_LIMIT - 3)}...`
		: reason;
}

function errorCode(text: string): string | undefined {
	try {
		const body = JSON.parse(text) as { detail?: { code?: unknown } };
		const code = body?.detail?.code;
		return typeof code === 'string' ? code : undefined;
	} catch {
		return undefined;
	}
}

/**
 * One call to Sentry's REST API for the generated operations. Unlike
 * makeSentryRequest it keeps the Link header with the body (for the next
 * cursor) and returns a downloaded file as bytes.
 */
export async function sendSentryApiRequest(
	apiKey: string,
	call: SentryApiRequest,
): Promise<SentryApiResponse> {
	const url = new URL(`${SENTRY_API_BASE}${call.path}`);
	for (const [name, value] of Object.entries(call.query ?? {})) {
		if (value === undefined || value === null) continue;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, queryValue(item));
	}
	const headers: Record<string, string> = {};
	if (call.auth !== false) headers.Authorization = `Bearer ${apiKey}`;
	let body: string | FormData | undefined;
	if (call.form) body = call.form;
	else if (call.json !== undefined) {
		headers['Content-Type'] = 'application/json';
		body = JSON.stringify(call.json);
	}
	for (let attempt = 0; ; attempt++) {
		const response = await fetch(url, {
			method: call.method,
			headers,
			body,
			signal: AbortSignal.timeout(30000),
		});
		if (!response.ok) {
			const text = await response.text().catch(() => '');
			const header = response.headers.get('retry-after');
			const retryAfter =
				header && /^\d+$/.test(header) ? Number(header) * 1000 : undefined;
			if (
				response.status === 429 &&
				attempt < SENTRY_RATE_LIMIT_CONFIG.maxRetries
			) {
				const delay =
					retryAfter ??
					SENTRY_RATE_LIMIT_CONFIG.initialRetryDelay *
						SENTRY_RATE_LIMIT_CONFIG.backoffMultiplier ** attempt;
				await new Promise((resolve) => setTimeout(resolve, delay));
				continue;
			}
			const reason = errorReason(text, apiKey);
			throw new SentryAPIError(
				`Sentry request failed (HTTP ${response.status})${reason ? `: ${reason}` : ''}`,
				errorCode(text),
				response.status,
				retryAfter,
			);
		}
		const nextCursor = nextCursorFrom(response.headers.get('link'));
		const contentType = response.headers.get('content-type');
		const bytes = new Uint8Array(await response.arrayBuffer());
		if (response.status === 204 || bytes.byteLength === 0)
			return { status: response.status, data: undefined, nextCursor };
		const type = contentType?.toLowerCase() ?? '';
		const disposition = response.headers.get('content-disposition');
		const filename = disposition?.match(/filename="?([^";]+)"?/i)?.[1];
		// A download is the stored file whatever its type, a JSON or text
		// attachment included.
		if (call.file)
			return {
				status: response.status,
				data: undefined,
				file: { bytes, contentType, ...(filename ? { filename } : {}) },
				nextCursor,
			};
		if (type.includes('json'))
			return {
				status: response.status,
				data: JSON.parse(new TextDecoder().decode(bytes)),
				nextCursor,
			};
		if (type.startsWith('text/plain') || type.startsWith('text/html'))
			return {
				status: response.status,
				data: new TextDecoder().decode(bytes),
				nextCursor,
			};
		return {
			status: response.status,
			data: undefined,
			file: { bytes, contentType, ...(filename ? { filename } : {}) },
			nextCursor,
		};
	}
}
