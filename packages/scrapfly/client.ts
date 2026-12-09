import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Scrapfly's HTTP API (https://scrapfly.io/docs). Every route takes the account's API key in
 * the `Authorization` header.
 */
export const SCRAPFLY_API_BASE = 'https://api.scrapfly.io';

export const SCRAPFLY_DEFAULT_TIMEOUT_MS = 60_000;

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
export type ScrapflyCallContext = {
	key: string;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeScrapflyPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Scrapfly path value');
	}
	return encodeURIComponent(value);
}

export type ScrapflyHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type ScrapflyRequest = {
	method: ScrapflyHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	timeoutMs?: number;
	/**
	 * Caller strings that aren't values the transport can see: map keys
	 * (metadata keys), scrubbed from error bodies like the values sent.
	 */
	sensitive?: string[];
};

function configFor(base: string, key: string, timeoutMs?: number) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeScrapflyPathValue,
		TIMEOUT: Math.ceil(timeoutMs ?? SCRAPFLY_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core retries a 429 three times, honouring a numeric `Retry-After` (core
 * reads seconds only; an HTTP date falls back to the backoff), with a backoff
 * of 1, 2 and 4 seconds when the header is missing. Scrapfly's docs name no
 * Retry-After form. The metered routes go through makeScrapflyMeteredRequest,
 * which reads both forms.
 */
export const SCRAPFLY_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

function mediaTypeFor(options: ScrapflyRequest): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	// A Blob carries its own type; core sends it as is.
	if (typeof Blob !== 'undefined' && body instanceof Blob) return undefined;
	return 'application/json';
}

/**
 * Sends one Scrapfly call through core's transport, which retries a 429 three
 * times (honouring Retry-After) and raises `ApiError` with the status.
 */
export async function makeScrapflyRequest(
	ctx: ScrapflyCallContext,
	options: ScrapflyRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('scrapfly', 'api_key');
	}
	const base = SCRAPFLY_API_BASE;
	const config = configFor(base, ctx.key, options.timeoutMs);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	try {
		return await request<unknown>(config, requestOptions, {
			rateLimitConfig: SCRAPFLY_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) {
			throw withoutRequestData(error, ctx.key, base, options.sensitive);
		}
		throw error;
	}
}

const REDACTED = '[REDACTED]';

/** Most sent strings an error body is checked against... */
const MAX_SCRUB_STRINGS = 2_000;
/** ...and most sent strings times error-body characters. */
const MAX_SCRUB_WORK = 20_000_000;

/**
 * Characters the running scrub may still scan. Replacements can make the text
 * longer than the estimate above, so every pass is counted.
 */
let scrubWorkLeft = 0;

/** The scrub reached MAX_SCRUB_WORK; the provider's text is withheld. */
class ScrubBudgetSpent extends Error {}

/** Characters in an error body's strings and keys, counted up to `cap`. */
// `unknown` because the error body is untrusted provider JSON.
function textLength(value: unknown, cap: number, depth = 0): number {
	if (typeof value === 'string') return value.length;
	if (typeof value !== 'object' || value === null || depth > MAX_ERROR_DEPTH) {
		return 0;
	}
	let total = 0;
	for (const [key, inner] of Object.entries(value)) {
		total += key.length + textLength(inner, cap, depth + 1);
		if (total > cap) break;
	}
	return total;
}

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Scrapfly requests can include customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Scrapfly quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Scrapfly's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = SCRAPFLY_API_BASE,
	sensitive: readonly string[] = [],
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sensitive
			.filter((text) => text.length >= 2)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(error.request),
	];
	const echoed = withoutEchoedValues(error.body);
	// Each sent string is one pass over the error body (a short one builds a
	// regular expression), so a large forwarded body could block the event
	// loop for seconds. Past the budget the provider's text is withheld rather
	// than shown unchecked; the status and retry fields stay.
	let withheld =
		sent.length > MAX_SCRUB_STRINGS ||
		sent.length * textLength(echoed, MAX_SCRUB_WORK) > MAX_SCRUB_WORK;
	// `unknown` because the scrubbed body keeps the provider's JSON shape.
	let body: unknown = REDACTED;
	if (!withheld) {
		scrubWorkLeft = MAX_SCRUB_WORK;
		try {
			body = scrubSent(
				echoed,
				sent.sort((a, b) => b.text.length - a.text.length),
			);
		} catch (scrubError) {
			if (!(scrubError instanceof ScrubBudgetSpent)) throw scrubError;
			body = REDACTED;
			withheld = true;
		}
	}
	const message = withheld
		? `Scrapfly ${error.status}: error details withheld (the request sent more values than an error is checked against)`
		: scrapflyErrorMessage(error.status, error.statusText, body);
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
			statusText: error.statusText,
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
					? entry.loc.filter((part) => part !== 'body').join('.')
					: typeof entry.path === 'string'
						? entry.path
						: Array.isArray(entry.path)
							? entry.path.join('.')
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
 * The reason in a Scrapfly error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function scrapflyErrorMessage(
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
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `Scrapfly ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/** Strings shorter than this are matched as whole words only... */
const WHOLE_WORD_BELOW = 6;
/**
 * ...and one-character strings are left alone, unless they sit under a key
 * like these (a password, a token, a code, a phone number), where every
 * length counts.
 */
const SECRET_KEY =
	/pass|secret|token|credential|key$|otp|code$|phone|number|email|address|to$|from$/i;

type SentString = { text: string; wholeWord: boolean };

/**
 * Every string this call sent (JSON body, query values, path values), longest
 * first, so a message that quotes one back loses it while keeping its reason.
 * Any of them can be user data (a name, an address), so length doesn't exempt
 * one; short ones are matched as whole words, so they can't take out letters
 * or digits inside other words.
 */
function sentStrings(request: ApiError['request']): SentString[] {
	const found = new Map<string, boolean>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (value: unknown, depth: number, secret: boolean) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			if (value.length >= (secret ? 1 : 2) && !found.has(value)) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			return;
		}
		if (typeof value === 'number' && secret) {
			const text = String(value);
			if (!found.has(text)) found.set(text, true);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, secret);
			return;
		}
		if (value instanceof Uint8Array || value instanceof ArrayBuffer) return;
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				visit(inner, depth + 1, secret || SECRET_KEY.test(key));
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

/** Replaces every sent string inside an error body with [REDACTED]. */
// `unknown` because the error body is untrusted provider JSON.
function scrubSent(value: unknown, sent: SentString[], depth = 0): unknown {
	if (sent.length === 0) return value;
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (typeof value === 'string') {
		let text = value;
		for (const item of sent) {
			scrubWorkLeft -= text.length;
			if (scrubWorkLeft < 0) throw new ScrubBudgetSpent();
			text = item.wholeWord
				? text.replace(
						new RegExp(
							`(?<![A-Za-z0-9])${escapeRegExp(item.text)}(?![A-Za-z0-9])`,
							'g',
						),
						REDACTED,
					)
				: text.split(item.text).join(REDACTED);
		}
		return text;
	}
	if (Array.isArray(value)) {
		return value.map((item) => scrubSent(item, sent, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field is scrubbed by its own type.
		const result: Record<string, unknown> = {};
		for (const [key, inner] of Object.entries(value)) {
			// A key can be caller data too (a field error keyed by an email).
			const name = scrubSent(key, sent, depth + 1) as string;
			result[name === key ? key : `${REDACTED}#${Object.keys(result).length}`] =
				scrubSent(inner, sent, depth + 1);
		}
		return result;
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
 * `<base>/crawl/schedules?status=…` → `<base>/crawl/schedules?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = SCRAPFLY_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/crawl/schedules?status=…` → `https://…/crawl/schedules?[REDACTED]`. */
export function withoutQuery(url: string): string {
	const mark = url.indexOf('?');
	return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
}

/** Fields an error body may use to echo back what was sent. */
const ECHO_KEYS = new Set(['value', 'values', 'input', 'received', 'params']);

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

/** The longest backoff when a 429 has no Retry-After, as in core. */
const MAX_RETRY_DELAY_MS = 60_000;

/**
 * The URL core's `request()` builds for the same options: path values through
 * the same encoder, lists as repeated keys, maps as `name[key]=value`.
 */
export function scrapflyRequestUrl(
	base: string,
	options: ScrapflyRequest,
): string {
	const path = options.path.replace(/\{([^}]+)\}/g, (match, name: string) => {
		const value = options.pathParameters?.[name];
		if (value === undefined) return match;
		return encodeScrapflyPathValue(value);
	});
	const parts: string[] = [];
	// `unknown` because query values are validated scalars, lists or maps.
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

function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value.trim())) return Number(value) * 1000;
	const date = Date.parse(value);
	return Number.isNaN(date) ? undefined : Math.max(0, date - Date.now());
}

/** A Scrapfly answer read with fetch: the body bytes and the response headers. */
export type ScrapflyMeteredAnswer = {
	bytes: Uint8Array;
	contentType: string | null;
	headers: Headers;
};

/** An HTTP header name (RFC 9110 token). */
const HEADER_NAME = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/;

/** False for a value fetch refuses: NUL, CR, LF or a character above U+00FF. */
function sendableHeaderValue(value: string): boolean {
	for (let index = 0; index < value.length; index++) {
		const code = value.charCodeAt(index);
		if (code === 0 || code === 10 || code === 13 || code > 255) return false;
	}
	return true;
}

/**
 * fetch refuses a bad header with a TypeError that quotes the whole value, so
 * check the headers first (the forwarded body's content type comes from the
 * caller) and name neither the header nor its value.
 */
function assertSendableHeaders(
	headers: Record<string, string> | undefined,
): void {
	for (const [name, value] of Object.entries(headers ?? {})) {
		if (!HEADER_NAME.test(name) || !sendableHeaderValue(value)) {
			throw new Error(
				'scrapfly: a header has a name or value HTTP cannot carry (a line break, NUL or a character above U+00FF); nothing was sent',
			);
		}
	}
}

/**
 * Sends a call that spends credits (scrapes, screenshots, extraction,
 * classify, crawl search and prompts) with `fetch`. Core's `request()` returns
 * the body without its headers, and Scrapfly reports the credits spent
 * (`X-Scrapfly-Api-Cost`) and left (`X-Scrapfly-Remaining-Api-Credit`) only in
 * headers. Everything else matches `makeScrapflyRequest`: the same URL, Bearer
 * key and timeout, a JSON object body as JSON and a Blob body with its own
 * type, a 429 (too many concurrent calls, nothing ran) retried three times
 * (Retry-After in seconds, else 1, 2 and 4 s), and failures raised as the same
 * scrubbed `ApiError`. A 429 that Scrapfly marks `X-Scrapfly-Reject-Retryable:
 * false` (the monthly quota is spent) is raised at once: a retry cannot pass.
 */
export async function makeScrapflyMeteredRequest(
	ctx: ScrapflyCallContext,
	options: ScrapflyRequest,
): Promise<ScrapflyMeteredAnswer> {
	if (!ctx.key) {
		throw new AuthMissingError('scrapfly', 'api_key');
	}
	const base = SCRAPFLY_API_BASE;
	const config = configFor(base, ctx.key, options.timeoutMs);
	const url = scrapflyRequestUrl(base, options);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
	};
	const isBlob = typeof Blob !== 'undefined' && options.body instanceof Blob;
	const payload =
		options.body === undefined || isBlob
			? (options.body as Blob | undefined)
			: JSON.stringify(options.body);
	// fetch sends a Blob's type only when no header names one, so name it here.
	const mediaType = isBlob
		? (options.body as Blob).type || undefined
		: mediaTypeFor(options);
	assertSendableHeaders(options.headers);
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(url, {
			method: options.method,
			headers: {
				...config.HEADERS,
				...(mediaType ? { 'Content-Type': mediaType } : {}),
				...options.headers,
			},
			body: payload,
			signal: AbortSignal.timeout(config.TIMEOUT),
		});
		const retryAfter = retryAfterMs(response.headers.get('retry-after'));
		if (
			response.status === 429 &&
			response.headers.get('x-scrapfly-reject-retryable') !== 'false' &&
			attempt <= SCRAPFLY_RATE_LIMIT_CONFIG.maxRetries
		) {
			await response.body?.cancel().catch(() => undefined);
			await new Promise((done) =>
				setTimeout(
					done,
					retryAfter ??
						Math.min(
							SCRAPFLY_RATE_LIMIT_CONFIG.initialRetryDelay *
								SCRAPFLY_RATE_LIMIT_CONFIG.backoffMultiplier ** (attempt - 1),
							MAX_RETRY_DELAY_MS,
						),
				),
			);
			continue;
		}
		if (!response.ok) {
			const text = await response.text();
			// `unknown` because an error body is untrusted provider JSON or text.
			let errorBody: unknown = text.length === 0 ? undefined : text;
			try {
				errorBody = JSON.parse(text);
			} catch {
				// Not JSON: keep the text.
			}
			throw withoutRequestData(
				new ApiError(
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
				),
				ctx.key,
				base,
				options.sensitive,
			);
		}
		return {
			bytes: new Uint8Array(await response.arrayBuffer()),
			contentType: response.headers.get('content-type'),
			headers: response.headers,
		};
	}
}
