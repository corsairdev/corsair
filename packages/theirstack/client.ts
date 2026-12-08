import { STATUS_CODES } from 'node:http';
import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Theirstack's HTTP API (https://theirstack.com/en/docs/api-reference). Every route takes the account's API key in
 * the `Authorization` header.
 */
export const THEIRSTACK_API_BASE = 'https://api.theirstack.com';

export const THEIRSTACK_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const THEIRSTACK_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type TheirstackCallContext = {
	key: string;
	tenantId?: string;
	tenantId?: string;
	tenantId?: string;
	options: { baseUrl?: string };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeTheirstackPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Theirstack path value');
	}
	return encodeURIComponent(value);
}

export type TheirstackHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type TheirstackRequest = {
	method: TheirstackHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value, a multipart or URL-encoded form, or raw bytes. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** The content type of a raw body. */
	mediaType?: string;
	/**
	 * Path values the operation already encoded itself (a file path whose
	 * slashes stay): sent as they are, while the route keeps its placeholder,
	 * so error URLs never show them.
	 */
	rawPathValues?: Set<string>;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	timeoutMs?: number;
	/**
	 * One attempt only, even on a 429: a route whose 429 means a daily quota
	 * is spent (R8), where waiting out Retry-After would hold the call for hours.
	 */
	singleAttempt?: boolean;
	/**
	 * Caller strings that aren't values the transport can see: map keys
	 * (metadata keys) and file names. Scrubbed from error bodies like the
	 * values sent.
	 */
	sensitive?: string[];
};

/** The API base: the plugin's `baseUrl` option (a self-hosted server or a proxy), else Theirstack's own. */
export function baseUrlOf(ctx: TheirstackCallContext): string {
	const configured =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.baseUrl?.trim()
			: undefined;
	if (!configured) return THEIRSTACK_API_BASE;
	const url = new URL(configured);
	if (url.href.includes('?') || url.href.includes('#')) {
		throw new Error('Theirstack baseUrl cannot include a query or fragment');
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'Theirstack baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	return configured.replace(/\/+$/, '');
}

function configFor(
	base: string,
	key: string,
	timeoutMs?: number,
	rawPathValues?: Set<string>,
) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: (value: string) =>
			rawPathValues?.has(value) ? value : encodeTheirstackPathValue(value),
		TIMEOUT: Math.ceil(timeoutMs ?? THEIRSTACK_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core retries a 429 three times, honouring `Retry-After` (seconds or an
 * HTTP date), with a backoff of 1, 2 and 4 seconds when the header is missing.
 */
export const THEIRSTACK_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

function mediaTypeFor(options: TheirstackRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	if (typeof FormData !== 'undefined' && body instanceof FormData) {
		return undefined;
	}
	if (
		typeof URLSearchParams !== 'undefined' &&
		body instanceof URLSearchParams
	) {
		return 'application/x-www-form-urlencoded';
	}
	return 'application/json';
}

/**
 * Sends one Theirstack call through core's transport, which retries a 429 three
 * times (honouring Retry-After) and raises `ApiError` with the status.
 */
const TIERED_SEARCH_ROUTES = new Set([
	'/v1/jobs/search',
	'/v1/companies/search',
	'/v1/companies/technologies',
	'/v1/companies/buying_intents',
]);

export async function makeTheirstackRequest(
	ctx: TheirstackCallContext,
	options: TheirstackRequest,
): Promise<unknown> {
	if (options.method === 'POST' && TIERED_SEARCH_ROUTES.has(options.path)) {
		return (await requestWithHeaders(ctx, options)).body;
	}
	if (!ctx.key) {
		throw new AuthMissingError('theirstack', 'api_key');
	}
	const base = baseUrlOf(ctx);
	const config = configFor(
		base,
		ctx.key,
		options.timeoutMs,
		options.rawPathValues,
	);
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
			rateLimitConfig: options.singleAttempt
				? { ...THEIRSTACK_RATE_LIMIT_CONFIG, maxRetries: 0 }
				: THEIRSTACK_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) {
			throw withoutRequestData(error, base, ctx.key, options.sensitive);
		}
		throw error;
	}
}

const REDACTED = '[REDACTED]';

const documentedReasons: Readonly<Record<string, string>> = {
	Unauthorized: 'Unauthorized',
	'Invalid API key': 'Invalid API key',
	'Not authenticated': 'Not authenticated',
	'Not Found': 'Not found',
	'Insufficient credits': 'Insufficient credits',
	'Too Many Requests': 'Too many requests',
};

const MAX_ERROR_DEPTH = 6;

function errorFields(value: unknown): Record<string, unknown> {
	return value !== null && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function errorText(...values: unknown[]): string | undefined {
	return values
		.find(
			(value): value is string =>
				typeof value === 'string' &&
				value.trim() !== '' &&
				!value.trimStart().startsWith('<'),
		)
		?.trim();
}

/** Retain the provider's message and code without returning the raw request or error body. */
export function withoutRequestData(
	error: ApiError,
	base: string,
	key?: string,
	sensitive: readonly string[] = [],
): ApiError {
	const credentials: string[] = [...sensitive];
	if (key) {
		credentials.push(key);
		// Some key builders pack a related set of credentials into ctx.key.
		if (key.startsWith('{')) {
			try {
				for (const value of Object.values(errorFields(JSON.parse(key)))) {
					if (typeof value === 'string') credentials.push(value);
				}
			} catch {
				// The key itself is already covered.
			}
		}
	}
	const sent = [
		...credentials
			.filter(Boolean)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const fields = errorFields(error.body);
	const detail = errorFields(fields.error);
	const providerStatus = errorFields(fields.status);
	const rawCode =
		detail.code ??
		detail.error_code ??
		detail.type ??
		fields.code ??
		fields.Code ??
		fields.error_code ??
		providerStatus.code ??
		(typeof fields.type === 'string' &&
		Object.hasOwn(documentedReasons, fields.type)
			? fields.type
			: undefined) ??
		(typeof fields.error === 'string' &&
		Object.hasOwn(documentedReasons, fields.error)
			? fields.error
			: undefined);
	const code =
		typeof rawCode === 'number' ||
		(typeof rawCode === 'string' && /^[A-Za-z0-9_-]+$/.test(rawCode))
			? rawCode
			: undefined;
	const status = error.status;
	const candidate = errorText(
		fields.message,
		fields.Message,
		fields.error_message,
		detail.message,
		detail.error_message,
		detail.info,
		detail.detail,
		providerStatus.message,
		fields.detail,
		fields.error,
		error.body,
	);
	const mapped =
		code !== undefined && Object.hasOwn(documentedReasons, String(code))
			? documentedReasons[String(code)]
			: undefined;
	const safeMessage =
		typeof candidate === 'string' ? scrubSent(candidate, sent) : undefined;
	const fallback = mapped ?? (STATUS_CODES[status] || `HTTP ${status}`);
	const reason =
		safeMessage && safeMessage !== REDACTED
			? safeMessage
			: scrubSent(fallback, sent);
	const safeCode =
		typeof code === 'string' ? String(scrubSent(code, sent)) : code;
	return new ApiError(
		{ method: error.request.method, url: error.request.url },
		{
			url: routeUrl(error.url, error.request.url, base),
			ok: false,
			status,
			statusText: '',
			body: safeCode === undefined ? undefined : { code: safeCode },
		},
		`TheirStack HTTP ${status}: ${reason}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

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
 * Any of them can be user data (a memory, a name), so length doesn't exempt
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
		if (typeof FormData !== 'undefined' && value instanceof FormData) {
			// Text fields and file names; file contents are never read.
			value.forEach((entry) => {
				if (typeof entry === 'string') visit(entry, depth + 1, secret);
				else if (typeof File !== 'undefined' && entry instanceof File) {
					visit(entry.name, depth + 1, secret);
				}
			});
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

/**
 * The route the call took, without the caller's values:
 * `<base>/things/abc?limit=5` → `<base>/things/{id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = THEIRSTACK_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/things?query=…` → `https://…/things?[REDACTED]`. */
export function withoutQuery(url: string): string {
	const mark = url.indexOf('?');
	return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
}

/** A page from a route that sends its next-page token in a response header. */
export type TheirstackHeaderPage = {
	// `unknown` because the page body is validated by the operation's output schema.
	body: unknown;
	/** The header's value as sent, or null when the response had none. */
	header: string | null;
};

/** The longest backoff when a 429 has no Retry-After, as in core. */
const MAX_RETRY_DELAY_MS = 60_000;

/**
 * The URL core's `request()` builds for the same options: path values through
 * the same encoder, lists as repeated keys, maps as `name[key]=value`.
 */
export function theirstackRequestUrl(
	base: string,
	options: TheirstackRequest,
): string {
	const path = options.path.replace(/\{([^}]+)\}/g, (match, name: string) => {
		const value = options.pathParameters?.[name];
		if (value === undefined) return match;
		return options.rawPathValues?.has(value)
			? value
			: encodeTheirstackPathValue(value);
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

function dailyQuotaIsExhausted(headers: Headers): boolean {
	return (headers.get('RateLimit') ?? '')
		.split(',')
		.some(
			(policy) =>
				/^\s*"per-(?:day|month)"(?:\s*;|$)/i.test(policy) &&
				/;\s*r=0\s*(?:;|$)/i.test(policy),
		);
}

function quotaResetMs(headers: Headers): number | undefined {
	const resets = (headers.get('RateLimit') ?? '')
		.split(',')
		.flatMap((policy) => {
			if (!/;\s*r=0\s*(?:;|$)/i.test(policy)) return [];
			const seconds = /;\s*t=(\d+)\s*(?:;|$)/i.exec(policy)?.[1];
			return seconds === undefined ? [] : [Number(seconds) * 1000];
		});
	return resets.length ? Math.max(...resets) : undefined;
}

/**
 * A GET whose next-page token comes back in a response header (the
 * `headerCursor` routes, such as a `Next-Cursor` header). Core's `request()` returns the body or
 * one header, never both, so this sends the call with `fetch` and keeps the
 * header. Everything else matches `makeTheirstackRequest`: the same URL, API key
 * header and timeout, a 429 retried three times (Retry-After in seconds, else
 * 1, 2 and 4 s), and failures raised as the same scrubbed `ApiError`.
 */
export async function makeTheirstackHeaderPagedRequest(
	ctx: TheirstackCallContext,
	options: TheirstackRequest,
	header: string,
): Promise<TheirstackHeaderPage> {
	if (options.method !== 'GET' || options.body !== undefined) {
		throw new Error('Theirstack header paging is for GET routes only');
	}
	return requestWithHeaders(ctx, options, header);
}

async function requestWithHeaders(
	ctx: TheirstackCallContext,
	options: TheirstackRequest,
	header?: string,
): Promise<TheirstackHeaderPage> {
	if (!ctx.key) {
		throw new AuthMissingError('theirstack', 'api_key');
	}
	const base = baseUrlOf(ctx);
	const config = configFor(
		base,
		ctx.key,
		options.timeoutMs,
		options.rawPathValues,
	);
	const url = theirstackRequestUrl(base, options);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
	};
	const maxRetries = options.singleAttempt
		? 0
		: THEIRSTACK_RATE_LIMIT_CONFIG.maxRetries;
	const requestBody =
		options.body === undefined ? undefined : JSON.stringify(options.body);
	const headers = {
		...config.HEADERS,
		...(requestBody === undefined
			? {}
			: { 'Content-Type': 'application/json' }),
		...options.headers,
	};
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(url, {
			method: options.method,
			headers,
			body: requestBody,
			signal: AbortSignal.timeout(config.TIMEOUT),
		});
		const retryAfter =
			retryAfterMs(response.headers.get('retry-after')) ??
			(response.status === 429 ? quotaResetMs(response.headers) : undefined);
		if (
			response.status === 429 &&
			attempt <= maxRetries &&
			!dailyQuotaIsExhausted(response.headers)
		) {
			await response.body?.cancel().catch(() => undefined);
			await new Promise((done) =>
				setTimeout(
					done,
					retryAfter ??
						Math.min(
							THEIRSTACK_RATE_LIMIT_CONFIG.initialRetryDelay *
								THEIRSTACK_RATE_LIMIT_CONFIG.backoffMultiplier ** (attempt - 1),
							MAX_RETRY_DELAY_MS,
						),
				),
			);
			continue;
		}
		const text = response.ok
			? await response.text()
			: await response.text().catch(() => '');
		if (!response.ok) {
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
				base,
				ctx.key,
				options.sensitive,
			);
		}
		// `unknown` because the page body is validated by the operation's output schema.
		let body: unknown;
		if (text.trim().length > 0) {
			try {
				body = JSON.parse(text);
			} catch {
				// The body itself stays out of the message: it can hold page content.
				throw new Error('Theirstack answered with a body that is not JSON');
			}
		}
		return { body, header: header ? response.headers.get(header) : null };
	}
}
