import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Crawlbase's HTTP API (https://crawlbase.com/docs/crawling-api). Every route
 * takes the account's token (the Normal one) in the `token` query parameter,
 * except the Crawler management routes, which take it in the path:
 * `/crawler/<TOKEN>/...` (https://crawlbase.com/docs/crawler).
 */
export const CRAWLBASE_API_BASE = 'https://api.crawlbase.com';

export const CRAWLBASE_DEFAULT_TIMEOUT_MS = 60_000;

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
export type CrawlbaseCallContext = {
	key: string;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeCrawlbasePathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Crawlbase path value');
	}
	return encodeURIComponent(value);
}

export type CrawlbaseHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type CrawlbaseRequest = {
	method: CrawlbaseHttpMethod;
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
	/**
	 * One attempt only, even on a 429: account.getUsage allows 1 request per 5
	 * minutes and its 429 sends no Retry-After, only the reset time
	 * (X-RateLimit-Reset), so a retry would only fail again.
	 */
	singleAttempt?: boolean;
	/**
	 * Caller strings that aren't values the transport can see: map keys
	 * (metadata keys), scrubbed from error bodies like the values sent.
	 */
	sensitive?: string[];
};

function configFor(base: string, timeoutMs?: number) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeCrawlbasePathValue,
		TIMEOUT: Math.ceil(timeoutMs ?? CRAWLBASE_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
		},
	} satisfies OpenAPIConfig;
}

/**
 * Crawlbase limits concurrency, not request rate: past 20 requests in flight
 * per token it answers 429 with `Retry-After: 1`
 * (https://crawlbase.com/docs/rate-limits). Core retries a 429 three times,
 * honouring `Retry-After` (seconds or an HTTP date), with a backoff of 1, 2
 * and 4 seconds when the header is missing. account.getUsage is the
 * exception: it allows 1 request per 5 minutes, so it is sent once
 * (`singleAttempt`) and its 429 says when the window resets
 * (`X-RateLimit-Reset`).
 */
export const CRAWLBASE_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'Retry-After',
		limit: 'X-RateLimit-Limit',
		remaining: 'X-RateLimit-Remaining',
	},
};

function mediaTypeFor(options: CrawlbaseRequest): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	// A Blob carries its own type; core sends it as is.
	if (typeof Blob !== 'undefined' && body instanceof Blob) return undefined;
	return 'application/json';
}

/**
 * Sends one Crawlbase call through core's transport, which retries a 429 three
 * times (honouring Retry-After) and raises `ApiError` with the status.
 */
export async function makeCrawlbaseRequest(
	ctx: CrawlbaseCallContext,
	options: CrawlbaseRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('crawlbase', 'api_key');
	}
	const base = CRAWLBASE_API_BASE;
	const config = configFor(base, options.timeoutMs);
	const sent = withToken(options, ctx.key);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: sent.path,
		path: sent.pathParameters,
		query: sent.query,
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
	};
	try {
		const result = await request<unknown>(config, requestOptions, {
			rateLimitConfig: options.singleAttempt
				? { ...CRAWLBASE_RATE_LIMIT_CONFIG, maxRetries: 0 }
				: CRAWLBASE_RATE_LIMIT_CONFIG,
		});
		return maskToken(result, ctx.key);
	} catch (error) {
		if (error instanceof ApiError) {
			throw withoutRequestData(error, ctx.key, base, options.sensitive);
		}
		throw error;
	}
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Crawlbase requests can include customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Crawlbase quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Crawlbase's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = CRAWLBASE_API_BASE,
	sensitive: readonly string[] = [],
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sensitive
			.filter((text) => text.length >= 2)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(error.body), sent);
	const message = crawlbaseErrorMessage(error.status, error.statusText, body);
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
 * The reason in a Crawlbase error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function crawlbaseErrorMessage(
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
	const text = `Crawlbase ${status}: ${reason || statusText || 'request failed'}`;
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
 * `<base>/account?product=…` → `<base>/account?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = CRAWLBASE_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/account?product=…` → `https://…/account?[REDACTED]`. */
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
export function crawlbaseRequestUrl(
	base: string,
	options: CrawlbaseRequest,
): string {
	const path = options.path.replace(/\{([^}]+)\}/g, (match, name: string) => {
		const value = options.pathParameters?.[name];
		if (value === undefined) return match;
		return encodeCrawlbasePathValue(value);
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

/**
 * Where the token goes. The Crawler management routes take it in the path,
 * after /crawler ("Token in path, not query string",
 * https://crawlbase.com/docs/crawler); every other route takes it as the
 * `token` query parameter. Core encodes the path value like any other.
 */
export function withToken(
	options: CrawlbaseRequest,
	key: string,
): CrawlbaseRequest {
	if (options.path === '/crawler' || options.path.startsWith('/crawler/')) {
		return {
			...options,
			path: `/crawler/{token}${options.path.slice('/crawler'.length)}`,
			pathParameters: { ...options.pathParameters, token: key },
		};
	}
	return { ...options, query: { ...options.query, token: key } };
}

/** What replaces the account token inside an answer. */
export const MASKED_TOKEN = '***';

/**
 * Crawlbase echoes the account token in answers: a page stored with
 * store=true carries `storage_url` (`…/storage?token=<TOKEN>&rid=…`), and a
 * crawler that delivers to Cloud Storage has `callback_url`
 * `…/webhooks/<TOKEN>`. Every string in an answer has the token replaced.
 */
// `unknown` because an answer is untrusted provider JSON.
export function maskToken(value: unknown, key: string, depth = 0): unknown {
	if (!key) return value;
	if (typeof value === 'string') {
		return value.includes(key) ? value.split(key).join(MASKED_TOKEN) : value;
	}
	// Answers are shallow; a deeper value is left as it is.
	if (depth > 64) return value;
	if (Array.isArray(value)) {
		return value.map((item) => maskToken(item, key, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		return Object.fromEntries(
			Object.entries(value).map(([name, inner]) => [
				name,
				maskToken(inner, key, depth + 1),
			]),
		);
	}
	return value;
}

/** A crawled or stored page as Crawlbase returned it: the body bytes and the response headers. */
export type CrawlbasePage = {
	bytes: Uint8Array;
	contentType: string | null;
	headers: Headers;
};

/**
 * Sends a page call (pages.get, pages.post, pages.put, storage.get) with
 * `fetch`. Core's `request()` returns a body without its headers, and
 * Crawlbase reports cb_status, original_status, url, the rid and the rest
 * only in headers for an html or md page. Everything else matches
 * `makeCrawlbaseRequest`: the same URL, token and timeout, a 429 (too many
 * concurrent requests, nothing ran) retried three times (Retry-After in
 * seconds, else 1, 2 and 4 s), and failures (a failed crawl is HTTP 520)
 * raised as the same scrubbed `ApiError`.
 */
export async function makeCrawlbasePageRequest(
	ctx: CrawlbaseCallContext,
	options: CrawlbaseRequest,
): Promise<CrawlbasePage> {
	if (!ctx.key) {
		throw new AuthMissingError('crawlbase', 'api_key');
	}
	const base = CRAWLBASE_API_BASE;
	const config = configFor(base, options.timeoutMs);
	const sent = withToken(options, ctx.key);
	const url = crawlbaseRequestUrl(base, sent);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: sent.path,
		path: sent.pathParameters,
		query: sent.query,
		headers: options.headers,
		body: options.body,
	};
	// The forwarded body is a Blob typed with the caller's content type (form-encoded by default).
	const mediaType =
		options.body instanceof Blob
			? options.body.type || undefined
			: mediaTypeFor(options);
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(url, {
			method: options.method,
			// fetch sends the Blob's type only when no header names one, so name it here.
			headers: {
				...config.HEADERS,
				Accept: '*/*',
				...(mediaType ? { 'Content-Type': mediaType } : {}),
				...options.headers,
			},
			body: options.body as RequestInit['body'],
			signal: AbortSignal.timeout(config.TIMEOUT),
		});
		const retryAfter = retryAfterMs(response.headers.get('retry-after'));
		if (
			response.status === 429 &&
			attempt <= CRAWLBASE_RATE_LIMIT_CONFIG.maxRetries
		) {
			await response.body?.cancel().catch(() => undefined);
			await new Promise((done) =>
				setTimeout(
					done,
					retryAfter ??
						Math.min(
							CRAWLBASE_RATE_LIMIT_CONFIG.initialRetryDelay *
								CRAWLBASE_RATE_LIMIT_CONFIG.backoffMultiplier ** (attempt - 1),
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
