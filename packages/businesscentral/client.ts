import { STATUS_CODES } from 'node:http';
import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * BusinessCentral's HTTP API (https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/api-reference/v2.0/). Every route takes an OAuth access token in
 * the `Authorization` header.
 */
export const BUSINESSCENTRAL_API_BASE =
	'https://api.businesscentral.dynamics.com/v2.0';

export const BUSINESSCENTRAL_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const BUSINESSCENTRAL_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type BusinessCentralCallContext = {
	key: string;
	options: { baseUrl?: string };
	tenantId?: string;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeBusinessCentralPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid BusinessCentral path value');
	}
	return encodeURIComponent(value);
}

export type BusinessCentralHttpMethod =
	| 'GET'
	| 'POST'
	| 'PUT'
	| 'PATCH'
	| 'DELETE';

export type BusinessCentralRequest = {
	method: BusinessCentralHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	nextLink?: string;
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

/** The API base: the plugin's `baseUrl` option (a self-hosted server or a proxy), else BusinessCentral's own. */
export function baseUrlOf(ctx: BusinessCentralCallContext): string {
	const configured =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.baseUrl?.trim()
			: undefined;
	if (!configured) return BUSINESSCENTRAL_API_BASE;
	const url = new URL(configured);
	if (/[?#]/.test(configured))
		throw new Error(
			'BusinessCentral baseUrl cannot contain a query or fragment',
		);
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'BusinessCentral baseUrl must be an https URL (plain http only for localhost)',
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
			rawPathValues?.has(value) ? value : encodeBusinessCentralPathValue(value),
		TIMEOUT: Math.ceil(timeoutMs ?? BUSINESSCENTRAL_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core retries a 429 three times, honouring `Retry-After` (seconds), with a backoff of 1, 2 and 4 seconds when the header is missing.
 */
export const BUSINESSCENTRAL_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
	},
};

function mediaTypeFor(options: BusinessCentralRequest): string | undefined {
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
 * Sends one BusinessCentral call through core's transport, which retries a 429 three
 * times (honouring Retry-After) and raises `ApiError` with the status.
 */
export async function makeBusinessCentralRequest(
	ctx: BusinessCentralCallContext,
	options: BusinessCentralRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('businesscentral', 'oauth_2');
	}
	const base = baseUrlOf(ctx);
	const config = configFor(
		base,
		ctx.key,
		options.timeoutMs,
		options.rawPathValues,
	);
	const next = options.nextLink
		? validateNextLink(
				base,
				options.path,
				options.pathParameters ?? {},
				options.nextLink,
			)
		: undefined;
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path + (next ?? ''),
		path: options.pathParameters,
		query: next === undefined ? options.query : undefined,
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	try {
		return await request<unknown>(config, requestOptions, {
			rateLimitConfig: options.singleAttempt
				? { ...BUSINESSCENTRAL_RATE_LIMIT_CONFIG, maxRetries: 0 }
				: BUSINESSCENTRAL_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) {
			throw withoutRequestData(error, ctx.key, base, options.sensitive, next);
		}
		throw error;
	}
}

function sameCollectionPath(actual: string, expected: string): boolean {
	const actualSegments = actual.split('/');
	const expectedSegments = expected.split('/');
	return (
		actualSegments.length === expectedSegments.length &&
		actualSegments.every(
			(segment, i) =>
				decodeURIComponent(segment) ===
				decodeURIComponent(expectedSegments[i] ?? ''),
		)
	);
}

function validateNextLink(
	base: string,
	route: string,
	parameters: Record<string, string>,
	link: string,
): string {
	try {
		const path = route.replace(/\{([^{}]+)\}/g, (_, key: string) =>
			encodeBusinessCentralPathValue(parameters[key] ?? ''),
		);
		const target = new URL(link, new URL(base + path));
		if (
			!target.username &&
			!target.password &&
			!target.hash &&
			target.search &&
			!/[{}]/.test(target.search) &&
			[base, BUSINESSCENTRAL_API_BASE].some((originBase) => {
				const expected = new URL(originBase + path);
				return (
					target.origin === expected.origin &&
					sameCollectionPath(target.pathname, expected.pathname)
				);
			})
		) {
			return target.search;
		}
	} catch {
		// Invalid URL or percent escaping.
	}
	throw new Error('nextLink must point to this Microsoft collection');
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. The service may echo request data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case BusinessCentral quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides BusinessCentral's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = BUSINESSCENTRAL_API_BASE,
	sensitive: readonly string[] = [],
	continuation?: string,
): ApiError {
	const bodySent = error.request.body;
	const clientState =
		bodySent &&
		typeof bodySent === 'object' &&
		'clientState' in bodySent &&
		typeof bodySent.clientState === 'string'
			? bodySent.clientState
			: undefined;
	const sent = [
		...(clientState ? [{ text: clientState, wholeWord: false }] : []),
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sensitive
			.filter((text) => text.length >= 2)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(error.request, continuation),
	].sort((a, b) => b.text.length - a.text.length);
	const scrubbed = scrubSent(withoutEchoedValues(error.body), sent);
	const body = safeODataError(scrubbed);
	const route = error.request.url.split('?')[0] ?? '';
	const statusText = STATUS_CODES[error.status] ?? '';
	const message = businesscentralErrorMessage(
		error.status,
		odataCode(body) ?? statusText,
		body,
	);
	return new ApiError(
		{
			...error.request,
			url: route,
			body: error.request.body === undefined ? undefined : REDACTED,
			formData: undefined,
			headers: undefined,
			path: redactedValues(error.request.path),
			query: redactedValues(error.request.query),
		},
		{
			url: routeUrl(error.url, route, base),
			ok: false,
			status: error.status,
			statusText,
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

// Business Central's AL errors can include stored record values in the message.
function safeODataError(body: unknown): unknown {
	if (typeof body !== 'object' || body === null || !('error' in body))
		return body;
	const error = body.error;
	if (typeof error !== 'object' || error === null) return body;
	const code = odataCode(body);
	if (!code) return undefined;
	if (
		'message' in error &&
		error.message === 'Bad Request - Error in query syntax'
	) {
		return { error: { code, message: error.message } };
	}
	return { error: { code } };
}

function odataCode(body: unknown): string | undefined {
	if (typeof body !== 'object' || body === null || !('error' in body))
		return undefined;
	const error = body.error;
	if (typeof error !== 'object' || error === null || !('code' in error))
		return undefined;
	return typeof error.code === 'string' &&
		/^[A-Za-z][A-Za-z0-9_.-]{0,79}$/.test(error.code)
		? error.code
		: undefined;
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
 * The reason in a BusinessCentral error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function businesscentralErrorMessage(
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
	const text = `BusinessCentral ${status}: ${reason || statusText || 'request failed'}`;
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
 * Any of them can be user data (a memory, a name), so length doesn't exempt
 * one; short ones are matched as whole words, so they can't take out letters
 * or digits inside other words.
 */
function sentStrings(
	request: ApiError['request'],
	continuation?: string,
): SentString[] {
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
	visit(request.headers, 0, true);
	const queryStart = request.url.indexOf('?');
	const continuationQuery =
		continuation ??
		(queryStart === -1 ? undefined : request.url.slice(queryStart));
	if (continuationQuery) {
		for (const part of continuationQuery.slice(1).split('&')) {
			const equals = part.indexOf('=');
			if (equals !== -1) visit(part.slice(equals + 1), 0, true);
		}
		for (const value of new URLSearchParams(continuationQuery).values())
			visit(value, 0, true);
	}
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
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (typeof value === 'string') return scrubText(value, sent);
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

const MAX_ERROR_TEXT_LENGTH = 4096;

const EMAIL_ADDRESS =
	/[A-Z0-9.!#$%&'*+\/=?^_`{|}~-]+(@[A-Z0-9](?:[A-Z0-9.-]*[A-Z0-9])?\.[A-Z]{2,})?/gi;

function scrubText(value: string, sent: SentString[]): string {
	if (value.length > MAX_ERROR_TEXT_LENGTH) return REDACTED;
	// Match against the original string so redacting a sent domain or name
	// cannot break an overlapping email-address match.
	const spans: Array<{ start: number; end: number }> = [];
	const collect = (pattern: RegExp) => {
		for (const match of value.matchAll(pattern)) {
			const start = match.index;
			spans.push({ start, end: start + match[0].length });
		}
	};
	// Consume non-email runs too, so matching resumes after an address.
	for (const match of value.matchAll(EMAIL_ADDRESS)) {
		if (match[1])
			spans.push({ start: match.index, end: match.index + match[0].length });
	}
	for (const item of sent) {
		if (item.text.length > value.length) continue;
		const literal = escapeRegExp(item.text);
		try {
			collect(
				item.wholeWord
					? new RegExp(`(?<![A-Za-z0-9])${literal}(?![A-Za-z0-9])`, 'g')
					: new RegExp(literal, 'gi'),
			);
		} catch {
			// A caller string can exceed the regex engine's pattern limit.
			return REDACTED;
		}
	}
	spans.sort((a, b) => a.start - b.start);
	let output = '';
	let cursor = 0;
	for (const span of spans) {
		if (span.start >= cursor)
			output += value.slice(cursor, span.start) + REDACTED;
		cursor = Math.max(cursor, span.end);
	}
	return output + value.slice(cursor);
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
 * `<base>/things/abc?limit=5` → `<base>/things/{id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = BUSINESSCENTRAL_API_BASE,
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

/** A page from a route that sends its next-page token in a response header. */
export type BusinessCentralHeaderPage = {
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
export function businesscentralRequestUrl(
	base: string,
	options: BusinessCentralRequest,
): string {
	const path = options.path.replace(/\{([^}]+)\}/g, (match, name: string) => {
		const value = options.pathParameters?.[name];
		if (value === undefined) return match;
		return options.rawPathValues?.has(value)
			? value
			: encodeBusinessCentralPathValue(value);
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
	const seconds = Number.parseInt(value, 10);
	// An explicit wait is kept as sent, as core does; only the fallback is capped.
	return Number.isNaN(seconds) ? undefined : Math.max(seconds, 0) * 1000;
}

/**
 * A GET whose next-page token comes back in a response header (the
 * `headerCursor` routes, such as a `Next-Cursor` header). Core's `request()` returns the body or
 * one header, never both, so this sends the call with `fetch` and keeps the
 * header. Everything else matches `makeBusinessCentralRequest`: the same URL, API key
 * header and timeout, a 429 retried three times (Retry-After in seconds, else
 * 1, 2 and 4 s), and failures raised as the same scrubbed `ApiError`.
 */
export async function makeBusinessCentralHeaderPagedRequest(
	ctx: BusinessCentralCallContext,
	options: BusinessCentralRequest,
	header: string,
): Promise<BusinessCentralHeaderPage> {
	if (!ctx.key) {
		throw new AuthMissingError('businesscentral', 'oauth_2');
	}
	if (options.method !== 'GET' || options.body !== undefined) {
		throw new Error('BusinessCentral header paging is for GET routes only');
	}
	const base = baseUrlOf(ctx);
	const config = configFor(
		base,
		ctx.key,
		options.timeoutMs,
		options.rawPathValues,
	);
	const url = businesscentralRequestUrl(base, options);
	const next = options.nextLink
		? validateNextLink(
				base,
				options.path,
				options.pathParameters ?? {},
				options.nextLink,
			)
		: undefined;
	const requestOptions: ApiRequestOptions = {
		method: 'GET',
		url: options.path + (next ?? ''),
		path: options.pathParameters,
		query: next === undefined ? options.query : undefined,
		headers: options.headers,
	};
	const maxRetries = options.singleAttempt
		? 0
		: BUSINESSCENTRAL_RATE_LIMIT_CONFIG.maxRetries;
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(url, {
			method: 'GET',
			headers: { ...config.HEADERS, ...options.headers },
			signal: AbortSignal.timeout(config.TIMEOUT),
		});
		const retryAfter = retryAfterMs(response.headers.get('retry-after'));
		if (response.status === 429 && attempt <= maxRetries) {
			await response.body?.cancel().catch(() => undefined);
			await new Promise((done) =>
				setTimeout(
					done,
					retryAfter ??
						Math.min(
							BUSINESSCENTRAL_RATE_LIMIT_CONFIG.initialRetryDelay *
								BUSINESSCENTRAL_RATE_LIMIT_CONFIG.backoffMultiplier **
									(attempt - 1),
							MAX_RETRY_DELAY_MS,
						),
				),
			);
			continue;
		}
		const text = await response.text();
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
				ctx.key,
				base,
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
				throw new Error(
					'BusinessCentral answered with a body that is not JSON',
				);
			}
		}
		return { body, header: response.headers.get(header) };
	}
}
