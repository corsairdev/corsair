import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Rippling's REST Platform API (developer.rippling.com/documentation/rest-api).
 * Every route takes a Rippling API token as a Bearer token; the token reads
 * and writes what its creator can see, within its scopes.
 */
export const RIPPLING_API_BASE = 'https://rest.ripplingapis.com';

/**
 * The API version every call is pinned to (`Rippling-Api-Version`), whatever
 * version the token was created with: the operations and their schemas follow
 * Rippling's 2024-08-01 reference.
 */
export const RIPPLING_API_VERSION = '2024-08-01';

export const RIPPLING_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send (Rippling's file cap: 100 MB). */
export const RIPPLING_UPLOAD_MAX_BYTES = 100 * 1024 * 1024;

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
export type RipplingCallContext = {
	key: string;
	tenantId?: string;
	options: object;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeRipplingPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Rippling path value');
	}
	return encodeURIComponent(value);
}

export type RipplingHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type RipplingRequest = {
	method: RipplingHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value or a multipart form. */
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
	/** Enum values and field names the caller sent: left in error bodies, so the vendor's reason survives (Y49). */
	plain?: readonly string[];
};

function configFor(base: string, key: string, rawPathValues?: Set<string>) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: (value: string) =>
			rawPathValues?.has(value) ? value : encodeRipplingPathValue(value),
		TIMEOUT: RIPPLING_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json',
			'Rippling-Api-Version': RIPPLING_API_VERSION,
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Rippling allows 600 requests per 10 seconds per token and endpoint path
 * over a sliding window, with no lockout, and answers 429 past it; the guide
 * says to retry "with exponential backoff or `Retry-After`"
 * (developer.rippling.com/documentation/rest-api/essentials/api-limits).
 *
 * Core sleeps any `Retry-After` in full, however long (an hourly or daily
 * reset), so it sends each request once (`maxRetries: 0`) and
 * `makeRipplingRequest` retries a 429 itself: up to three times, after
 * `Retry-After` (seconds) or 1, 2 and 4 seconds, and never when the wait would
 * pass a minute. That 429 reaches the caller at once with its `retryAfter`.
 */
export const RIPPLING_RATE_LIMIT_CONFIG: RateLimitConfig = {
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
export const RIPPLING_MAX_RETRIES = 3;

/** The longest wait before a retry; a longer `Retry-After` fails at once. */
export const RIPPLING_MAX_RETRY_WAIT_MS = 60_000;

/** The longest the 429 waits of one call may add up to (Y64). */
export const RIPPLING_MAX_TOTAL_RETRY_WAIT_MS = 60_000;

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: not a 429, out of retries, a wait past a minute.
 */
export function ripplingRetryWaitMs(
	error: ApiError,
	attempt: number,
	waited = 0,
): number | undefined {
	if (error.status !== 429 || attempt > RIPPLING_MAX_RETRIES) return undefined;
	const wait = error.retryAfter ?? 1000 * 2 ** (attempt - 1);
	return wait > RIPPLING_MAX_RETRY_WAIT_MS ||
		waited + wait > RIPPLING_MAX_TOTAL_RETRY_WAIT_MS
		? undefined
		: wait;
}

function mediaTypeFor(options: RipplingRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	if (typeof FormData !== 'undefined' && body instanceof FormData) {
		return undefined;
	}
	return 'application/json';
}

/**
 * Sends one Rippling call through core's transport; retries a 429 as
 * `ripplingRetryWaitMs` allows and raises `ApiError` with the status.
 */
export async function makeRipplingRequest(
	ctx: RipplingCallContext,
	options: RipplingRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('rippling', 'api_key');
	}
	const base = RIPPLING_API_BASE;
	const config = configFor(base, ctx.key, options.rawPathValues);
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
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		try {
			return await request<unknown>(config, requestOptions, {
				rateLimitConfig: RIPPLING_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			const wait =
				error instanceof ApiError
					? ripplingRetryWaitMs(error, attempt, waited)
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

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Rippling requests and responses carry HR, payroll, time and spend records (pay rates, hours, leave, personal details, home addresses) so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Rippling quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Rippling's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = RIPPLING_API_BASE,
	plain: readonly string[] = [],
): ApiError {
	const plainValues = new Set(plain);
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sentStrings(error.request).filter((item) => !plainValues.has(item.text)),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(error.body), sent);
	const message = ripplingErrorMessage(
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

/** A machine code Rippling sends next to the text (`VALIDATION_ERROR`, `required`). */
// `unknown` because the value is untrusted provider JSON.
function machineCode(value: unknown): string | undefined {
	if (typeof value === 'number' && Number.isInteger(value))
		return String(value);
	return typeof value === 'string' && /^[A-Za-z][\w.:-]{0,63}$/.test(value)
		? value
		: undefined;
}

/**
 * One Rippling validation entry: a message string, `{ loc, msg, type }` or a
 * workflow `field_errors` entry `{ field, code, message }`.
 */
// `unknown` because an error entry is untrusted provider JSON.
function ripplingEntry(item: unknown): string | undefined {
	if (typeof item === 'string') return item.trim() || undefined;
	if (typeof item !== 'object' || item === null || Array.isArray(item)) {
		return undefined;
	}
	// `unknown` because an entry's fields are narrowed one by one.
	const entry = item as Record<string, unknown>;
	const text = textOf(entry.msg) ?? textOf(entry.message);
	if (!text) return undefined;
	const where = Array.isArray(entry.loc)
		? entry.loc
				.filter(isPathPart)
				.filter((part) => part !== 'body')
				.join('.') || undefined
		: typeof entry.field === 'string' &&
				entry.field.length > 0 &&
				entry.field !== '__root__'
			? entry.field
			: undefined;
	const code = machineCode(entry.type) ?? machineCode(entry.code);
	const described = code ? `${text} (${code})` : text;
	return where ? `${where}: ${described}` : described;
}

/**
 * Field errors keyed by input name (`{ "name": ["This field is required."] }`),
 * nested objects and lists included, as `items.0.name: ...`.
 */
// `unknown` because the value is untrusted provider JSON.
function fieldErrors(value: unknown, where: string, out: string[], depth = 0) {
	if (out.length >= 5 || depth > 4) return;
	if (typeof value === 'string') {
		const text = value.trim();
		if (text) out.push(where ? `${where}: ${text}` : text);
		return;
	}
	if (Array.isArray(value)) {
		for (const [index, item] of value.entries()) {
			fieldErrors(
				item,
				typeof item === 'string'
					? where
					: where
						? `${where}.${index}`
						: String(index),
				out,
				depth + 1,
			);
		}
		return;
	}
	if (typeof value !== 'object' || value === null) return;
	for (const [key, item] of Object.entries(value)) {
		fieldErrors(item, where ? `${where}.${key}` : key, out, depth + 1);
	}
}

/** Keys of Rippling's error bodies that are not field names. */
const ERROR_BODY_KEYS: ReadonlySet<string> = new Set([
	'detail',
	'message',
	'code',
	'error',
	'ok',
	'field_errors',
	'current_bundle_id',
]);

/**
 * The reason in Rippling's own error bodies
 * (developer.rippling.com/documentation/rest-api/essentials/troubleshooting):
 * a list of messages or `{ loc, msg, type }` entries, `{ detail }`,
 * `{ ok: false, error }` (401), payroll's `{ code, message }`, workflows'
 * `{ code, message, field_errors }`, field errors keyed by input name, and a
 * site bundle conflict's `{ error, current_bundle_id }`.
 */
// `unknown` because an error body is untrusted provider JSON.
function ripplingReason(body: unknown): string | undefined {
	if (Array.isArray(body)) {
		const entries = body
			.map(ripplingEntry)
			.filter((entry): entry is string => entry !== undefined)
			.slice(0, 5);
		return entries.length > 0 ? entries.join('; ') : undefined;
	}
	if (typeof body !== 'object' || body === null) return undefined;
	// `unknown` because an error body's fields are narrowed one by one.
	const fields = body as Record<string, unknown>;
	// An OAuth-style body (`{ error, error_description }`) is read by oauthReason.
	if (textOf(fields.error_description)) return undefined;
	const code = machineCode(fields.code);
	const entries = Array.isArray(fields.field_errors)
		? fields.field_errors
				.map(ripplingEntry)
				.filter((entry): entry is string => entry !== undefined)
				.slice(0, 5)
		: [];
	const keyed: string[] = [];
	for (const [key, value] of Object.entries(fields)) {
		if (!ERROR_BODY_KEYS.has(key)) fieldErrors(value, key, keyed);
	}
	const head =
		textOf(fields.message) ??
		textOf(fields.detail) ??
		(typeof fields.error === 'string' ? textOf(fields.error) : undefined);
	const parts = [head, ...entries, ...keyed.slice(0, 5)].filter(
		(part): part is string => part !== undefined,
	);
	if (parts.length === 0) return undefined;
	let text = parts.join('; ');
	if (code && !text.includes(`(${code})`)) text = `${text} (${code})`;
	// The 409 of sites.applyFileOperations names the bundle to retry against.
	const bundle = fields.current_bundle_id;
	if (typeof bundle === 'string' && /^[\w-]{1,128}$/.test(bundle)) {
		text = `${text}; current_bundle_id: ${bundle}`;
	}
	return text;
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
 * The reason in a Rippling error body: Rippling's own shapes first
 * (`ripplingReason`), else `message`, `error`, `detail` or `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function ripplingErrorMessage(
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
		ripplingReason(body) ??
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
	const text = `Rippling ${status}: ${reason || statusText || 'request failed'}`;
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

/** Rippling's own domains: its support address in a reason stays readable (Y49). */
export const RIPPLING_SUPPORT_DOMAINS: readonly string[] = ['rippling.com'];

function isSupportAddress(email: string): boolean {
	const domain = email.slice(email.lastIndexOf('@') + 1).toLowerCase();
	return RIPPLING_SUPPORT_DOMAINS.some(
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
		if (typeof FormData !== 'undefined' && value instanceof FormData) {
			// Text fields and file names; file contents are never read.
			value.forEach((entry, name) => {
				const own =
					secret || isSecretFieldName(name) || isIdentifierFieldName(name);
				if (typeof entry === 'string') visit(entry, depth + 1, own, sentBody);
				else if (typeof File !== 'undefined' && entry instanceof File) {
					visit(entry.name, depth + 1, secret, sentBody);
				}
			});
			return;
		}
		if (value instanceof Uint8Array || value instanceof ArrayBuffer) return;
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
	for (const domain of RIPPLING_SUPPORT_DOMAINS) {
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
					!RIPPLING_SUPPORT_DOMAINS.some((own) => text === `support@${own}`),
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
 * `<base>/activity-log/4821/?page_size=5` → `<base>/activity-log/{id}/?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = RIPPLING_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/activity-log/?page_size=5` → `https://…/activity-log/?[REDACTED]`. */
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
