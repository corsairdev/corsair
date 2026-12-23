import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * ConvertAPI's HTTP API (https://www.convertapi.com/docs). Every route takes the account's API key in
 * the `Authorization` header.
 */
export const CONVERTAPI_API_BASE = 'https://v2.convertapi.com';

export const CONVERTAPI_DEFAULT_TIMEOUT_MS = 60_000;

/**
 * Largest file the upload routes send: the biggest any ConvertAPI plan takes
 * (Business, 1 GB files: https://www.convertapi.com/llms.txt, "Pricing
 * Overview"). A smaller plan's own limit is ConvertAPI's to enforce.
 */
export const CONVERTAPI_UPLOAD_MAX_BYTES = 1024 * 1024 * 1024;

/**
 * Largest download returned inline when no host keeps files: 100 MB, whose
 * base64 (about 140 million characters) stays far under the runtime's
 * string limit (2^29 - 24 characters on 64-bit Node, about 400 MB of
 * bytes). A larger file comes back with `contentOmitted: 'over_limit'`.
 */
export const CONVERTAPI_INLINE_MAX_BYTES = 100 * 1024 * 1024;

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
export type ConvertapiCallContext = {
	key: string;
	tenantId?: string;
	options: { baseUrl?: string; region?: string };
	keys?: { get_region?: () => Promise<string | null | undefined> };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeConvertapiPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid ConvertAPI path value');
	}
	return encodeURIComponent(value);
}

export type ConvertapiHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type ConvertapiRequest = {
	method: ConvertapiHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value or a multipart form. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	timeoutMs?: number;
	/**
	 * Caller strings that aren't values the transport can see: map keys
	 * (metadata keys) and file names. Scrubbed from error bodies like the
	 * values sent.
	 */
	sensitive?: string[];
};

/** The API base: the plugin's `baseUrl` option (a proxy), else ConvertAPI's own. */
export function baseUrlOf(ctx: ConvertapiCallContext): string {
	const configured =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.baseUrl?.trim()
			: undefined;
	if (!configured) return CONVERTAPI_API_BASE;
	const url = new URL(configured);
	if (
		url.username ||
		url.password ||
		url.href.includes('?') ||
		url.href.includes('#')
	) {
		throw new Error(
			'ConvertAPI baseUrl cannot include credentials, a query or a fragment',
		);
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'ConvertAPI baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	return configured.replace(/\/+$/, '');
}

/**
 * ConvertAPI's data centers (https://www.convertapi.com/docs/servers-location),
 * each at `<region>-v2.convertapi.com`. Without a region, v2.convertapi.com
 * routes each request to the nearest one.
 */
export const CONVERTAPI_REGIONS = [
	'eu',
	'uk',
	'us',
	'ca',
	'as',
	'jp',
	'au',
] as const;

export type ConvertapiRegion = (typeof CONVERTAPI_REGIONS)[number];

/** The host of a region; an empty region is the world-wide host. */
export function regionalBase(region: string): string {
	const name = region.trim().toLowerCase();
	if (name === '') return CONVERTAPI_API_BASE;
	if (!(CONVERTAPI_REGIONS as readonly string[]).includes(name)) {
		throw new Error(
			`ConvertAPI region must be one of ${CONVERTAPI_REGIONS.join(', ')}, or empty for the nearest data center`,
		);
	}
	return `https://${name}-v2.convertapi.com`;
}

/**
 * The API base for a call. The default tenant takes the plugin's `baseUrl`
 * (a proxy), then its `region` option. Every tenant then uses the `region`
 * stored with its connected account, so the plugin options never override a
 * named tenant's stored region.
 */
export async function resolveConvertapiBase(
	ctx: ConvertapiCallContext,
): Promise<string> {
	if ((ctx.tenantId ?? 'default') === 'default') {
		if (ctx.options.baseUrl?.trim()) return baseUrlOf(ctx);
		if (ctx.options.region) return regionalBase(ctx.options.region);
	}
	const getRegion = ctx.keys?.get_region;
	const stored = getRegion
		? await tryGetStoredKey(() => getRegion())
		: undefined;
	return regionalBase(stored ?? '');
}

function configFor(base: string, key: string, timeoutMs?: number) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeConvertapiPathValue,
		TIMEOUT: Math.ceil(timeoutMs ?? CONVERTAPI_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * ConvertAPI answers 503 when every concurrent conversion the plan allows is
 * busy (Developer 1, Startup 2, Growth 3, Business 4) or a converter is at
 * capacity. Nothing ran and nothing was charged, and its docs ask for retries
 * after 5, 10 and 15 seconds (https://www.convertapi.com/llms.txt, "Throttle
 * and Fallback"). Such a 503 carries ConvertAPI's capacity code (`Code` 503
 * or 5032) and is retried like a 429, three times: after `Retry-After`
 * (seconds) when ConvertAPI sends it, else after 5, 10 and 20 seconds. Any
 * other 503 (a proxy, a gateway) can follow a conversion that already ran, so
 * it is not retried.
 */
export const CONVERTAPI_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 5000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
	isRateLimitError: (status, body) => status === 503 && isCapacityCode(body),
};

/** ConvertAPI's capacity codes in an error body: no conversion ran. */
// `unknown` because the error body is untrusted provider JSON.
export function isCapacityCode(body: unknown): boolean {
	if (typeof body !== 'object' || body === null) return false;
	const code = (body as Record<string, unknown>).Code;
	return code === 503 || code === 5032 || code === '503' || code === '5032';
}

function mediaTypeFor(options: ConvertapiRequest): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	if (typeof FormData !== 'undefined' && body instanceof FormData) {
		return undefined;
	}
	return 'application/json';
}

/**
 * Sends one ConvertAPI call through core's transport, which retries a 429 or a
 * capacity 503 three times (honouring Retry-After) and raises `ApiError` with the status.
 */
export async function makeConvertapiRequest(
	ctx: ConvertapiCallContext,
	options: ConvertapiRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('convertapi', 'api_key');
	}
	const base = await resolveConvertapiBase(ctx);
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
		const rateLimit = CONVERTAPI_RATE_LIMIT_CONFIG;
		return await withCappedRateLimitWaits(
			() =>
				request<unknown>(config, requestOptions, {
					rateLimitConfig: { ...rateLimit, maxRetries: 0 },
				}),
			rateLimit,
		);
	} catch (error) {
		if (error instanceof ApiError) {
			throw withoutRequestData(error, ctx.key, base, options.sensitive);
		}
		throw error;
	}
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
 * Core keeps the sent body on `ApiError.request`. ConvertAPI requests can include customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case ConvertAPI quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides ConvertAPI's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = CONVERTAPI_API_BASE,
	sensitive: readonly string[] = [],
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sensitive
			.filter((text) => text.length >= 2)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubContacts(scrubSent(withoutEchoedValues(error.body), sent));
	// A proxy can send its own reason phrase: it is scrubbed like the body.
	const scrubbedStatus = scrubContacts(scrubSent(error.statusText, sent));
	const statusText = typeof scrubbedStatus === 'string' ? scrubbedStatus : '';
	const message = convertapiErrorMessage(error.status, statusText, body);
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
					? pathOf(entry.loc.filter((part) => part !== 'body'))
					: typeof entry.path === 'string'
						? entry.path
						: Array.isArray(entry.path)
							? pathOf(entry.path)
							: undefined;
				return text && where ? `${where}: ${text}` : text;
			})
			.filter((part): part is string => typeof part === 'string')
			.slice(0, 5);
		return parts.length > 0 ? parts.join('; ') : undefined;
	}
	return undefined;
}

/** A validation entry's location from string and number segments; any other segment drops it. */
// `unknown` because the location is untrusted provider JSON.
function pathOf(parts: unknown[]): string | undefined {
	return parts.every(
		(part) => typeof part === 'string' || typeof part === 'number',
	)
		? parts.join('.')
		: undefined;
}

/**
 * The reason in a ConvertAPI error body. ConvertAPI documents `{Code, Message}`
 * (https://www.convertapi.com/docs/response-codes), and a parameter error adds
 * `InvalidParameters` (parameter name to messages), which its own client
 * libraries print: `ConvertAPI 400: Parameter validation error. (code 4000)
 * PageRange: ...`. The code goes in the message because ConvertAPI says to
 * match on it, not on the text. Otherwise `message`, `error`, `detail` or
 * `errors`; a bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function convertapiErrorMessage(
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
		convertapiReason(fields) ??
		textOf(fields.message) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `ConvertAPI ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/** `Message (code 4000) Name: problem; Other: problem` from a ConvertAPI error body. */
// `unknown` because the body's fields are untrusted provider JSON.
function convertapiReason(fields: Record<string, unknown>): string | undefined {
	const message = textOf(fields.Message);
	const code =
		typeof fields.Code === 'number' || typeof fields.Code === 'string'
			? String(fields.Code)
			: undefined;
	const invalid = fields.InvalidParameters;
	const problems =
		typeof invalid === 'object' && invalid !== null && !Array.isArray(invalid)
			? Object.entries(invalid)
					.map(([name, value]) => {
						const text = Array.isArray(value)
							? value.filter((item) => typeof item === 'string').join(' ')
							: textOf(value);
						return text ? `${name}: ${text}` : undefined;
					})
					.filter((part): part is string => part !== undefined)
					.slice(0, 5)
			: [];
	if (!message && !code && problems.length === 0) return undefined;
	return [
		message,
		code ? `(code ${code})` : undefined,
		problems.length > 0 ? problems.join('; ') : undefined,
	]
		.filter((part): part is string => part !== undefined)
		.join(' ');
}

/** Strings shorter than this are matched as whole words only... */
const WHOLE_WORD_BELOW = 6;
/**
 * ...and one-character strings are left alone, unless they sit under a key
 * like these (a password, a token, a code, a phone number, an auth header
 * value, cookies), where every
 * length counts.
 */
const SECRET_KEY =
	/pass|secret|token|credential|key$|otp|code$|phone|number|email|address|to$|from$|headervalue|cookie/i;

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
			// Text fields (a URL, a File ID, a password) and file names; file
			// contents are never read. A part named like a secret counts at any
			// length; `true` and `false` are flags, not caller data.
			value.forEach((entry, name) => {
				const named = secret || SECRET_KEY.test(name);
				if (typeof entry === 'string') {
					if (!named && (entry === 'true' || entry === 'false')) return;
					visit(entry, depth + 1, named);
				} else if (typeof File !== 'undefined' && entry instanceof File) {
					visit(entry.name, depth + 1, named);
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
		let renamed = 0;
		for (const [key, inner] of Object.entries(value)) {
			// A key can be caller data too (a field error keyed by an email).
			const name = scrubSent(key, sent, depth + 1) as string;
			result[
				name === key ? key : replacementKey(result, value, () => renamed++)
			] = scrubSent(inner, sent, depth + 1);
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
 * `<base>/d/abc?limit=5` → `<base>/d/{fileId}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = CONVERTAPI_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/d/abc?query=…` → `https://…/d/abc?[REDACTED]`. */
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
