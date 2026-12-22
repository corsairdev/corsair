import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { CloudflareAuthOptions, CloudflareStoredKeys } from './auth';
import { resolveCloudflareTarget } from './auth';

/**
 * Cloudflare's HTTP API (https://developers.cloudflare.com/api/). Every route takes an API token (user or account token) or an OAuth access token as a bearer token. The API base and the
 * credential headers come from `resolveCloudflareTarget` (auth.ts).
 */

export const CLOUDFLARE_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const CLOUDFLARE_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type CloudflareCallContext = {
	key: string;
	options: CloudflareAuthOptions;
	keys?: CloudflareStoredKeys;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeCloudflarePathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Cloudflare path value');
	}
	return encodeURIComponent(value);
}

export type CloudflareHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type CloudflareRequest = {
	method: CloudflareHttpMethod;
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
	/** The API host this route lives on (a K2 stream host); the v4 API otherwise. */
	host?: string;
	/** A token this route takes instead of the account's (a Pages upload JWT). */
	authToken?: string;
	/**
	 * The body is raw text (SQL, NDJSON) the scrubber can't read: an error
	 * keeps its status and Cloudflare's codes, never the provider's free text,
	 * which can quote the query back.
	 */
	opaqueBody?: boolean;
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

function configFor(
	base: string,
	authHeaders: Record<string, string>,
	timeoutMs?: number,
	rawPathValues?: Set<string>,
) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: (value: string) =>
			rawPathValues?.has(value) ? value : encodeCloudflarePathValue(value),
		TIMEOUT: Math.ceil(timeoutMs ?? CLOUDFLARE_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			...authHeaders,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core retries a 429 three times, honouring `Retry-After` (seconds or an
 * HTTP date), with a backoff of 1, 2 and 4 seconds when the header is missing.
 */
export const CLOUDFLARE_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
		remaining: 'x-ratelimit-remaining',
		limit: 'x-ratelimit-limit',
		resetTime: 'x-ratelimit-reset',
	},
};

function mediaTypeFor(options: CloudflareRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	if (typeof FormData !== 'undefined' && body instanceof FormData) {
		return undefined;
	}
	// A Blob carries its own type, which core sends as the Content-Type.
	if (typeof Blob !== 'undefined' && body instanceof Blob) {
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
 * Sends one Cloudflare call through core's transport, which retries a 429 three
 * times (honouring Retry-After) and raises `ApiError` with the status.
 */
export async function makeCloudflareRequest(
	ctx: CloudflareCallContext,
	options: CloudflareRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('cloudflare', 'api_key');
	}
	const target = await resolveCloudflareTarget(
		ctx,
		options.host,
		options.authToken,
	);
	const base = target.base;
	const config = configFor(
		base,
		target.headers,
		options.timeoutMs,
		options.rawPathValues,
	);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: { ...options.query, ...target.query },
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	try {
		return await request<unknown>(config, requestOptions, {
			rateLimitConfig: options.singleAttempt
				? { ...CLOUDFLARE_RATE_LIMIT_CONFIG, maxRetries: 0 }
				: CLOUDFLARE_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) {
			const clean = withoutRequestData(error, ctx.key, base, [
				...(options.sensitive ?? []),
				...target.secrets,
			]);
			throw options.opaqueBody ? withoutProviderText(clean) : clean;
		}
		throw error;
	}
}

/**
 * The error with Cloudflare's free text dropped: status, retry fields and the
 * numeric error codes stay. For calls whose raw body the scrubber can't read.
 */
export function withoutProviderText(error: ApiError): ApiError {
	// `unknown` because the body is the already rebuilt provider JSON.
	const errors = (error.body as { errors?: unknown })?.errors;
	const codes = Array.isArray(errors)
		? errors
				.map((entry) => (entry as { code?: unknown })?.code)
				.filter(
					(code): code is number | string =>
						typeof code === 'number' ||
						(typeof code === 'string' && /^\d{1,8}$/.test(code)),
				)
				.slice(0, 5)
		: [];
	const message = `Cloudflare ${error.status}: ${
		codes.length > 0
			? codes.map((code) => `[${code}]`).join(' ')
			: error.statusText || 'request failed'
	} (details withheld: they can quote the raw request body)`;
	return new ApiError(
		error.request,
		{
			url: error.url,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: { errors: codes.map((code) => ({ code })) },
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

/**
 * A call whose answer is in response headers (Stream's TUS upload URL in
 * `Location`). Core's `request()` returns the body only, so this sends the
 * call with `fetch`: same URL, auth, timeout and scrubbed `ApiError` as
 * `makeCloudflareRequest`, one attempt (a create is not replayed).
 */
export async function makeCloudflareHeaderRequest(
	ctx: CloudflareCallContext,
	options: CloudflareRequest,
	names: readonly string[],
): Promise<{ body: unknown; headers: Record<string, string | null> }> {
	if (!ctx.key) {
		throw new AuthMissingError('cloudflare', 'api_key');
	}
	if (options.body !== undefined) {
		throw new Error('Cloudflare header calls send no body');
	}
	const target = await resolveCloudflareTarget(
		ctx,
		options.host,
		options.authToken,
	);
	const config = configFor(
		target.base,
		target.headers,
		options.timeoutMs,
		options.rawPathValues,
	);
	const url = cloudflareRequestUrl(target.base, {
		...options,
		query: { ...options.query, ...target.query },
	});
	const response = await fetch(url, {
		method: options.method,
		headers: { ...config.HEADERS, ...options.headers },
		signal: AbortSignal.timeout(config.TIMEOUT),
	});
	const text = await response.text();
	// `unknown` because the body is untrusted provider JSON or text.
	let body: unknown = text.trim().length === 0 ? undefined : text;
	try {
		if (typeof body === 'string') body = JSON.parse(body);
	} catch {
		// Not JSON: kept as text.
	}
	if (!response.ok) {
		throw withoutRequestData(
			new ApiError(
				{
					method: options.method,
					url: options.path,
					path: options.pathParameters,
					query: options.query,
				},
				{
					url,
					ok: false,
					status: response.status,
					statusText: response.statusText,
					body,
				},
				response.statusText || `HTTP ${response.status}`,
				retryAfterMs(response.headers.get('retry-after')),
			),
			ctx.key,
			target.base,
			[...(options.sensitive ?? []), ...target.secrets],
		);
	}
	return {
		body,
		headers: Object.fromEntries(
			names.map((name) => [name, response.headers.get(name)]),
		),
	};
}

/** `Retry-After` in seconds, as core's transport reads it, kept on the error. */
function retryAfterMs(
	value: string | null,
): { retryAfter?: number } | undefined {
	const seconds = value === null ? Number.NaN : Number.parseInt(value, 10);
	return Number.isNaN(seconds) ? undefined : { retryAfter: seconds * 1000 };
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. A Cloudflare body can hold DNS records, Worker source and secrets, tokens, certificates and private keys, and customer data in KV, R2 and D1, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Cloudflare quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Cloudflare's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key: string | undefined,
	base: string,
	sensitive: readonly string[] = [],
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sensitive
			.filter((text) => text.length >= 2)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(unwrapped(error.body)), sent);
	const message = cloudflareErrorMessage(error.status, error.statusText, body);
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
		return (
			textOf(inner.message) ??
			textOf(inner.Message) ??
			textOf(inner.msg) ??
			textOf(inner.detail)
		);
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
 * The reason in a Cloudflare error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function cloudflareErrorMessage(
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
		cloudflareErrorsText(fields.errors) ??
		textOf(fields.message) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details) ??
		textOf(fields.Message);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `Cloudflare ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/**
 * Cloudflare's `errors: [{ code, message, error_chain? }]` as `[code] message`,
 * up to five, joined with `; `. Undefined when the list has no message.
 */
// `unknown` because the list is untrusted provider JSON.
export function cloudflareErrorsText(errors: unknown): string | undefined {
	if (!Array.isArray(errors)) return undefined;
	const parts = errors
		.map((entry) => {
			if (typeof entry === 'string') return entry;
			if (typeof entry !== 'object' || entry === null) return undefined;
			// `unknown` because each entry's fields are narrowed one by one.
			const item = entry as Record<string, unknown>;
			const message = textOf(item.message);
			if (!message) return undefined;
			const code =
				typeof item.code === 'number' || typeof item.code === 'string'
					? `[${String(item.code)}] `
					: '';
			const chain = Array.isArray(item.error_chain)
				? cloudflareErrorsText(item.error_chain)
				: undefined;
			return `${code}${message}${chain ? ` (${chain})` : ''}`;
		})
		.filter((part): part is string => typeof part === 'string')
		.slice(0, 5);
	return parts.length > 0 ? parts.join('; ') : undefined;
}

/**
 * A 2xx body that is Cloudflare's failure envelope, `{ success: false,
 * errors: [...] }`. Cloudflare sends these with an error status almost
 * always; the few that come back 2xx are failures all the same.
 */
// `unknown` because the body is untrusted provider JSON.
export function isCloudflareFailure(body: unknown): boolean {
	return (
		typeof body === 'object' &&
		body !== null &&
		!Array.isArray(body) &&
		(body as Record<string, unknown>).success === false
	);
}

/**
 * The error for a 2xx failure envelope: a core `ApiError` (status 200, so no
 * handler retries it, or 404 when the errors say a record is missing) rebuilt
 * like any other, without the request data and with Cloudflare's codes and
 * messages as its message.
 */
export async function cloudflareEnvelopeError(
	ctx: CloudflareCallContext,
	options: CloudflareRequest,
	// `unknown` because the body is untrusted provider JSON.
	body: unknown,
): Promise<ApiError> {
	const target = await resolveCloudflareTarget(
		ctx,
		options.host,
		options.authToken,
	);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		body: options.body,
	};
	// "could not find entrypoint ruleset" (code 10003) and the like are a
	// missing record: a 404, so the not-found handler and callers treat it so.
	const missing = /could not find|not found|does not exist/i.test(
		cloudflareErrorsText((body as { errors?: unknown })?.errors) ?? '',
	);
	return withoutRequestData(
		new ApiError(
			requestOptions,
			{
				url: cloudflareRequestUrl(target.base, options),
				ok: false,
				status: missing ? 404 : 200,
				statusText: missing ? 'Not Found' : 'OK',
				body,
			},
			'Cloudflare answered success: false',
		),
		ctx.key,
		target.base,
		[...(options.sensitive ?? []), ...target.secrets],
	);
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

/** Body fields that carry env-file text (`envContents`, a secret file's `contents`). */
const ENV_TEXT_KEY = /^(envContents|contents)$/;

/** The non-empty lines of env-file text and the value after each `KEY=`. */
export function envTextParts(text: string): string[] {
	const parts: string[] = [];
	for (const raw of text.split(/\r?\n/)) {
		const line = raw.trim();
		if (!line || line.startsWith('#')) continue;
		parts.push(line);
		const equals = line.indexOf('=');
		if (equals > 0) {
			const value = line
				.slice(equals + 1)
				.trim()
				.replace(/^(['"])(.*)\1$/, '$2');
			if (value) parts.push(value);
		}
	}
	return parts;
}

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
				// Env-file text (`KEY=value` lines): an error can quote one value
				// back, so each line and each value counts as sent on its own.
				if (ENV_TEXT_KEY.test(key) && typeof inner === 'string') {
					for (const part of envTextParts(inner)) visit(part, depth + 1, true);
				}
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
 * `<base>/things/abc?limit=5` → `<base>/things/{id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string,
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

/**
 * Some .NET services send an error inside a collection wrapper,
 * `{ count: 1, value: { Message } }`. The wrapper goes before echoed values
 * are dropped, or the reason would go with it.
 */
// `unknown` because the error body is untrusted provider JSON.
function unwrapped(body: unknown): unknown {
	if (typeof body !== 'object' || body === null || Array.isArray(body)) {
		return body;
	}
	const fields = body as Record<string, unknown>;
	const inner = fields.value;
	return typeof fields.count === 'number' &&
		typeof inner === 'object' &&
		inner !== null &&
		!Array.isArray(inner)
		? inner
		: body;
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

/**
 * The URL core's `request()` builds for the same options: path values through
 * the same encoder, lists as repeated keys, maps as `name[key]=value`.
 */
export function cloudflareRequestUrl(
	base: string,
	options: CloudflareRequest,
): string {
	// `[^{}]`, not `[^}]`: a placeholder can't contain `{`, so a route of many
	// `{` without a `}` is scanned once instead of once per `{` (CodeQL ReDoS).
	const path = options.path.replace(/\{([^{}]+)\}/g, (match, name: string) => {
		const value = options.pathParameters?.[name];
		if (value === undefined) return match;
		return options.rawPathValues?.has(value)
			? value
			: encodeCloudflarePathValue(value);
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
