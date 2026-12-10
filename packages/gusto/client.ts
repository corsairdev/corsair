import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { gustoApiBase, gustoEnvironmentOf } from './auth';

/**
 * Gusto's App Integrations API (https://docs.gusto.com/app-integrations/).
 * Every route takes the connected company's OAuth access token as a Bearer
 * token. Production is api.gusto.com; apps in Gusto's demo environment use
 * api.gusto-demo.com (`environment: 'demo'`).
 */
export const GUSTO_API_BASE = 'https://api.gusto.com';

/** The API version every request is pinned to (`X-Gusto-API-Version`). */
export const GUSTO_API_VERSION = '2026-12-01';

export const GUSTO_DEFAULT_TIMEOUT_MS = 60_000;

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
export type GustoCallContext = {
	key: string;
	tenantId?: string;
	options: { environment?: string };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeGustoPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Gusto path value');
	}
	return encodeURIComponent(value);
}

export type GustoHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type GustoRequest = {
	method: GustoHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	/** A JSON value. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	/** Enum values and field names the caller sent: left in error bodies, so the vendor's reason survives (Y49). */
	plain?: readonly string[];
};

/**
 * The API base of the app's environment (the plugin's `environment` option),
 * the same for every tenant.
 */
export function baseUrlOf(ctx: GustoCallContext): string {
	return gustoApiBase(gustoEnvironmentOf(ctx.options));
}

function configFor(base: string, key: string) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeGustoPathValue,
		TIMEOUT: GUSTO_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json',
			'X-Gusto-API-Version': GUSTO_API_VERSION,
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Gusto allows 200 requests a minute per access token, counted over a rolling
 * 60-second window, and answers 429 until the window has room
 * (docs.gusto.com/app-integrations/docs/rate-limits); it documents no
 * Retry-After or rate-limit headers. A Retry-After is still honoured if one
 * is sent.
 *
 * Core sleeps any `Retry-After` in full, however long (an hourly or daily
 * reset), so it sends each request once (`maxRetries: 0`) and
 * `makeGustoRequest` retries a 429 itself: up to three times, after
 * `Retry-After` (seconds) or 1, 2 and 4 seconds, and never when the wait would
 * pass a minute. That 429 reaches the caller at once with its `retryAfter`.
 */
export const GUSTO_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
	},
};

/** How many times a 429 is retried. */
export const GUSTO_MAX_RETRIES = 3;

/** The longest wait before a retry; a longer `Retry-After` fails at once. */
export const GUSTO_MAX_RETRY_WAIT_MS = 60_000;

/** The longest the 429 waits of one call may add up to (Y64). */
export const GUSTO_MAX_TOTAL_RETRY_WAIT_MS = 60_000;

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: not a 429, out of retries, a wait past a minute.
 */
export function gustoRetryWaitMs(
	error: ApiError,
	attempt: number,
	waited = 0,
): number | undefined {
	if (error.status !== 429 || attempt > GUSTO_MAX_RETRIES) return undefined;
	const wait = error.retryAfter ?? 1000 * 2 ** (attempt - 1);
	return wait > GUSTO_MAX_RETRY_WAIT_MS ||
		waited + wait > GUSTO_MAX_TOTAL_RETRY_WAIT_MS
		? undefined
		: wait;
}

function mediaTypeFor(options: GustoRequest): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

/**
 * Sends one Gusto call through core's transport; retries a 429 as
 * `gustoRetryWaitMs` allows and raises `ApiError` with the status.
 */
export async function makeGustoRequest(
	ctx: GustoCallContext,
	options: GustoRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('gusto', 'oauth_2');
	}
	const base = baseUrlOf(ctx);
	const config = configFor(base, ctx.key);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		try {
			return await request<unknown>(config, requestOptions, {
				rateLimitConfig: GUSTO_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			const wait =
				error instanceof ApiError
					? gustoRetryWaitMs(error, attempt, waited)
					: undefined;
			if (wait !== undefined) {
				await new Promise((done) => setTimeout(done, wait));
				waited += wait;
				continue;
			}
			if (error instanceof ApiError) {
				throw withoutRequestData(error, ctx.key, base, options.plain);
			}
			throw error;
		}
	}
}

/**
 * Gusto's paging headers (docs.gusto.com/app-integrations/docs/pagination):
 * `X-Page`, `X-Per-Page`, `X-Total-Count` and `X-Total-Pages`, each null when
 * Gusto sends none (it sends them when `page` or `per` is set).
 */
export type GustoPageInfo = {
	page: number | null;
	per_page: number | null;
	total_count: number | null;
	total_pages: number | null;
};

function headerCount(headers: Headers, name: string): number | null {
	const value = headers.get(name)?.trim();
	return value && /^\d{1,15}$/.test(value) ? Number(value) : null;
}

/** The URL core's `request()` builds: the same path encoder, lists as repeated keys, maps as `name[key]`. */
export function gustoRequestUrl(base: string, options: GustoRequest): string {
	const path = options.path.replace(/\{([^}]+)\}/g, (match, name: string) => {
		const value = options.pathParameters?.[name];
		return value === undefined ? match : encodeGustoPathValue(value);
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

/** Core's Retry-After rule: seconds, or an HTTP date (asctime has no zone and is UTC). */
export function gustoRetryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	const text = value.trim();
	if (/^\d+$/.test(text)) return Number(text) * 1000;
	if (!/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)/.test(text)) return undefined;
	const date = Date.parse(text.includes(',') ? text : `${text} GMT`);
	return Number.isNaN(date) ? undefined : Math.max(0, date - Date.now());
}

/**
 * A call on a route that pages (`page` and `per`). Gusto sends the page's
 * totals only in response headers, and core's `request()` returns the body or
 * one header, never both, so this sends the call with `fetch` and keeps them.
 * Everything else matches `makeGustoRequest`: the same URL, headers, JSON
 * body and timeout, the same 429 retries (`gustoRetryWaitMs`), and failures
 * raised as the same scrubbed `ApiError`.
 */
export async function makeGustoPagedRequest(
	ctx: GustoCallContext,
	options: GustoRequest,
	// `unknown` because the page body is validated by the operation's output schema.
): Promise<{ body: unknown; paging: GustoPageInfo }> {
	if (!ctx.key) {
		throw new AuthMissingError('gusto', 'oauth_2');
	}
	const base = baseUrlOf(ctx);
	const config = configFor(base, ctx.key);
	const url = gustoRequestUrl(base, options);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		body: options.body,
		mediaType: mediaTypeFor(options),
	};
	const headers: Record<string, string> = { ...config.HEADERS };
	if (options.body !== undefined) headers['Content-Type'] = 'application/json';
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(url, {
			method: options.method,
			headers,
			body:
				options.body === undefined ? undefined : JSON.stringify(options.body),
			signal: AbortSignal.timeout(config.TIMEOUT),
		});
		const text = await response.text();
		if (!response.ok) {
			// `unknown` because an error body is untrusted provider JSON or text.
			let errorBody: unknown = text.length === 0 ? undefined : text;
			try {
				errorBody = JSON.parse(text);
			} catch {
				// Not JSON: keep the text.
			}
			const retryAfter = gustoRetryAfterMs(response.headers.get('retry-after'));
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
			const wait = gustoRetryWaitMs(error, attempt, waited);
			if (wait !== undefined) {
				await new Promise((done) => setTimeout(done, wait));
				waited += wait;
				continue;
			}
			throw withoutRequestData(error, ctx.key, base, options.plain);
		}
		// `unknown` because the body is untrusted provider JSON (or text) until parsed.
		let body: unknown;
		if (text.length > 0) {
			try {
				body = JSON.parse(text);
			} catch {
				body = text;
			}
		}
		return {
			body,
			paging: {
				page: headerCount(response.headers, 'x-page'),
				per_page: headerCount(response.headers, 'x-per-page'),
				total_count: headerCount(response.headers, 'x-total-count'),
				total_pages: headerCount(response.headers, 'x-total-pages'),
			},
		};
	}
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Gusto requests and responses carry payroll and HR records (pay, tax, benefits, home addresses) so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Gusto quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Gusto's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = GUSTO_API_BASE,
	plain: readonly string[] = [],
): ApiError {
	const plainValues = new Set(plain);
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sentStrings(error.request).filter((item) => !plainValues.has(item.text)),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(error.body), sent);
	const message = gustoErrorMessage(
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

/**
 * Gusto's `metadata` on an error entry as `name: value` pairs: a payroll
 * blocker's `key`, a migration `resolution`, the `entity_type` and
 * `entity_uuid` it names (docs.gusto.com/app-integrations/docs/error-categories).
 * Short scalars only; they reach the message next to the text (Y51).
 */
// `unknown` because the metadata is untrusted provider JSON.
function metadataHint(value: unknown): string | undefined {
	if (typeof value !== 'object' || value === null || Array.isArray(value)) {
		return undefined;
	}
	const pairs = Object.entries(value)
		.filter(
			([name, inner]) =>
				/^[a-z_]{1,40}$/.test(name) &&
				(typeof inner === 'string' ||
					typeof inner === 'number' ||
					typeof inner === 'boolean') &&
				String(inner).trim().length > 0 &&
				String(inner).length <= 80,
		)
		.slice(0, 4)
		.map(([name, inner]) => `${name}: ${String(inner).trim()}`);
	return pairs.length > 0 ? pairs.join(', ') : undefined;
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
				// A `nested_errors` entry keeps its reasons in its own `errors` list
				// (docs.gusto.com/app-integrations/docs/error-categories#nested_errors).
				const nested =
					entry.category === 'nested_errors' && Array.isArray(entry.errors);
				const text =
					textOf(entry.msg) ??
					textOf(entry.message) ??
					(nested ? textOf(entry.errors) : undefined);
				// Gusto names the field in `error_key` (`base` and `request` mean the
				// whole request) and the kind of error in `category`.
				const key =
					typeof entry.error_key === 'string' &&
					entry.error_key !== 'base' &&
					entry.error_key !== 'request'
						? entry.error_key
						: undefined;
				const category =
					typeof entry.category === 'string' &&
					/^[a-z_]{1,64}$/.test(entry.category)
						? entry.category
						: undefined;
				// The category and Gusto's machine hints stay next to the text, so
				// the caller can tell a payroll blocker from a bad value (Y51).
				const tags = [
					nested ? undefined : category,
					metadataHint(entry.metadata),
				]
					.filter((tag): tag is string => tag !== undefined)
					.join('; ');
				const described = text && tags ? `${text} (${tags})` : text;
				const where = key
					? key
					: Array.isArray(entry.loc)
						? entry.loc
								.filter(isPathPart)
								.filter((part) => part !== 'body')
								.join('.')
						: typeof entry.path === 'string'
							? entry.path
							: Array.isArray(entry.path)
								? entry.path.filter(isPathPart).join('.')
								: undefined;
				return described && where ? `${where}: ${described}` : described;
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
 * The reason in a Gusto error body: `errors`, a list of `{ error_key,
 * category, message }` entries (docs.gusto.com/app-integrations/docs/error-categories),
 * else `message`, `error` or `detail`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function gustoErrorMessage(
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
	const text = `Gusto ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/**
 * Strings shorter than this are matched as whole words only, so they can't
 * take out letters or digits inside other words.
 */
const WHOLE_WORD_BELOW = 6;
/**
 * A sent string shorter than this is left in the error unless it is a path
 * value or sits under an identifier or secret field: `US`, `is` and `a` are
 * words in the reason too (Y49).
 */
const SHORT_TEXT_BELOW = 3;

/**
 * A sent value is scrubbed only if it has a letter or digit: a blank or
 * punctuation-only value (` `, `-`, `""`) would match all over the reason (Y106).
 */
const WORD_CHARACTER = /[\p{L}\p{N}]/u;

/** A number written as text: `40000.00`, `-74.006`, `40,000`. */
const NUMERIC_TEXT = /^[-+]?\d[\d,]*(?:\.\d+)?$/;

/** Name segments that mark a secret or contact field wherever they appear. */
const SECRET_SEGMENTS = new Set([
	'password',
	'passwd',
	'passcode',
	'passphrase',
	'secret',
	'secrets',
	'credential',
	'credentials',
	'otp',
	'pin',
	'ssn',
	'phone',
	'mobile',
	'email',
	'signature',
	'apikey',
]);
/** `key`, `token`, `code` and `number` count only after one of these (`api_key`, `otp_code`). */
const SECRET_OWNERS = new Map<string, ReadonlySet<string>>([
	[
		'key',
		new Set([
			'api',
			'access',
			'private',
			'secret',
			'signing',
			'session',
			'client',
			'license',
			'encryption',
			'webhook',
			'auth',
		]),
	],
	[
		'token',
		new Set([
			'api',
			'access',
			'refresh',
			'id',
			'auth',
			'bearer',
			'session',
			'client',
			'reset',
			'invite',
			'invitation',
			'verification',
			'webhook',
			'device',
		]),
	],
	[
		'code',
		new Set([
			'otp',
			'verification',
			'auth',
			'authorization',
			'security',
			'access',
			'mfa',
			'recovery',
			'sms',
			'reset',
			'confirmation',
			'one',
			'pin',
			'pass',
		]),
	],
	[
		'number',
		new Set([
			'account',
			'routing',
			'card',
			'phone',
			'mobile',
			'cell',
			'fax',
			'tax',
			'ssn',
			'passport',
			'license',
			'licence',
			'social',
			'identification',
			'national',
			'id',
			'document',
			'bank',
			'iban',
		]),
	],
]);
/** Identifier fields: their values are scrubbed at any length. */
const IDENTIFIER_SEGMENTS = new Set(['id', 'ids', 'uuid', 'uuids']);

function nameSegments(name: string): string[] {
	return name
		.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter(Boolean);
}

/**
 * Whether a field name holds a secret or contact value, by whole name
 * segments (Y78): `api_key`, `access_token`, `otp_code`, `routing_number`,
 * `phone_number` and a bare `key` or `token` do; `max_tokens`, `page_number`,
 * `country_code`, `keyword` and `category_key` don't.
 */
export function isSecretFieldName(name: string): boolean {
	const segments = nameSegments(name);
	if (segments.some((segment) => SECRET_SEGMENTS.has(segment))) return true;
	const last = segments[segments.length - 1];
	if (last === undefined) return false;
	const owners = SECRET_OWNERS.get(last);
	if (!owners) return false;
	if (segments.length === 1) return last === 'key' || last === 'token';
	return owners.has(segments[segments.length - 2] ?? '');
}

/** A record's number (`employee_number`, `invoice_no`) is an identifier too. */
const RECORD_NUMBER_SEGMENTS = new Set(['number', 'num', 'no']);
/** Owners whose number is a position, not a record: `page_number`, `week_number`. */
const POSITION_OWNERS = new Set([
	'page',
	'line',
	'row',
	'step',
	'sequence',
	'version',
	'week',
	'month',
	'year',
	'day',
]);

function isIdentifierFieldName(name: string): boolean {
	const segments = nameSegments(name);
	const last = segments[segments.length - 1] ?? '';
	if (IDENTIFIER_SEGMENTS.has(last)) return true;
	return (
		RECORD_NUMBER_SEGMENTS.has(last) &&
		segments.length > 1 &&
		!POSITION_OWNERS.has(segments[segments.length - 2] ?? '')
	);
}

/** Gusto's own domains: its support address in a reason stays readable (Y49). */
export const GUSTO_SUPPORT_DOMAINS: readonly string[] = ['gusto.com'];

function isSupportAddress(email: string): boolean {
	const domain = email.slice(email.lastIndexOf('@') + 1).toLowerCase();
	return GUSTO_SUPPORT_DOMAINS.some(
		(own) => domain === own || domain.endsWith(`.${own}`),
	);
}

type SentString = { text: string; wholeWord: boolean };

/**
 * Every string this call sent (JSON body, query values, path values), longest
 * first, so a message that quotes one back loses it while keeping its reason.
 * Any of them can be user data (a note, a name); strings under three
 * characters count only in path values and identifier or secret fields, and
 * short ones are matched as whole words, so they can't take out letters or
 * digits inside other words.
 */
function sentStrings(request: ApiError['request']): SentString[] {
	const found = new Map<string, boolean>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (
		value: unknown,
		depth: number,
		secret: boolean,
		sentBody = false,
	) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			// A number written as text (an amount "40000.00", a count) is no more
			// caller data than the number itself (Y98).
			if (!secret && NUMERIC_TEXT.test(value)) return;
			if (
				WORD_CHARACTER.test(value) &&
				(secret || value.length >= SHORT_TEXT_BELOW) &&
				!found.has(value)
			) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			// A list sent as one joined query value (`a,b`): an error can quote
			// one item of it.
			if (!sentBody && value.includes(',')) {
				for (const item of value.split(',')) {
					const part = item.trim();
					if (
						WORD_CHARACTER.test(part) &&
						(secret || part.length >= SHORT_TEXT_BELOW) &&
						!found.has(part)
					) {
						found.set(part, part.length < WHOLE_WORD_BELOW);
					}
				}
			}
			return;
		}
		// A number is scrubbed only where it names something: an id or
		// secret-looking field, or a path value. Amounts, counts, rates and
		// coordinates stay readable in the reason (Y98).
		if (typeof value === 'number' && secret) {
			const text = String(value);
			if (!found.has(text)) found.set(text, true);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, secret, sentBody);
			return;
		}
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				visit(
					inner,
					depth + 1,
					secret || isSecretFieldName(key) || isIdentifierFieldName(key),
					sentBody,
				);
			}
		}
	};
	visit(request.body, 0, false, true);
	visit(request.query, 0, false);
	visit(request.path, 0, true);
	// A header the call set can carry a secret (`x-one-time-secret`); version,
	// beta and idempotency headers are no secret and stay readable.
	const headers = request.headers;
	if (headers && typeof headers === 'object') {
		for (const [name, value] of Object.entries(headers)) {
			if (isSecretFieldName(name)) visit(value, 0, true);
		}
	}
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
 * Where the vendor's own support addresses and domains sit in a text (Y97):
 * `support@<domain>`, `<domain>` and its subdomains (`help.<domain>`).
 */
function supportSpans(
	text: string,
	sentTexts: ReadonlySet<string>,
): { start: number; end: number }[] {
	const spans: { start: number; end: number }[] = [];
	for (const match of text.matchAll(EMAIL)) {
		// An address the call sent is caller data, even on the vendor's domain.
		if (!isSupportAddress(match[0]) || sentTexts.has(match[0].toLowerCase())) {
			continue;
		}
		const at = match.index ?? 0;
		spans.push({ start: at, end: at + match[0].length });
	}
	for (const domain of GUSTO_SUPPORT_DOMAINS) {
		const pattern = new RegExp(
			`(?<![A-Za-z0-9-])(?:[A-Za-z0-9-]+\\.)*${escapeRegExp(domain)}(?![A-Za-z0-9-])`,
			'gi',
		);
		for (const match of text.matchAll(pattern)) {
			const at = match.index ?? 0;
			spans.push({ start: at, end: at + match[0].length });
		}
	}
	return spans;
}

/**
 * Marks every sent string and every UNSENT match on the text as it came
 * back, then replaces each run of overlapping marks once, with the label of
 * its outermost mark. A sent value that holds an email still matches in
 * full, and an email that holds a sent value still goes whole.
 */
function scrubText(text: string, sent: SentString[]): string {
	// What the call sent, but the vendor's support inbox (`support@<domain>`):
	// that address is the vendor's, no person's, so it stays (Y97).
	const sentTexts = new Set(
		sent
			.map((item) => item.text.toLowerCase())
			.filter(
				(text) =>
					!GUSTO_SUPPORT_DOMAINS.some((own) => text === `support@${own}`),
			),
	);
	const marks: { start: number; end: number; label: string }[] = [];
	for (const [pattern, label] of UNSENT) {
		for (const match of text.matchAll(pattern)) {
			if (
				pattern === EMAIL &&
				isSupportAddress(match[0]) &&
				!sentTexts.has(match[0].toLowerCase())
			) {
				continue;
			}
			const at = match.index ?? 0;
			marks.push({
				start: at + (match[1]?.length ?? 0),
				end: at + match[0].length,
				label,
			});
		}
	}
	// The vendor's support address and domain stay even when the call sent the
	// same text: a sent value wholly inside one is not marked (Y97). A longer
	// sent value that holds the address is still marked in full.
	const own = supportSpans(text, sentTexts);
	const inOwn = (start: number, end: number) =>
		own.some((span) => start >= span.start && end <= span.end);
	for (const item of sent) {
		// An empty string matches at every index and never advances (Y91); a
		// value with no letter or digit (` `, `-`, `,`) matches all over the
		// reason (Y106).
		if (!WORD_CHARACTER.test(item.text)) continue;
		if (item.wholeWord) {
			const pattern = new RegExp(
				`(?<![A-Za-z0-9])${escapeRegExp(item.text)}(?![A-Za-z0-9])`,
				'g',
			);
			for (const match of text.matchAll(pattern)) {
				const at = match.index ?? 0;
				if (inOwn(at, at + match[0].length)) continue;
				marks.push({ start: at, end: at + match[0].length, label: REDACTED });
			}
			continue;
		}
		for (
			let at = text.indexOf(item.text);
			at !== -1;
			at = text.indexOf(item.text, at + item.text.length)
		) {
			if (inOwn(at, at + item.text.length)) continue;
			marks.push({ start: at, end: at + item.text.length, label: REDACTED });
		}
	}
	// Earliest first, and the longest of those, so a run starts on its outermost mark.
	const [first, ...rest] = marks.sort(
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
 * `<base>/v1/companies/4821/admins?page_size=5` → `<base>/v1/companies/{company_id}/admins?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = GUSTO_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/v1/benefits?page_size=5` → `https://…/v1/benefits?[REDACTED]`. */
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
