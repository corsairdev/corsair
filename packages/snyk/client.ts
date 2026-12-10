import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Snyk's API (https://docs.snyk.io/developer-tools/snyk-api): the REST API
 * under `/rest` (JSON:API, every route pinned to a `version`) and the v1 API
 * under `/v1`. Every route takes the account's API token in the
 * `Authorization` header as `token <key>`.
 */
export const SNYK_API_BASE = 'https://api.snyk.io';

export const SNYK_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const SNYK_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type SnykCallContext = {
	key: string;
	tenantId?: string;
	options: { region?: string };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeSnykPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Snyk path value');
	}
	return encodeURIComponent(value);
}

export type SnykHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type SnykRequest = {
	method: SnykHttpMethod;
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
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	/**
	 * Caller strings that aren't values the transport can see: map keys
	 * (metadata keys) and file names. Scrubbed from error bodies like the
	 * values sent.
	 */
	sensitive?: string[];
	/**
	 * Strings the call sent from a closed list (enum values): the error scrub
	 * keeps them, so the provider's reason still names them.
	 */
	kept?: string[];
};

/**
 * Snyk's regions and their API hosts (docs.snyk.io, "Regional hosting and
 * data residency"). Each region keeps its own accounts: a token works only on
 * its region's host.
 */
export const SNYK_REGION_HOSTS = {
	'SNYK-US-01': 'api.snyk.io',
	'SNYK-US-02': 'api.us.snyk.io',
	'SNYK-EU-01': 'api.eu.snyk.io',
	'SNYK-AU-01': 'api.au.snyk.io',
} as const;

export type SnykRegion = keyof typeof SNYK_REGION_HOSTS;

/** The region of accounts that store none: Snyk's default, api.snyk.io. */
export const SNYK_DEFAULT_REGION: SnykRegion = 'SNYK-US-01';

/**
 * A region name as Snyk writes it (`SNYK-EU-01`, any case), or its API host
 * (`api.eu.snyk.io`, with or without https://). Anything else is refused, so
 * a stored value can never point the token at another server.
 */
export function snykRegion(value: string): SnykRegion {
	const text = value
		.trim()
		.toLowerCase()
		.replace(/^https:\/\//, '')
		.replace(/\/.*$/, '');
	for (const [region, host] of Object.entries(SNYK_REGION_HOSTS)) {
		if (text === region.toLowerCase() || text === host) {
			return region as SnykRegion;
		}
	}
	throw new Error(
		'Invalid Snyk region: use SNYK-US-01, SNYK-US-02, SNYK-EU-01 or SNYK-AU-01',
	);
}

/** One Snyk login: the API token and the region it belongs to. */
export type SnykCredential = { key: string; region: SnykRegion };

/** The key builder's value: the token and region as JSON, or a bare token (tests and direct calls). */
function boundCredential(value: string): { key: string; region?: string } {
	if (!value.startsWith('{')) return { key: value };
	try {
		const parsed: unknown = JSON.parse(value);
		if (
			parsed &&
			typeof parsed === 'object' &&
			'key' in parsed &&
			typeof parsed.key === 'string'
		) {
			const region: unknown = (parsed as Record<string, unknown>).region;
			return {
				key: parsed.key,
				region: typeof region === 'string' && region ? region : undefined,
			};
		}
	} catch {
		// Only a credential envelope from the key builder has this form.
	}
	throw new AuthMissingError('snyk', 'api_key');
}

/**
 * The credential a call uses: the region the key builder bound to the token,
 * else the `region` option for the default tenant only, else SNYK-US-01.
 */
export function credentialOf(ctx: SnykCallContext): SnykCredential {
	const local =
		(ctx.tenantId ?? 'default') === 'default' ? ctx.options : undefined;
	const bound = boundCredential(ctx.key);
	if (!bound.key) throw new AuthMissingError('snyk', 'api_key');
	const region = bound.region ?? local?.region;
	return {
		key: bound.key,
		region: region ? snykRegion(region) : SNYK_DEFAULT_REGION,
	};
}

/** The API base of one region: https://api.snyk.io for SNYK-US-01. */
export function baseUrlOf(credential: SnykCredential): string {
	return `https://${SNYK_REGION_HOSTS[credential.region]}`;
}

function configFor(base: string, key: string) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeSnykPathValue,
		TIMEOUT: SNYK_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/vnd.api+json, application/json',
			Authorization: `token ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Snyk allows 1,620 REST requests per minute per API key and 2,000 v1 requests
 * per minute (some v1 routes less), and answers 429 until the minute has passed
 * (docs.snyk.io, "About the REST API" and "V1 API", Rate limiting). It
 * documents no rate-limit headers; a `Retry-After` is honoured when one comes,
 * else the backoff waits 1, 2 and 4 seconds. Core sleeps any `Retry-After` in
 * full, however long (an hourly or daily reset), so it sends each request once
 * (`maxRetries: 0`) and `makeSnykRequest` retries a 429 itself: up to three
 * times, after `Retry-After` (seconds) or 1, 2 and 4 seconds, and never when
 * the wait, alone or with the waits before it, would pass a minute. That 429
 * reaches the caller at once with its
 * `retryAfter`.
 */
export const SNYK_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
	},
};

/** How many times a 429 is retried. */
export const SNYK_MAX_RETRIES = 3;

/** The longest wait before a retry; a longer `Retry-After` fails at once. */
export const SNYK_MAX_RETRY_WAIT_MS = 60_000;

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: not a 429, out of retries, a wait past a minute (alone or with
 * the waits before it).
 */
export function snykRetryWaitMs(
	error: ApiError,
	attempt: number,
	waited = 0,
): number | undefined {
	if (error.status !== 429 || attempt > SNYK_MAX_RETRIES) return undefined;
	const wait = error.retryAfter ?? 1000 * 2 ** (attempt - 1);
	// All the waits of one call together stay within the minute too (Y64).
	return waited + wait > SNYK_MAX_RETRY_WAIT_MS ? undefined : wait;
}

function mediaTypeFor(options: SnykRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	if (typeof FormData !== 'undefined' && body instanceof FormData) {
		return undefined;
	}
	return 'application/json';
}

/**
 * Sends one Snyk call through core's transport; retries a 429 as
 * `snykRetryWaitMs` allows and raises `ApiError` with the status.
 */
export async function makeSnykRequest(
	ctx: SnykCallContext,
	options: SnykRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('snyk', 'api_key');
	}
	const credential = credentialOf(ctx);
	const base = baseUrlOf(credential);
	const config = configFor(base, credential.key);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType
			? { responseType: options.responseType }
			: // Core decodes only application/json as JSON; Snyk's REST answers
				// are application/vnd.api+json.
				{ requireJsonResponse: true }),
	};
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		try {
			return await request<unknown>(config, requestOptions, {
				rateLimitConfig: SNYK_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			const wait =
				error instanceof ApiError
					? snykRetryWaitMs(error, attempt, waited)
					: undefined;
			if (wait !== undefined) {
				waited += wait;
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			if (error instanceof ApiError) {
				throw withoutRequestData(
					error,
					credential.key,
					base,
					options.sensitive,
					options.kept,
					{
						sent: {
							body: options.body,
							query: options.query,
							path: options.pathParameters,
						},
					},
				);
			}
			throw error;
		}
	}
}

const REDACTED = '[REDACTED]';

/**
 * An error body as JSON: Snyk's REST errors come as
 * `application/vnd.api+json`, which core hands over as text.
 */
// `unknown` because the error body is untrusted provider JSON or text.
export function jsonBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	const text = body.trim();
	if (!text.startsWith('{') && !text.startsWith('[')) return body;
	try {
		return JSON.parse(text);
	} catch {
		return body;
	}
}

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/** What the call sent, before core redacted the copy it keeps on the error. */
export type SnykSentRequest = {
	body?: unknown;
	query?: unknown;
	path?: unknown;
};

/** What the transport knows beyond the error itself. */
export type SnykErrorExtra = {
	/** The request as sent: its strings are scrubbed from the error body. */
	sent?: SnykSentRequest;
	/** Snyk's id for the request (`snyk-request-id`), for its support team. */
	requestId?: string;
};

/**
 * Core keeps the sent body on `ApiError.request`. Snyk requests and responses carry private security data (vulnerabilities, repositories, users and emails) so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Snyk quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Snyk's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = SNYK_API_BASE,
	sensitive: readonly string[] = [],
	kept: readonly string[] = [],
	extra: SnykErrorExtra = {},
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sensitive
			.filter((text) => text.length >= 1)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(extra.sent ?? error.request).filter(
			(sent) => sent.text === key || !kept.includes(sent.text),
		),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(jsonBody(error.body)), sent);
	const reason = snykErrorMessage(
		error.status,
		statusDescription(error.status),
		body,
	);
	// Snyk's request id holds no request data and lets its support find the call.
	const message = extra.requestId
		? `${reason} (snyk-request-id ${extra.requestId})`
		: reason;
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
		return (
			textOf(inner.message) ??
			textOf(inner.msg) ??
			textOf(inner.detail) ??
			textOf(inner.details)
		);
	}
	if (Array.isArray(value)) {
		const parts = value
			.map((item) => {
				if (typeof item === 'string') return item;
				if (typeof item !== 'object' || item === null) return undefined;
				// `unknown` because a validation entry's fields are narrowed one by one.
				const entry = item as Record<string, unknown>;
				const said =
					textOf(entry.msg) ??
					textOf(entry.message) ??
					textOf(entry.detail) ??
					textOf(entry.details) ??
					textOf(entry.title);
				// A JSON:API entry's code (`entity-not-found`) says which rule failed.
				const code =
					typeof entry.code === 'string' && entry.code.trim().length > 0
						? entry.code.trim()
						: undefined;
				const text = said && code && code !== said ? `${said} (${code})` : said;
				const where = Array.isArray(entry.loc)
					? entry.loc
							.filter(isPathPart)
							.filter((part) => part !== 'body')
							.join('.')
					: typeof entry.source === 'object' &&
							entry.source !== null &&
							typeof (entry.source as Record<string, unknown>).pointer ===
								'string'
						? String((entry.source as Record<string, unknown>).pointer)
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
 * The reason in a Snyk error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function snykErrorMessage(
	status: number,
	statusText: string,
	body: unknown,
): string {
	const fields =
		typeof body === 'object' && body !== null && !Array.isArray(body)
			? // `unknown` because an error body's fields are narrowed one by one below.
				(body as Record<string, unknown>)
			: {};
	// An OAuth-style body ({error, error_description}) names its reason in the
	// description; the error code alone (`invalid_token`) says too little.
	const described = textOf(fields.error_description);
	let reason =
		(described && typeof fields.error === 'string'
			? `${fields.error}: ${described}`
			: undefined) ??
		textOf(fields.message) ??
		textOf(fields.error) ??
		described ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.nested_errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `Snyk ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/**
 * Strings shorter than this are matched as whole words only, so they can't
 * take out letters or digits inside other words; under 3 characters only
 * path ids and secret fields are matched at all.
 */
const WHOLE_WORD_BELOW = 6;
/**
 * Whether a field holds a secret or contact value, read by whole name
 * segments (`api_key`, `accessToken`, `otp_code`, `phone_number`), never
 * inside ordinary names (`max_tokens`, `page_number`, `country_code`,
 * `keyword`). Numbers sent under such a field are scrubbed.
 */
function isSecretKey(key: string): boolean {
	const parts = key
		.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter((part) => part.length > 0);
	const has = (...words: string[]) =>
		words.some((word) => parts.includes(word));
	if (
		has(
			'pass',
			'password',
			'passcode',
			'passphrase',
			'secret',
			'token',
			'credential',
			'credentials',
			'otp',
			'pin',
			'ssn',
			'phone',
			'email',
			'signature',
		)
	)
		return true;
	// `api_key`, `privateKey`; a bare `key` is a lookup key (an asset's natural key).
	if (parts.length > 1 && parts[parts.length - 1] === 'key') return true;
	if (has('code') && has('otp', 'verification', 'auth', 'mfa', 'recovery'))
		return true;
	if (has('number') && has('phone', 'card', 'account', 'tax', 'passport'))
		return true;
	return parts.length === 1 && (parts[0] === 'to' || parts[0] === 'from');
}

/**
 * Fields whose sent value is a setting from Snyk's own vocabulary (a
 * severity, a package manager, a version): the error scrub keeps them, so
 * Snyk's reason can still name the value it refused (Y49, Y81).
 */
const KEPT_FIELDS: ReadonlySet<string> = new Set([
	'business_criticality',
	'ecosystem',
	'environment',
	'format',
	'language',
	'lifecycle',
	'origin',
	'package_manager',
	'region',
	'severity',
	'severity_threshold',
	'type',
	'version',
]);

/**
 * Field names that hold an identifier (`account_id`, `accountId`, `phone`):
 * a number sent under one is scrubbed at five digits or more; any other
 * number (a count, an amount, a coordinate) stays in the message (Y98).
 */
const IDENTIFIER_KEY =
	/(?:^|_)(?:id|ids|no|num|number|account|phone|zip|ssn|ein|tin)$|[a-z](?:Id|Ids|No|Num|Number)$/;

/**
 * The error body's own field names, which the message is read from. They are
 * never caller data, so a sent value that matches one (a free-form key `user`
 * inside `user_message`) leaves them in place; their values are still scrubbed.
 */
const ENVELOPE_KEYS: ReadonlySet<string> = new Set([
	'status',
	'user_message',
	'developer_message',
	'data',
	'code',
	'reason',
	'error_code',
	'type',
	'error',
	'error_description',
	'message',
	'detail',
	'errors',
	'nested_errors',
	'details',
	'field',
	'title',
	'is_success',
]);

type SentString = { text: string; wholeWord: boolean };

/**
 * Every string this call sent (JSON body, query values, path values), longest
 * first, so a message that quotes one back loses it while keeping its reason.
 * Any of them can be user data (a note, a name), so length doesn't exempt
 * one; short ones are matched as whole words, so they can't take out letters
 * or digits inside other words.
 */
function sentStrings(request: SnykSentRequest): SentString[] {
	const found = new Map<string, boolean>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (value: unknown, depth: number, secret: boolean) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			// A value under 3 characters (`US`, `is`) is a common word: it is
			// scrubbed only under a secret field (Y49, Y81).
			if (
				HAS_WORD.test(value) &&
				(value.length >= 3 || secret) &&
				!found.has(value)
			) {
				// Whole words at every length, so `high` never takes letters out of
				// other words; a secret goes wherever it appears.
				found.set(value, !secret);
			}
			return;
		}
		// A number is scrubbed under a secret field, or at five digits or more
		// under an identifier field (Y98); limits, counts and scores stay.
		if (typeof value === 'number') {
			const text = String(value);
			if ((secret || Math.abs(value) >= 10_000) && !found.has(text)) {
				found.set(text, true);
			}
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, secret);
			return;
		}
		if (typeof FormData !== 'undefined' && value instanceof FormData) {
			// Part names (upload file paths) and file names; file contents are never read.
			value.forEach((entry, name) => {
				visit(name, depth + 1, secret);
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
				// A setting from the vendor's own vocabulary is not personal text.
				if (
					!secret &&
					KEPT_FIELDS.has(key) &&
					(typeof inner === 'string' || typeof inner === 'number')
				)
					continue;
				// A count, size, amount or coordinate is not an identifier (Y98); a
				// number under a secret name (`pin`, `otp_code`) still is scrubbed.
				if (
					!secret &&
					!isSecretKey(key) &&
					!IDENTIFIER_KEY.test(key) &&
					(typeof inner === 'number' ||
						(Array.isArray(inner) &&
							inner.every((item) => typeof item === 'number')))
				)
					continue;
				visit(inner, depth + 1, secret || isSecretKey(key));
			}
		}
	};
	visit(request.body, 0, false);
	visit(request.query, 0, false);
	// Path values follow the same rules (Y81): an enum or a short id stays.
	visit(request.path, 0, false);
	return [...found]
		.map(([text, wholeWord]) => ({ text, wholeWord }))
		.sort((a, b) => b.text.length - a.text.length);
}

/** A letter or digit: a sent value without one is never scrubbed (Y106). */
const HAS_WORD = /[\p{L}\p{N}]/u;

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
/**
 * Snyk's own addresses, never scrubbed (Y97): support@snyk.io, with both edges
 * anchored, and hosts under snyk.io as whole labels, so
 * `bob@notsnyk.io` or `snyk.io.evil.net` is not one (Y117). An
 * email at a Snyk host other than these is still an email.
 */
const VENDOR_ADDRESS =
	/(?<![A-Za-z0-9._%+-])(?:support@snyk\.io)(?![A-Za-z0-9-]|\.[A-Za-z0-9])|(?<![A-Za-z0-9._%+@-])(?:[A-Za-z0-9-]+\.)*(?:snyk\.io)(?![A-Za-z0-9-]|\.[A-Za-z0-9])/gi;

const UNSENT: readonly (readonly [RegExp, string])[] = [
	[EMAIL, '[email]'],
	[PHONE, '[phone]'],
];

/**
 * Marks every sent string and every UNSENT match on the text as it came
 * back, then replaces each run of overlapping marks once, with the label of
 * its outermost mark. A sent value that holds an email still matches in
 * full, and an email that holds a sent value still goes whole.
 */
function scrubText(text: string, sent: SentString[]): string {
	const marks: { start: number; end: number; label: string }[] = [];
	// The vendor's own addresses stay readable (Y97), but only their exact
	// span: the rest of a sent value or an email around one still goes
	// (Y117). Secrets (the indexOf marks below) are never kept.
	const vendor = [...text.matchAll(VENDOR_ADDRESS)].map((match) => ({
		start: match.index ?? 0,
		end: (match.index ?? 0) + match[0].length,
	}));
	const markOutsideVendor = (start: number, end: number, label: string) => {
		let from = start;
		for (const range of vendor) {
			if (range.end <= from || range.start >= end) continue;
			if (range.start > from)
				marks.push({ start: from, end: range.start, label });
			from = Math.max(from, range.end);
		}
		if (from < end) marks.push({ start: from, end, label });
	};
	for (const [pattern, label] of UNSENT) {
		for (const match of text.matchAll(pattern)) {
			const at = match.index ?? 0;
			markOutsideVendor(
				at + (match[1]?.length ?? 0),
				at + match[0].length,
				label,
			);
		}
	}
	for (const item of sent) {
		// A value with no letter or digit (``, ` `, `-`) matches all over the
		// message, and indexOf('') never moves on (Y91, Y106).
		if (!HAS_WORD.test(item.text)) continue;
		if (item.wholeWord) {
			const pattern = new RegExp(
				`(?<![A-Za-z0-9])${escapeRegExp(item.text)}(?![A-Za-z0-9])`,
				'g',
			);
			for (const match of text.matchAll(pattern)) {
				const at = match.index ?? 0;
				markOutsideVendor(at, at + match[0].length, REDACTED);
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
			const kept =
				ENVELOPE_KEYS.has(key) ||
				(name === key && !key.startsWith(`${REDACTED}#`));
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
 * `<base>/rest/orgs/4821/apps/installs?page_size=5` → `<base>/rest/orgs/{org_id}/apps/installs?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = SNYK_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/rest/custom_base_images?page_size=5` → `https://…/rest/custom_base_images?[REDACTED]`. */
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
