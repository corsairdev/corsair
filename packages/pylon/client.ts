import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Pylon's REST API (https://docs.usepylon.com/pylon-docs/developer/api). Every
 * route takes an API token as a Bearer token in the `Authorization` header, on
 * the host of the organization's region (US or EU).
 */
export const PYLON_API_BASE = 'https://api.usepylon.com';

export const PYLON_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const PYLON_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type PylonCallContext = {
	key: string;
	tenantId?: string;
	options: { region?: string };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodePylonPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Pylon path value');
	}
	return encodeURIComponent(value);
}

export type PylonHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type PylonRequest = {
	method: PylonHttpMethod;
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
	 * Caller strings that aren't values the transport can see: map keys
	 * (metadata keys) and file names. Scrubbed from error bodies like the
	 * values sent.
	 */
	sensitive?: string[];
};

/** Pylon's two regions: US organizations and EU ones each have their own host. */
export const PYLON_API_BASES = {
	us: 'https://api.usepylon.com',
	eu: 'https://api.eu.usepylon.com',
} as const;

export type PylonRegion = keyof typeof PYLON_API_BASES;

/** A stored or configured region: `us` or `eu`, in any case. */
export function pylonRegion(value: string): PylonRegion {
	const region = value.trim().toLowerCase();
	if (region === 'us' || region === 'eu') return region;
	throw new Error('Invalid Pylon region: use us or eu');
}

/**
 * The region a token belongs to. A token's prefix names it (`pylon_api_eu_`
 * is EU, `pylon_api_` is US) and always wins; a token made before Pylon added
 * prefixes has none, so the stored or configured `region` decides, else US.
 */
export function pylonRegionOf(key: string, region?: string): PylonRegion {
	if (key.startsWith('pylon_api_eu_')) return 'eu';
	if (key.startsWith('pylon_api_')) return 'us';
	return region ? pylonRegion(region) : 'us';
}

/** One Pylon login: the token and the API base of its region. */
export type PylonCredential = { key: string; base: string };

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
	throw new AuthMissingError('pylon', 'api_key');
}

/**
 * The credential a call uses: the region the key builder bound to the token,
 * else the `region` option for the default tenant only.
 */
export function credentialOf(ctx: PylonCallContext): PylonCredential {
	const local =
		(ctx.tenantId ?? 'default') === 'default' ? ctx.options : undefined;
	const bound = boundCredential(ctx.key);
	if (!bound.key) throw new AuthMissingError('pylon', 'api_key');
	const region = pylonRegionOf(bound.key, bound.region ?? local?.region);
	return { key: bound.key, base: PYLON_API_BASES[region] };
}

function configFor(base: string, key: string) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodePylonPathValue,
		TIMEOUT: PYLON_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Pylon limits each route to 30, 120 or 300 requests per minute for the whole
 * organization (docs.usepylon.com, Rate limits) and answers 429 with a
 * `Retry-After` in seconds. `X-Rate-Limit-Reset` counts the seconds left rather
 * than a time, so it is not read as one. Core sleeps any `Retry-After` in full,
 * however long (an hourly or daily reset), so it sends each request once
 * (`maxRetries: 0`) and `makePylonRequest` retries a 429 itself: up to three
 * times, after `Retry-After` (seconds) or 1, 2 and 4 seconds, and never when
 * the wait would pass a minute. That 429 reaches the caller at once with its
 * `retryAfter`.
 */
export const PYLON_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
		remaining: 'x-rate-limit-remaining',
		limit: 'x-rate-limit-limit',
	},
};

/** How many times a 429 is retried. */
export const PYLON_MAX_RETRIES = 3;

/** The longest wait before a retry; a longer `Retry-After` fails at once. */
export const PYLON_MAX_RETRY_WAIT_MS = 60_000;

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: not a 429, out of retries, a wait past a minute.
 */
export function pylonRetryWaitMs(
	error: ApiError,
	attempt: number,
): number | undefined {
	if (error.status !== 429 || attempt > PYLON_MAX_RETRIES) return undefined;
	const wait = error.retryAfter ?? 1000 * 2 ** (attempt - 1);
	return wait > PYLON_MAX_RETRY_WAIT_MS ? undefined : wait;
}

function mediaTypeFor(options: PylonRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	if (typeof FormData !== 'undefined' && body instanceof FormData) {
		return undefined;
	}
	return 'application/json';
}

/**
 * Sends one Pylon call through core's transport; retries a 429 as
 * `pylonRetryWaitMs` allows and raises `ApiError` with the status.
 */
export async function makePylonRequest(
	ctx: PylonCallContext,
	options: PylonRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('pylon', 'api_key');
	}
	const credential = credentialOf(ctx);
	const base = credential.base;
	const config = configFor(base, credential.key);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
	};
	for (let attempt = 1; ; attempt++) {
		try {
			return await request<unknown>(config, requestOptions, {
				rateLimitConfig: PYLON_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			const wait =
				error instanceof ApiError
					? pylonRetryWaitMs(error, attempt)
					: undefined;
			if (wait !== undefined) {
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			if (error instanceof ApiError) {
				throw withoutRequestData(
					error,
					credential.key,
					base,
					options.sensitive,
				);
			}
			throw error;
		}
	}
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Pylon requests and responses carry private support data (customer issues and messages, contacts, accounts and call transcripts) so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Pylon quotes them back, and Pylon's own text is replaced by
 * what it documents for the error code (pylonErrorBody).
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Pylon's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = PYLON_API_BASE,
	sensitive: readonly string[] = [],
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sensitive
			.filter((text) => text.length >= 1)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const body = pylonErrorBody(
		scrubSent(withoutEchoedValues(error.body), sent),
		error.status,
	);
	const message = pylonErrorMessage(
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

/**
 * Pylon's documented error codes and what each means (its Errors page,
 * 2026-12-08). Pylon: "`code` is stable. Branch on it." and "`errors` is not
 * stable... we reword them freely. Some are translated". Its own text can
 * name a customer the call never sent, so it never leaves the transport.
 */
const PYLON_ERROR_CODES: Record<string, string> = {
	invalid_authorization_header:
		'The Authorization header is missing or does not use the Bearer scheme.',
	invalid_api_token: 'The API token was rejected.',
	invalid_oauth_token: 'The OAuth token was rejected.',
	wrong_region_token:
		'The token belongs to the other region: store the other `region` (`us` or `eu`).',
	organization_deactivated: 'The organization has been deactivated.',
	organization_suspended: "The organization's subscription is suspended.",
	organization_inactive:
		'The organization is deactivated or its subscription is suspended.',
	invalid_webhook_credentials:
		'The webhook ID or its bearer token was rejected.',
	permission_denied:
		"The token's role lacks the permissions this endpoint requires.",
	oauth_not_permitted:
		'This endpoint cannot be called with an OAuth token; use an API token.',
	duplicate_object: 'The object already exists; its ID is in `exists_id`.',
	invalid_filter: "The request's filter is invalid",
	invalid_user_id:
		"The `user_id` sent doesn't match a user in the organization.",
	not_found: 'The request path does not correspond to an API endpoint.',
	method_not_allowed: 'The endpoint does not support this HTTP method.',
	payload_too_large: "The request body exceeds the endpoint's size limit.",
	invalid_request_body:
		'The request body could not be read, or is not valid JSON.',
	recipients_suppressed:
		"Every To recipient of the email is on the organization's suppression list.",
	email_bounced: 'The email provider rejected a recipient as inactive.',
	internal_issue_reply_not_allowed:
		'A customer-facing reply was attempted on an internal issue; post an internal note instead.',
	rate_limited: 'The rate limit for this route was exceeded.',
	internal_error:
		'An unexpected error occurred; retry, or contact Pylon support with the `request_id`.',
};

/** Filter problems whose `allowed` and `suggestion` name fields, operators or relationships, not values. */
const FILTER_VOCABULARY_CODES = new Set([
	'unknown_field',
	'unknown_operator',
	'operator_not_allowed',
	'unknown_relationship',
]);

const ERROR_CODE = /^[a-z][a-z0-9_]{0,63}$/;
const OPAQUE_ID = /^[\w-]{1,128}$/;
const FILTER_PATH = /^\$[\w.[\]]{0,200}$/;
const FILTER_NAME = /^[\w.]{1,100}$/;

type PylonFilterProblem = {
	code: string;
	path?: string;
	field?: string;
	operator?: string;
	allowed?: string[];
	suggestion?: string;
};

function filterProblem(entry: unknown): PylonFilterProblem[] {
	if (typeof entry !== 'object' || entry === null || Array.isArray(entry)) {
		return [];
	}
	// `unknown` because each field of Pylon's problem is checked below.
	const fields = entry as Record<string, unknown>;
	const name = (value: unknown) =>
		typeof value === 'string' && FILTER_NAME.test(value) ? value : undefined;
	if (typeof fields.code !== 'string' || !ERROR_CODE.test(fields.code)) {
		return [];
	}
	const vocabulary = FILTER_VOCABULARY_CODES.has(fields.code);
	const allowed = Array.isArray(fields.allowed)
		? fields.allowed.flatMap((value) => name(value) ?? []).slice(0, 100)
		: [];
	const path =
		typeof fields.path === 'string' && FILTER_PATH.test(fields.path)
			? fields.path
			: undefined;
	const field = name(fields.field);
	const operator = name(fields.operator);
	const suggestion = vocabulary ? name(fields.suggestion) : undefined;
	return [
		{
			code: fields.code,
			...(path ? { path } : {}),
			...(field ? { field } : {}),
			...(operator ? { operator } : {}),
			...(vocabulary && allowed.length > 0 ? { allowed } : {}),
			...(suggestion ? { suggestion } : {}),
		},
	];
}

/**
 * Pylon answers an error as `{errors, request_id, code}` (plus `exists_id` or
 * `filter_errors` for some codes). The rebuilt body keeps the code, the
 * request id, `exists_id` and the filter problems' structured fields; its one
 * message is what Pylon documents for the code, or the status description
 * when there is no documented code.
 */
function pylonErrorBody(
	body: unknown,
	status: number,
): Record<string, unknown> {
	const fields =
		typeof body === 'object' && body !== null && !Array.isArray(body)
			? // `unknown` because an error body's fields are narrowed one by one below.
				(body as Record<string, unknown>)
			: {};
	const opaque = (value: unknown) =>
		typeof value === 'string' && OPAQUE_ID.test(value) ? value : undefined;
	const code =
		typeof fields.code === 'string' && ERROR_CODE.test(fields.code)
			? fields.code
			: undefined;
	const problems =
		code === 'invalid_filter' && Array.isArray(fields.filter_errors)
			? fields.filter_errors.slice(0, 20).flatMap(filterProblem)
			: [];
	const meaning = code ? PYLON_ERROR_CODES[code] : undefined;
	const listed = problems
		.map(
			(problem) =>
				`${problem.code}${problem.path ? ` at ${problem.path}` : ''}${
					problem.suggestion ? ` (did you mean ${problem.suggestion}?)` : ''
				}`,
		)
		.join('; ');
	const reason = meaning
		? listed
			? `${meaning}: ${listed}`
			: meaning
		: statusDescription(status);
	const requestId = opaque(fields.request_id);
	const existsId =
		code === 'duplicate_object' ? opaque(fields.exists_id) : undefined;
	return {
		...(code ? { code } : {}),
		errors: [reason],
		...(requestId ? { request_id: requestId } : {}),
		...(existsId ? { exists_id: existsId } : {}),
		...(problems.length > 0 ? { filter_errors: problems } : {}),
	};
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
 * The reason in a Pylon error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function pylonErrorMessage(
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
	const text = `Pylon ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/**
 * Strings shorter than this are matched as whole words only, down to one
 * character (a last name `Q`), so they can't take out letters or digits
 * inside other words.
 */
const WHOLE_WORD_BELOW = 6;
/** Numbers under keys like these (a phone number, a code) are scrubbed at any size. */
const SECRET_KEY =
	/pass|secret|token|credential|key$|otp|code$|phone|number|email|address|to$|from$/i;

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
	const visit = (
		value: unknown,
		depth: number,
		secret: boolean,
		sentBody = false,
	) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			if (value.length >= 1 && !found.has(value)) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			return;
		}
		// Any number in the body is customer data (a field value of 7500); in the query
		// (page sizes, limits) only five digits or more, or under a secret-looking key.
		if (
			typeof value === 'number' &&
			(secret || sentBody || Math.abs(value) >= 10_000)
		) {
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
			value.forEach((entry) => {
				if (typeof entry === 'string')
					visit(entry, depth + 1, secret, sentBody);
				else if (typeof File !== 'undefined' && entry instanceof File) {
					visit(entry.name, depth + 1, secret, sentBody);
				}
			});
			return;
		}
		if (value instanceof Uint8Array || value instanceof ArrayBuffer) return;
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				visit(inner, depth + 1, secret || SECRET_KEY.test(key), sentBody);
			}
		}
	};
	visit(request.body, 0, false, true);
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
 * A URL's query string and fragment, where signed links carry their
 * credentials: replaced, keeping the host and path (a wrong-region message
 * still names the right host). A match starts only after a space, a quote,
 * a bracket, `=` or `,`, which the URL itself can't contain, so the scan
 * never restarts inside a URL it already read.
 */
const URL_QUERY =
	/(?<=^|[\s"'(<[=,])(https?:\/\/[^\s"'<>()[\]=,?#]+)[?#][^\s"'<>]*/g;

/**
 * Patterns replaced whether the call sent them or not. When a pattern has a
 * capture group, the text it captured stays (a URL's host and path).
 */
const UNSENT: readonly (readonly [RegExp, string])[] = [
	[EMAIL, '[email]'],
	[PHONE, '[phone]'],
	[URL_QUERY, '?[REDACTED]'],
];

/**
 * Marks every sent string and every UNSENT match on the text as it came
 * back, then replaces each run of overlapping marks once, with the label of
 * its outermost mark. A sent value that holds an email still matches in
 * full, and an email that holds a sent value still goes whole.
 */
function scrubText(text: string, sent: SentString[]): string {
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
 * `<base>/accounts/4821/activities?page_size=5` → `<base>/accounts/{id}/activities?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = PYLON_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/accounts?page_size=5` → `https://…/accounts?[REDACTED]`. */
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
