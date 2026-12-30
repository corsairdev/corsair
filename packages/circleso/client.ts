import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, RateLimitConfig } from 'corsair/http';
import { ApiError } from 'corsair/http';

/**
 * Circleso's HTTP API (https://api.circle.so/apis/admin-api). Every route takes the account's API key in
 * the `Authorization` header.
 */
export const CIRCLESO_API_BASE = 'https://app.circle.so';

export const CIRCLESO_DEFAULT_TIMEOUT_MS = 60_000;

const NO_DEK_ERROR_PATTERN = /no dek found/i;

/**
 * Reads a stored value. `ctx.keys.get_*()` throws, rather than returning
 * null, when the account has no DEK at all: a valid state for an account that
 * passes the key in plugin options. Anything else thrown is a real failure
 * and propagates.
 */
export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		const value = await getter();
		return value || undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

/** What a call needs from the endpoint context. */
export type CirclesoCallContext = {
	key: string;
	tenantId?: string;
	options: { baseUrl?: string; tokenScheme?: 'Bearer' | 'Token' };
	keys?: { get_token_scheme?: () => Promise<string | null | undefined> };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeCirclesoPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Circleso path value');
	}
	return encodeURIComponent(value);
}

export type CirclesoHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type CirclesoRequest = {
	method: CirclesoHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	timeoutMs?: number;
};

/** The API base: the plugin's `baseUrl` option (a proxy), else Circleso's own. */
export function baseUrlOf(ctx: CirclesoCallContext): string {
	const configured =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.baseUrl?.trim()
			: undefined;
	if (!configured) return CIRCLESO_API_BASE;
	const url = new URL(configured);
	if (
		url.username ||
		url.password ||
		url.href.includes('?') ||
		url.href.includes('#')
	) {
		throw new Error(
			'Circle baseUrl cannot include credentials, a query or a fragment',
		);
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'Circle baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	return configured.replace(/\/+$/, '');
}

/**
 * A 429 is retried three times by withCappedRateLimitWaits: after `Retry-After` in seconds when it is a minute or less, with a backoff of 1, 2 and 4 seconds when the header is missing; a longer `Retry-After` fails at once.
 */
export const CIRCLESO_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

function appendQuery(url: URL, name: string, value: unknown): void {
	if (value === undefined || value === null) return;
	if (Array.isArray(value)) {
		for (const entry of value) appendQuery(url, name, entry);
	} else if (typeof value === 'object') {
		for (const [field, entry] of Object.entries(value))
			appendQuery(url, `${name}[${field}]`, entry);
	} else {
		url.searchParams.append(name, String(value));
	}
}

async function readBody(response: Response): Promise<unknown> {
	if (!response.body) return undefined;
	const limit = 25 * 1024 * 1024;
	const reader = response.body.getReader();
	const chunks: Uint8Array[] = [];
	let total = 0;
	try {
		for (;;) {
			const { value, done } = await reader.read();
			if (done) break;
			total += value.byteLength;
			if (total > limit) {
				await reader.cancel().catch(() => undefined);
				throw new Error('Circle response exceeds the 25 MiB limit');
			}
			chunks.push(value);
		}
	} finally {
		reader.releaseLock();
	}
	const text = Buffer.concat(chunks, total).toString('utf8');
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
}

export async function makeCirclesoRequest(
	ctx: CirclesoCallContext,
	options: CirclesoRequest,
): Promise<{ data: unknown; status: number; bodyReadFailed: boolean }> {
	if (!ctx.key || /[^!-~]/.test(ctx.key))
		throw new AuthMissingError('circleso', 'api_key');
	const base = baseUrlOf(ctx);
	const path = options.path.replace(/\{(\w+)\}/g, (_, name: string) =>
		encodeCirclesoPathValue(options.pathParameters?.[name] ?? ''),
	);
	const url = new URL(base + path);
	for (const [name, value] of Object.entries(options.query ?? {}))
		appendQuery(url, name, value);
	const headers = new Headers(options.headers);
	headers.set('Accept', 'application/json');
	const saved = await tryGetStoredKey(async () =>
		ctx.keys?.get_token_scheme?.(),
	);
	const scheme =
		saved ||
		((ctx.tenantId ?? 'default') === 'default'
			? ctx.options.tokenScheme
			: undefined) ||
		'Bearer';
	if (scheme !== 'Bearer' && scheme !== 'Token')
		throw new Error('Circle token scheme must be Bearer or Token');
	headers.set('Authorization', `${scheme} ${ctx.key}`);
	const body =
		options.body === undefined ? undefined : JSON.stringify(options.body);
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	const sent: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
	};
	const send = async () => {
		let response: Response;
		try {
			response = await fetch(url.toString(), {
				method: options.method,
				headers,
				body,
				redirect: 'error',
				credentials: 'omit',
				signal: AbortSignal.timeout(
					options.timeoutMs ?? CIRCLESO_DEFAULT_TIMEOUT_MS,
				),
			});
		} catch {
			throw new Error('Could not reach Circle or the request timed out.');
		}
		let bodyReadFailed = false;
		const data = await readBody(response).catch(() => {
			bodyReadFailed = true;
			return undefined;
		});
		if (response.ok) return { data, status: response.status, bodyReadFailed };
		const retry = response.headers.get('Retry-After');
		const ms =
			retry === null
				? Number.NaN
				: /^\d+(?:\.\d+)?$/.test(retry)
					? Number(retry) * 1000
					: Date.parse(retry) - Date.now();
		throw withoutRequestData(
			new ApiError(
				sent,
				{
					url: url.toString(),
					status: response.status,
					statusText: response.statusText,
					body: data,
					ok: false,
				},
				'Circle request failed',
				{ retryAfter: Number.isFinite(ms) ? Math.max(0, ms) : undefined },
			),
			base,
		);
	};
	return options.method === 'GET'
		? withCappedRateLimitWaits(send, CIRCLESO_RATE_LIMIT_CONFIG)
		: send();
}

/** The longest Retry-After this client waits out; a longer one fails at once. */
export const MAX_RATE_LIMIT_WAIT_MS = 60_000;

/**
 * Runs `send` (one core request with core's own 429 retries off) and retries
 * a rate-limited answer up to `rateLimit.maxRetries` times: after
 * `Retry-After` when it is a minute or less, else with core's backoff when
 * there is none. A longer `Retry-After` (an hourly or daily window) fails at
 * once with `retryAfter` on the error, instead of holding the call that long.
 */
export async function withCappedRateLimitWaits<T>(
	send: () => Promise<T>,
	rateLimit: RateLimitConfig,
): Promise<T> {
	for (let attempt = 0; ; attempt++) {
		try {
			return await send();
		} catch (error) {
			if (
				!(error instanceof ApiError) ||
				!rateLimit.enabled ||
				!(
					error.status === 429 ||
					rateLimit.isRateLimitError?.(error.status, error.body) === true
				) ||
				attempt >= rateLimit.maxRetries
			) {
				throw error;
			}
			const wait =
				error.retryAfter ??
				rateLimit.initialRetryDelay * rateLimit.backoffMultiplier ** attempt;
			if (wait > MAX_RATE_LIMIT_WAIT_MS) throw error;
			await new Promise((resolve) => setTimeout(resolve, wait));
		}
	}
}

const REDACTED = '[REDACTED]';

/**
 * A name for a renamed error key that no kept key, and no name an earlier
 * scrub pass gave out, already uses (constant time per key).
 */
function replacementKey(
	taken: object,
	source: object,
	next: () => number,
): string {
	for (;;) {
		const candidate = `${REDACTED}#${next()}`;
		if (
			!Object.prototype.hasOwnProperty.call(taken, candidate) &&
			!Object.prototype.hasOwnProperty.call(source, candidate)
		) {
			return candidate;
		}
	}
}

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Email addresses, found as core's pattern (async-core/redact.ts) finds them
 * but in linear time: from each `@`, at most 64 local-part characters before
 * it (the RFC limit) and a domain of at most 255 after it, so a long error
 * body can't make a regex backtrack over every position.
 */
const CONTACT_EMAIL_LOCAL = /[A-Za-z0-9._%+-]/;
const CONTACT_EMAIL_DOMAIN = /^[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/;

function withoutEmailAddresses(text: string): string {
	let at = text.indexOf('@');
	if (at === -1) return text;
	let out = '';
	let done = 0;
	while (at !== -1) {
		let start = at;
		while (
			start > done &&
			at - start < 64 &&
			CONTACT_EMAIL_LOCAL.test(text.charAt(start - 1))
		) {
			start--;
		}
		const domain =
			start < at
				? CONTACT_EMAIL_DOMAIN.exec(text.slice(at + 1, at + 256))
				: null;
		if (domain) {
			out += `${text.slice(done, start)}${REDACTED}`;
			done = at + 1 + domain[0].length;
			at = text.indexOf('@', done);
		} else {
			at = text.indexOf('@', at + 1);
		}
	}
	return out + text.slice(done);
}

/** International (`+34 666 666 666`, `+14155550100`) and North American (`(415) 555-0100`) numbers. */
const PHONE =
	/\+\d[\d ().-]{5,18}\d|(?<![\w])\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}(?![\w])/g;

/**
 * Emails and phone numbers in an error body are people's data even when this
 * call did not send them, so they are cut from every rebuilt error.
 */
// `unknown` because the error body is untrusted provider JSON.
export function scrubContacts(value: unknown, depth = 0): unknown {
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (typeof value === 'string') {
		return withoutEmailAddresses(value).replace(PHONE, REDACTED);
	}
	if (Array.isArray(value)) {
		return value.map((item) => scrubContacts(item, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field is scrubbed by its own type.
		const result: Record<string, unknown> = {};
		let renamed = 0;
		for (const [key, inner] of Object.entries(value)) {
			const name = scrubContacts(key, depth + 1) as string;
			result[
				name === key ? key : replacementKey(result, value, () => renamed++)
			] = scrubContacts(inner, depth + 1);
		}
		return result;
	}
	return value;
}

/**
 * Core keeps the sent body on `ApiError.request`. Circle requests can include customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Circleso quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Circleso's reason. The message is rebuilt from the error body.
 */
const STATUS_REASONS: Record<number, string> = {
	400: 'Bad Request',
	401: 'Unauthorized',
	403: 'Forbidden',
	404: 'Not Found',
	409: 'Conflict',
	422: 'Validation failed',
	429: 'Rate limit exceeded',
	500: 'Internal Server Error',
	502: 'Bad Gateway',
	503: 'Service Unavailable',
};
const PUBLIC_ERROR_CODES = new Set([
	'invalid_request',
	'not_found',
	'unauthorized',
	'forbidden',
	'validation_error',
	'rate_limit_exceeded',
]);

export function withoutRequestData(
	error: ApiError,
	base: string = CIRCLESO_API_BASE,
): ApiError {
	const value = error.body;
	const code =
		value && typeof value === 'object' && !Array.isArray(value)
			? (value as Record<string, unknown>).code
			: undefined;
	const publicCode =
		typeof code === 'string' && PUBLIC_ERROR_CODES.has(code) ? code : undefined;
	const statusText = STATUS_REASONS[error.status] ?? 'Request failed';
	return new ApiError(
		{ method: error.request.method, url: error.request.url },
		{
			url: routeUrl(error.url, error.request.url, base),
			ok: false,
			status: error.status,
			statusText,
			body: publicCode ? { code: publicCode } : {},
		},
		`Circle ${error.status}: ${statusText}${publicCode ? ` (${publicCode})` : ''}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

const RESPONSE_SECRET =
	/^(?:authorization|password|secret|invit(?:e|ation)[-_]?token|api[-_]?key|client[-_]?secret|access[-_]?token|refresh[-_]?token|credentials?|private[-_]?key|signature)$/i;

const SECRET_QUERY_NAME =
	/^(?:access_token|invit(?:e|ation)[-_]?token|token|signature|sig|x-amz-[\w-]+)$/i;

function maskQuerySecrets(text: string): string {
	// URLs may be embedded in text. Decode only the ASCII parameter names
	// for comparison, preserving the original encoding and any fragments.
	let result = '';
	let cursor = 0;
	for (const match of text.matchAll(/[?&]([\w%-]+)=/g)) {
		if (match.index < cursor || !match[1]) continue;
		const name = match[1].replace(/%[0-9a-f]{2}/gi, (byte) =>
			String.fromCharCode(Number.parseInt(byte.slice(1), 16)),
		);
		if (!SECRET_QUERY_NAME.test(name)) continue;
		const start = match.index + match[0].length;
		let end = start;
		while (end < text.length && !/[&#\s]/.test(text.charAt(end))) end++;
		if (end === start) continue;
		result += text.slice(cursor, start) + REDACTED;
		cursor = end;
	}
	return result + text.slice(cursor);
}

export function sanitizeCirclesoResponse(
	value: unknown,
	key: string,
	depth = 0,
): unknown {
	if (depth > 48) return REDACTED;
	if (typeof value === 'string') {
		const safe =
			key && (value === key || key.length >= 6)
				? value.replaceAll(key, REDACTED)
				: value;
		return maskQuerySecrets(safe);
	}
	if (Array.isArray(value))
		return value.map((item) => sanitizeCirclesoResponse(item, key, depth + 1));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([field]) => !RESPONSE_SECRET.test(field) && field !== key)
			.map(([field, item]) => [
				field,
				sanitizeCirclesoResponse(item, key, depth + 1),
			]),
	);
}

export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = CIRCLESO_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/api/admin/v2/access_groups/abc/community_members?query=…` → `https://…/api/admin/v2/access_groups/abc/community_members?[REDACTED]`. */
export function withoutQuery(url: string): string {
	const mark = url.indexOf('?');
	return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
}
