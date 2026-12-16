import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, RateLimitConfig } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { checkrApiBase } from './auth';

/**
 * Checkr API v1 (https://docs.checkr.com/apis/reference). Every route takes a
 * secret API key as the HTTP Basic username, on the environment's host:
 * api.checkr.com (production) or api.checkr-staging.com (staging).
 */
export const CHECKR_API_BASE = 'https://api.checkr.com';

export const CHECKR_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const CHECKR_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
		return value ?? undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

/** What a call needs from the endpoint context. */
export type CheckrCallContext = {
	key: string;
	tenantId?: string;
	options: { environment?: string };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeCheckrPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Checkr path value');
	}
	return encodeURIComponent(value);
}

export type CheckrHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type CheckrRequest = {
	method: CheckrHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	/** A JSON value or a multipart form. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	/** Header parameters the route documents, and the plugin's Idempotency-Key. */
	headers?: Record<string, string>;
	/** The JSON media type the route documents (application/json when unset). */
	mediaType?: string;
	/** Enum values and field names the caller sent: left in error bodies, so the vendor's reason survives (Y49). */
	plain?: readonly string[];
};

/**
 * Checkr allows 1,200 requests a minute across all endpoints and answers 429
 * with X-Ratelimit-Limit, -Remaining and -Reset
 * (docs.checkr.com/apis/reference#rate-limiting).
 *
 * Core sleeps any `Retry-After` in full, however long (an hourly or daily
 * reset), so it sends each request once (`maxRetries: 0`) and
 * `makeCheckrRequest` retries a 429 itself: up to three times, after
 * `Retry-After` (seconds) or 1, 2 and 4 seconds, and never when the wait would
 * pass a minute. That 429 reaches the caller at once with its `retryAfter`.
 */
export const CHECKR_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
		remaining: 'x-ratelimit-remaining',
		limit: 'x-ratelimit-limit',
		resetTime: 'x-ratelimit-reset',
	},
};

/** How many times a 429 is retried. */
export const CHECKR_MAX_RETRIES = 3;

/** The longest wait before a retry; a longer `Retry-After` fails at once. */
export const CHECKR_MAX_RETRY_WAIT_MS = 60_000;

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: not a 429, out of retries, a wait past a minute.
 */
export function checkrRetryWaitMs(
	error: ApiError,
	attempt: number,
): number | undefined {
	if (error.status !== 429 || attempt > CHECKR_MAX_RETRIES) return undefined;
	const wait = error.retryAfter ?? 1000 * 2 ** (attempt - 1);
	return wait > CHECKR_MAX_RETRY_WAIT_MS ? undefined : wait;
}

/**
 * Checkr's `Retry-After` is whole seconds
 * (docs.developers.checkr.com/api-docs/checkr-manage/rate-limits); fractions and an
 * HTTP date are read too.
 */
export function checkrRetryAfterMs(value: string | null): number | undefined {
	const text = value?.trim();
	if (!text) return undefined;
	if (/^\d{1,6}(\.\d{1,9})?$/.test(text)) return Math.ceil(Number(text) * 1000);
	const date = Date.parse(text);
	return Number.isNaN(date) ? undefined : Math.max(0, date - Date.now());
}

/** The URL core's `request()` builds: the same path encoder, lists as repeated keys, maps as `name[key]`. */
/**
 * Checkr's `X-Ratelimit-Reset`: when the minute's count resets
 * (docs.checkr.com/apis/reference#rate-limiting), as a Unix time in seconds,
 * milliseconds or an HTTP date; the wait until then.
 */
export function checkrResetWaitMs(value: string | null): number | undefined {
	const text = value?.trim();
	if (!text) return undefined;
	if (/^\d{9,13}$/.test(text)) {
		const at = text.length > 10 ? Number(text) : Number(text) * 1000;
		return Math.max(0, at - Date.now());
	}
	if (/^\d{1,6}$/.test(text)) return Number(text) * 1000;
	const date = Date.parse(text);
	return Number.isNaN(date) ? undefined : Math.max(0, date - Date.now());
}

export function checkrRequestUrl(base: string, options: CheckrRequest): string {
	const path = options.path.replace(/\{([^}]+)\}/g, (match, name: string) => {
		const value = options.pathParameters?.[name];
		return value === undefined ? match : encodeCheckrPathValue(value);
	});
	const parts: string[] = [];
	// `unknown` because query values are validated scalars or lists.
	const add = (key: string, value: unknown) => {
		if (value === undefined || value === null) return;
		if (Array.isArray(value)) {
			for (const item of value) add(key, item);
		} else if (typeof value === 'object') {
			for (const [inner, innerValue] of Object.entries(value)) {
				add(`${key}[${inner}]`, innerValue);
			}
		} else {
			parts.push(
				`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`,
			);
		}
	};
	for (const [key, value] of Object.entries(options.query ?? {})) {
		add(key, value);
	}
	return `${base}/${path.replace(/^\/+/, '')}${parts.length > 0 ? `?${parts.join('&')}` : ''}`;
}

/** A 2xx whose body says JSON but doesn't parse; distinct from an empty answer. */
export const CHECKR_BAD_JSON: unique symbol = Symbol('checkr-bad-json');

/**
 * Sends one Checkr call with `fetch` on the environment's host. A 429 is retried
 * after its Retry-After (or 1, 2 and 4 seconds), up to three times, with all
 * waits of one call adding up to a minute at most (Y64); then it is raised.
 * A file download follows Checkr's 303 to the file; fetch drops the
 * Authorization header on the cross-origin hop, so the token never reaches
 * the storage host (Y58). Failures are raised as `ApiError` with the request
 * data scrubbed.
 */
export async function makeCheckrRequest(
	ctx: CheckrCallContext,
	options: CheckrRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('checkr', 'api_key');
	}
	const base = checkrApiBase(ctx.options?.environment);
	const url = checkrRequestUrl(base, options);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
	};
	const headers: Record<string, string> = {
		Accept: 'application/json',
		// Checkr: the API key is the HTTP Basic username, the password empty.
		Authorization: `Basic ${btoa(`${ctx.key}:`)}`,
		...(options.headers ?? {}),
	};
	let payload: string | FormData | undefined;
	if (typeof FormData !== 'undefined' && options.body instanceof FormData) {
		// A multipart upload goes as the form itself: fetch writes the
		// Content-Type with its boundary.
		payload = options.body;
	} else if (options.body !== undefined) {
		headers['Content-Type'] = options.mediaType ?? 'application/json';
		payload = JSON.stringify(options.body);
	}
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(url, {
			method: options.method,
			headers,
			body: payload,
			redirect: options.responseType === 'binary' ? 'follow' : 'error',
			signal: AbortSignal.timeout(CHECKR_DEFAULT_TIMEOUT_MS),
		});
		if (!response.ok) {
			const text = await response.text();
			// `unknown` because an error body is untrusted provider JSON or text.
			let errorBody: unknown = text.length === 0 ? undefined : text;
			try {
				errorBody = JSON.parse(text);
			} catch {
				// Not JSON: keep the text.
			}
			const retryAfter =
				checkrRetryAfterMs(response.headers.get('retry-after')) ??
				checkrResetWaitMs(response.headers.get('x-ratelimit-reset'));
			const error = new ApiError(
				requestOptions,
				{
					url,
					ok: false,
					status: response.status,
					statusText: response.statusText,
					body: errorBody,
				},
				response.statusText || `HTTP ${response.status}`,
				retryAfter === undefined ? undefined : { retryAfter },
			);
			const wait = checkrRetryWaitMs(error, attempt);
			if (wait !== undefined && waited + wait <= CHECKR_MAX_RETRY_WAIT_MS) {
				waited += wait;
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			throw withoutRequestData(error, ctx.key, base, options.plain);
		}
		if (options.responseType === 'binary') {
			return {
				bytes: new Uint8Array(await response.arrayBuffer()),
				contentType: response.headers.get('content-type'),
			};
		}
		const text = await response.text();
		if (text.trim().length === 0) return undefined;
		if ((response.headers.get('content-type') ?? '').includes('json')) {
			try {
				return JSON.parse(text);
			} catch {
				// Not an empty answer: the caller decides (a read fails, a write landed).
				return CHECKR_BAD_JSON;
			}
		}
		return text;
	}
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Checkr requests and responses carry background-check records (candidates, their identity details, reports and screenings) so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Checkr quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Checkr's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = CHECKR_API_BASE,
	plain: readonly string[] = [],
): ApiError {
	const plainValues = new Set(plain);
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sentStrings(error.request).filter((item) => !plainValues.has(item.text)),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(error.body), sent);
	const message = checkrErrorMessage(
		error.status,
		statusDescription(error.status),
		body,
	);
	return new ApiError(
		{
			...error.request,
			body: error.request.body === undefined ? undefined : REDACTED,
			formData: undefined,
			headers: undefined,
			path: redactedValues(error.request.path),
			query: redactedValues(error.request.query),
		},
		{
			url: routeUrl(error.url, error.request.url, base),
			ok: false,
			status: error.status,
			statusText: statusDescription(error.status),
			body,
		},
		message,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

const STATUS_TEXT: Record<number, string> = {
	400: 'Bad Request',
	401: 'Unauthorized',
	402: 'Payment Required',
	403: 'Forbidden',
	404: 'Not Found',
	405: 'Method Not Allowed',
	408: 'Request Timeout',
	409: 'Conflict',
	410: 'Gone',
	412: 'Precondition Failed',
	413: 'Payload Too Large',
	415: 'Unsupported Media Type',
	422: 'Unprocessable Entity',
	429: 'Too Many Requests',
	500: 'Internal Server Error',
	502: 'Bad Gateway',
	503: 'Service Unavailable',
	504: 'Gateway Timeout',
};

/** A fixed description of the status: the provider's status line can carry request data. */
export function statusDescription(status: number): string {
	return (
		STATUS_TEXT[status] ?? (status >= 500 ? 'Server Error' : 'Request Failed')
	);
}

/** A part of a validation entry's location: a field name or a list index. */
// `unknown` because the location list is untrusted provider JSON.
function isPathPart(part: unknown): part is string | number {
	return typeof part === 'string' || typeof part === 'number';
}

// `unknown` because error bodies are untrusted provider JSON, narrowed below.
function textOf(value: unknown): string | undefined {
	if (typeof value === 'string' && value.trim().length > 0) return value.trim();
	if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
		// `unknown` because the nested error object's fields are narrowed one by one.
		const inner = value as Record<string, unknown>;
		return textOf(inner.message) ?? textOf(inner.msg) ?? textOf(inner.detail);
	}
	if (Array.isArray(value)) {
		const parts = value
			.map((item) => {
				if (typeof item === 'string') return item;
				if (typeof item !== 'object' || item === null) return undefined;
				// `unknown` because a validation entry's fields are narrowed one by one.
				const entry = item as Record<string, unknown>;
				const text = textOf(entry.msg) ?? textOf(entry.message);
				const where = Array.isArray(entry.loc)
					? entry.loc
							.filter(isPathPart)
							.filter((part) => part !== 'body')
							.join('.')
					: typeof entry.path === 'string'
						? entry.path
						: Array.isArray(entry.path)
							? entry.path.filter(isPathPart).join('.')
							: undefined;
				return text && where ? `${where}: ${text}` : text;
			})
			.filter((part): part is string => typeof part === 'string')
			.slice(0, 5);
		return parts.length > 0 ? parts.join('; ') : undefined;
	}
	return undefined;
}

/**
 * An OAuth-style error body (`{ error, error_description }`, RFC 6749 5.2):
 * the description, with the code when it is one.
 */
// `unknown` because an error body's fields are narrowed one by one.
function oauthReason(fields: Record<string, unknown>): string | undefined {
	const description = textOf(fields.error_description);
	if (!description) return undefined;
	const code =
		typeof fields.error === 'string' && /^[a-z_]{1,64}$/.test(fields.error)
			? fields.error
			: undefined;
	return code ? `${description} (${code})` : description;
}

/**
 * The reason in a Checkr error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function checkrErrorMessage(
	status: number,
	statusText: string,
	body: unknown,
): string {
	const fields =
		typeof body === 'object' && body !== null && !Array.isArray(body)
			? // `unknown` because an error body's fields are narrowed one by one below.
				(body as Record<string, unknown>)
			: {};
	let reason =
		textOf(fields.message) ??
		oauthReason(fields) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `Checkr ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/**
 * Strings shorter than this are matched as whole words only, down to one
 * character (a last name `Q`), so they can't take out letters or digits
 * inside other words.
 */
const WHOLE_WORD_BELOW = 6;
/**
 * Key words whose values are secret or contact details: short values and
 * numbers under them are scrubbed too. Matched on whole words of the key
 * (`keyWords`), so `country_code`, `line_number` or `zipcode` stay plain (Y78).
 */
const SECRET_KEY =
	/(?:^|_)(?:pass|password|passcode|passphrase|secret|secrets|token|tokens|credential|credentials|otp|pin|phone|mobile|fax|email|emails|address|addresses|to|from|cc|bcc|signature)(?:_|$)|(?:^|_)(?:api|access|private|secret|signing|client|license|licence)_key(?:_|$)|^key$|(?:^|_)(?:verification|auth|security|otp|mfa|one_time)_code(?:_|$)/;

/** `taxIdNumber` or `filters[tax_id]` -> `tax_id_number` / `filters_tax_id`: one word per part. */
function keyWords(key: string): string {
	return key
		.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
		.replace(/[^A-Za-z0-9]+/g, '_')
		.replace(/^_+|_+$/g, '')
		.toLowerCase();
}
/** A number under a key like these is an identifier the caller chose (a record id), scrubbed when quoted back (Y98). */
const IDENTIFIER_KEY = /(?:^|_)(?:ids?|uuid|key)$/;
/**
 * Personal identifiers, found by what the reference says the field holds (tax
 * and business register ids, birth dates, passport, national id, licence, bank
 * and routing numbers): short values and numbers under them are scrubbed like
 * any secret (Y100).
 */
const PERSONAL_KEY =
	/(?:^|_)(?:ssn|tax|tin|ein|abn|vat|dob|birth|birthday|passport|national|license|licence|bank|routing|iban|swift|identifier|card|exempt\w*)(?:_|$)/;
/** Coordinates, amounts and readings are never scrubbed as numbers: "40,000" stays readable (Y98). */
const MEASURE_KEY =
	/(?:^|_)(?:lat|lng|lon|latitude|longitude|amount|price|cost|total|quantity|qty|percent|percentage|rate|hours?|minutes?|seconds?|duration|count|size|limit|page|budget|balance|weight|height|width|length|speed|distance|odometer|fuel|temperature|value|offset|meters?|miles?|ms)(?:_|$)/;

/** A key whose values are secret or personal: short ones and numbers are scrubbed too. */
function isSecretKey(name: string): boolean {
	const words = keyWords(name);
	return SECRET_KEY.test(words) || PERSONAL_KEY.test(words);
}

type SentString = { text: string; wholeWord: boolean };

/**
 * Every string this call sent (JSON body, query values, path values), longest
 * first, so a message that quotes one back loses it while keeping its reason.
 * Any of them can be user data (a note, a name), so length doesn't exempt
 * one; short ones are matched as whole words, so they can't take out letters
 * or digits inside other words.
 */
function sentStrings(request: ApiError['request']): SentString[] {
	const found = new Map<string, boolean>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (value: unknown, depth: number, secret: boolean, key = '') => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			if (
				/[\p{L}\p{N}]/u.test(value) &&
				(value.length >= 3 || secret) &&
				!found.has(value)
			) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			return;
		}
		// A number is scrubbed only where the caller sent it as an identifier (a
		// record id, a phone number) or under a secret key; coordinates, amounts and
		// page sizes stay readable (Y98).
		if (typeof value === 'number') {
			const words = keyWords(key);
			if (IDENTIFIER_KEY.test(words) || (secret && !MEASURE_KEY.test(words))) {
				const text = String(value);
				if (!found.has(text)) found.set(text, true);
			}
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, secret, key);
			return;
		}
		if (typeof FormData !== 'undefined' && value instanceof FormData) {
			// Text fields and file names; file contents are never read.
			value.forEach((entry, name) => {
				const hidden = secret || isSecretKey(name);
				if (typeof entry === 'string') visit(entry, depth + 1, hidden, name);
				else if (typeof File !== 'undefined' && entry instanceof File) {
					visit(entry.name, depth + 1, hidden, name);
				}
			});
			return;
		}
		if (value instanceof Uint8Array || value instanceof ArrayBuffer) return;
		if (typeof value === 'object') {
			for (const [name, inner] of Object.entries(value)) {
				visit(inner, depth + 1, secret || isSecretKey(name), name);
			}
		}
	};
	visit(request.body, 0, false);
	visit(request.query, 0, false);
	visit(request.path, 0, true);
	return [...found]
		.map(([text, wholeWord]) => ({ text, wholeWord }))
		.sort((a, b) => b.text.length - a.text.length);
}

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * An email address: a provider's error text can name a person the call never
 * sent. The lookbehind starts a match only at the start of a local part, so a
 * long run of letters with no `@` is scanned once, not from every position.
 */
const EMAIL =
	/(?<![A-Za-z0-9._%+-])[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;

/**
 * A phone number: `+` and 7 to 15 digits, or ten digits written
 * `(415) 555-0142`, `415-555-0142`, `415 555 0142` or `415.555.0142`. A
 * provider's error text can quote a number the call never sent (a matched
 * contact's phone). Each step takes one digit, so a long run of digits is
 * scanned once.
 */
const PHONE =
	/(?<![\w+])\+\d(?:[ .()-]{0,2}\d){6,14}(?!\d)|(?<![\w.-])(?:\(\d{3}\) ?|\d{3}[ .-])\d{3}[ .-]\d{4}(?![\w])/g;

/**
 * Patterns replaced whether the call sent them or not. When a pattern has a
 * capture group, the text it captured stays (a URL's host and path).
 */
const UNSENT: readonly (readonly [RegExp, string])[] = [
	[EMAIL, '[email]'],
	[PHONE, '[phone]'],
];

/**
 * Checkr's own support addresses and host names in its error text. They are
 * set aside before the scrub runs, so a caller who sent the vendor's name or
 * domain doesn't turn "support@checkr.com" into "support@[REDACTED]" (Y97).
 * A person's address at that domain is still masked.
 */
const VENDOR_OWN =
	/[A-Za-z0-9._%+-]*support@checkr\.com\b|(?<![@A-Za-z0-9.-])(?:[A-Za-z0-9-]+\.)*checkr\.com\b/gi;

type Span = { start: number; end: number };

/** The parts of each mark outside the vendor's own text. */
function outsideVendorOwn<T extends Span>(marks: T[], own: Span[]): T[] {
	if (own.length === 0) return marks;
	return marks.flatMap((mark) => {
		let pieces: T[] = [mark];
		for (const range of own) {
			pieces = pieces.flatMap((piece) =>
				piece.end <= range.start || piece.start >= range.end
					? [piece]
					: [
							...(piece.start < range.start
								? [{ ...piece, end: range.start }]
								: []),
							...(range.end < piece.end
								? [{ ...piece, start: range.end }]
								: []),
						],
			);
		}
		return pieces;
	});
}

/**
 * Marks every sent string and every UNSENT match on the text as it came
 * back, then replaces each run of overlapping marks once, with the label of
 * its outermost mark. A sent value that holds an email still matches in
 * full, and an email that holds a sent value still goes whole.
 */
function scrubText(text: string, sent: SentString[]): string {
	const own = [...text.matchAll(VENDOR_OWN)].map((match) => ({
		start: match.index ?? 0,
		end: (match.index ?? 0) + match[0].length,
	}));
	const marks: { start: number; end: number; label: string }[] = [];
	for (const [pattern, label] of UNSENT) {
		for (const match of text.matchAll(pattern)) {
			const at = match.index ?? 0;
			marks.push({
				start: at + (match[1]?.length ?? 0),
				end: at + match[0].length,
				label,
			});
		}
	}
	for (const item of sent) {
		// A value with no letter or digit (' ', '-', '""') would match all over the message (Y106).
		if (!/[\p{L}\p{N}]/u.test(item.text)) continue;
		if (item.wholeWord) {
			const pattern = new RegExp(
				`(?<![A-Za-z0-9])${escapeRegExp(item.text)}(?![A-Za-z0-9])`,
				'g',
			);
			for (const match of text.matchAll(pattern)) {
				const at = match.index ?? 0;
				marks.push({ start: at, end: at + match[0].length, label: REDACTED });
			}
			continue;
		}
		for (
			let at = text.indexOf(item.text);
			at !== -1;
			at = text.indexOf(item.text, at + item.text.length)
		) {
			marks.push({ start: at, end: at + item.text.length, label: REDACTED });
		}
	}
	// Earliest first, and the longest of those, so a run starts on its outermost mark.
	const [first, ...rest] = outsideVendorOwn(marks, own).sort(
		(a, b) => a.start - b.start || b.end - a.end,
	);
	if (!first) return text;
	let result = '';
	let kept = 0;
	let run = { ...first };
	for (const mark of rest) {
		if (mark.start < run.end) {
			run.end = Math.max(run.end, mark.end);
			continue;
		}
		result += text.slice(kept, run.start) + run.label;
		kept = run.end;
		run = { ...mark };
	}
	return result + text.slice(kept, run.start) + run.label + text.slice(run.end);
}

/**
 * Replaces every sent string inside an error body with [REDACTED], and every
 * email address and phone number with [email] / [phone], sent or not.
 */
// `unknown` because the error body is untrusted provider JSON.
function scrubSent(value: unknown, sent: SentString[], depth = 0): unknown {
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (typeof value === 'string') return scrubText(value, sent);
	if (Array.isArray(value)) {
		return value.map((item) => scrubSent(item, sent, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field is scrubbed by its own type.
		const result: Record<string, unknown> = {};
		let renamed = 0;
		for (const [key, inner] of Object.entries(value)) {
			// A key can be caller data too (a field error keyed by an email). A
			// changed key becomes `[REDACTED]#n`, counted per object; a key that
			// already looks like one is renamed too, so none overwrites another.
			const name = scrubSent(key, sent, depth + 1) as string;
			const kept = name === key && !key.startsWith(`${REDACTED}#`);
			result[kept ? key : `${REDACTED}#${renamed++}`] = scrubSent(
				inner,
				sent,
				depth + 1,
			);
		}
		return result;
	}
	// A number the call sent (a phone number, an account id) can come back as a number.
	if (typeof value === 'number') {
		return sent.some((item) => item.text === String(value)) ? REDACTED : value;
	}
	return value;
}

function redactedValues(
	// `unknown` because path and query values are validated scalars or lists.
	values: Record<string, unknown> | undefined,
): Record<string, string> | undefined {
	if (values === undefined) return undefined;
	return Object.fromEntries(Object.keys(values).map((key) => [key, REDACTED]));
}

/**
 * The route the call took, without the caller's values:
 * `<base>/v1/adverse_actions/4821?page_size=5` → `<base>/v1/adverse_actions/{id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = CHECKR_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/v1/candidates?page_size=5` → `https://…/v1/candidates?[REDACTED]`. */
export function withoutQuery(url: string): string {
	const mark = url.indexOf('?');
	return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
}

/**
 * Fields an error body may use to echo back what was sent (a FastAPI validation
 * entry's `input` and `ctx`); `loc`, `msg` and `type` stay.
 */
const ECHO_KEYS = new Set([
	'value',
	'values',
	'input',
	'ctx',
	'received',
	'params',
]);

/** Drops fields a validation error may use to echo back what was sent. */
// `unknown` because the error body is untrusted provider JSON.
function withoutEchoedValues(body: unknown, depth = 0): unknown {
	if (typeof body !== 'object' || body === null) return body;
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (Array.isArray(body)) {
		return body.map((item) => withoutEchoedValues(item, depth + 1));
	}
	// `unknown` because each field keeps its own type.
	const result: Record<string, unknown> = {};
	for (const [key, value] of Object.entries(body)) {
		if (ECHO_KEYS.has(key)) continue;
		result[key] = withoutEchoedValues(value, depth + 1);
	}
	return result;
}
