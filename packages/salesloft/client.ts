import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Salesloft's REST API v2 (https://developers.salesloft.com/docs/api/). Every route takes an API
 * key or an OAuth 2.0 access token as a Bearer token in the `Authorization` header, and JSON
 * bodies ("We recommend making JSON requests against our API", api-basics/request-response-format).
 */
export const SALESLOFT_API_BASE = 'https://api.salesloft.com/v2';

/** The OAuth authorization page (developers.salesloft.com/docs/platform/api-basics/oauth-authentication). */
export const SALESLOFT_OAUTH_AUTH_URL =
	'https://accounts.salesloft.com/oauth/authorize';

/**
 * The OAuth token endpoint: code exchange and refresh, with the client id and secret in the body.
 * Each refresh revokes every older refresh token ("Upon receipt of a refresh token, all old
 * refresh tokens are revoked").
 */
export const SALESLOFT_OAUTH_TOKEN_URL =
	'https://accounts.salesloft.com/oauth/token';

/**
 * Answer fields dropped by route, inside each record (`[]` = every item): a webhook
 * subscription's `callback_token` (the HMAC key Salesloft signs deliveries with), call recording
 * links (`recordings[].url`, `recording.url`: call audio, which `calls.getRecordingLinks` and
 * `callDataRecords.getRecordingLink` return with approval) and an audit report's `download_url`
 * ("The download url from aws") on its list and create answers (`auditReports.get` returns it,
 * with approval).
 */
const CREDENTIAL_PATHS: Readonly<Record<string, readonly string[]>> = {
	'/webhook_subscriptions': ['callback_token'],
	'/webhook_subscriptions/{id}': ['callback_token'],
	'/activities/calls': ['recordings[].url'],
	'/activities/calls/{id}': ['recordings[].url'],
	'/call_data_records': ['recording.url'],
	'/call_data_records/{id}': ['recording.url'],
	'/audit_reports': ['download_url'],
};

/**
 * Operations named apart from the Salesloft route they call (Y54): the same record as the plain
 * read, with the links that read leaves out.
 */
export const SALESLOFT_ROUTE_ALIASES: Readonly<Record<string, string>> = {
	'/activities/calls/{id}/recordings': '/activities/calls/{id}',
	'/call_data_records/{id}/recording': '/call_data_records/{id}',
};

export const SALESLOFT_DEFAULT_TIMEOUT_MS = 60_000;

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
export type SalesloftCallContext = {
	key: string;
	options: object;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeSalesloftPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Salesloft path value');
	}
	return encodeURIComponent(value);
}

export type SalesloftHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type SalesloftRequest = {
	method: SalesloftHttpMethod;
	/**
	 * Names and allowed values the operation's schema declares: an error that
	 * quotes one back keeps it (they are never the caller's data).
	 */
	plain?: ReadonlySet<string>;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** The content type of a raw body. */
	mediaType?: string;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
};

function configFor(base: string, key: string) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeSalesloftPathValue,
		TIMEOUT: SALESLOFT_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Salesloft charges each team "600 cost per minute" (api-basics/rate-limits): each route costs
 * 1, a page number above 100 costs 3 to 30, and every answer carries the cost and what is left
 * (`x-ratelimit-endpoint-cost`, `x-ratelimit-remaining-minute`). The rate-limit page documents no
 * `Retry-After` and no reset time. Core sleeps any `Retry-After` in full, however long, so it
 * sends each request once (`maxRetries: 0`) and `makeSalesloftRequest` retries a 429 itself: up
 * to three times, after 1, 2 and 4 seconds (or a `Retry-After`, see `salesloftRetryAfter`), and
 * never once the waits of one call would pass a minute in total (the window the limit counts).
 * That 429 reaches the caller at once with its `retryAfter`.
 */
export const SALESLOFT_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
		remaining: 'x-ratelimit-remaining-minute',
	},
};

/** How many times a 429 is retried. */
export const SALESLOFT_MAX_RETRIES = 3;

/** The longest wait before a retry; a longer `Retry-After` fails at once. */
export const SALESLOFT_MAX_RETRY_WAIT_MS = 60_000;

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: not a 429, out of retries, or waits that would pass a minute in all
 * (the limit's window).
 */
export function salesloftRetryWaitMs(
	error: ApiError,
	attempt: number,
	waited = 0,
): number | undefined {
	if (error.status !== 429 || attempt > SALESLOFT_MAX_RETRIES) return undefined;
	const wait =
		salesloftRetryAfter(error.retryAfter) ?? 1000 * 2 ** (attempt - 1);
	// The minute bounds every wait of the call together, not each one (BATCH-Y Y64).
	return waited + wait > SALESLOFT_MAX_RETRY_WAIT_MS ? undefined : wait;
}

/** Seconds since 1970 for 2001-09-09: a larger "seconds" value is a time, not a wait. */
const EPOCH_SECONDS_FLOOR = 1_000_000_000;

/**
 * The wait a 429's `Retry-After` asks for. Salesloft documents none; core reads digits as
 * seconds and a date as an HTTP date. Digits that are really an epoch time (a reset time, as
 * some APIs send) are read as that time, so a wait never comes out decades long.
 */
export function salesloftRetryAfter(
	retryAfter: number | undefined,
	now: number = Date.now(),
): number | undefined {
	if (retryAfter === undefined) return undefined;
	if (retryAfter < EPOCH_SECONDS_FLOOR * 1000) return retryAfter;
	return Math.max(0, retryAfter - now);
}

function mediaTypeFor(options: SalesloftRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

/**
 * Sends one Salesloft call through core's transport; retries a 429 as
 * `salesloftRetryWaitMs` allows and raises `ApiError` with the status.
 */
export async function makeSalesloftRequest(
	ctx: SalesloftCallContext,
	options: SalesloftRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('salesloft', 'api_key');
	}
	const base = SALESLOFT_API_BASE;
	const config = configFor(base, ctx.key);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: salesloftQuery(options.query),
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		try {
			return await request<unknown>(config, requestOptions, {
				rateLimitConfig: SALESLOFT_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			const wait =
				error instanceof ApiError
					? salesloftRetryWaitMs(error, attempt, waited)
					: undefined;
			if (wait !== undefined) {
				waited += wait;
				await new Promise((done) => setTimeout(done, wait));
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
 * Core keeps the sent body on `ApiError.request`. Salesloft requests and responses carry private sales data (people, emails, calls, notes and deals) so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Salesloft quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Salesloft's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = SALESLOFT_API_BASE,
	plain: ReadonlySet<string> = new Set(),
): ApiError {
	const credentials = credentialStrings(error.request);
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		// A credential (a webhook secret the plugin sent) is matched anywhere, like the key,
		// whatever its length and even when it is also a schema name.
		...[...credentials].map((text) => ({ text, wholeWord: false })),
		...sentStrings(error.request).filter(
			({ text }) => !credentials.has(text) && !isPlainValue(text, plain),
		),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(error.body), sent);
	const message = salesloftErrorMessage(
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
			query: redactedQuery(error.request.query),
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
			retryAfter: salesloftRetryAfter(error.retryAfter),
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
 * The reason in a Salesloft error body: `error` (403 and 404: "a singular error
 * message"; a code beside `error_description` from OAuth), `errors` (422: each field
 * and its messages), `message`, `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function salesloftErrorMessage(
	status: number,
	statusText: string,
	body: unknown,
): string {
	const fields =
		typeof body === 'object' && body !== null && !Array.isArray(body)
			? // `unknown` because an error body's fields are narrowed one by one below.
				(body as Record<string, unknown>)
			: {};
	// `error` with its explanation beside it: an OAuth 2 error (RFC 6749 section 5.2) puts it in
	// `error_description` ({"error": "invalid_grant", "error_description": "The provided
	// authorization grant is invalid, ..."}, api-basics/oauth-authentication).
	const pairReason =
		typeof fields.error === 'string' &&
		typeof fields.error_description === 'string' &&
		fields.error_description.trim().length > 0
			? `${fields.error.trim()}: ${fields.error_description.trim()}`
			: undefined;
	let reason =
		pairReason ??
		textOf(fields.message) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		fieldErrorsText(fields.errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `Salesloft ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/**
 * Strings shorter than this are matched as whole words only, down to one
 * character (a last name `Q`), so they can't take out letters or digits
 * inside other words.
 */
const WHOLE_WORD_BELOW = 6;
/** A key's name segments: `apiKey`, `api_key` and `API-Key` all give `api`, `key`. */
function keySegments(key: string): string[] {
	return key
		.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter((segment) => segment.length > 0);
}

/** Name segments that mark a credential wherever they stand (BATCH-Y Y78). */
const CREDENTIAL_SEGMENTS: ReadonlySet<string> = new Set([
	'apikey',
	'credential',
	'credentials',
	'otp',
	'pass',
	'passcode',
	'passphrase',
	'passwd',
	'password',
	'pin',
	'secret',
	'signature',
	'token',
]);

/** Segments before a final `key` that make it a field's or a request's own name, not a secret. */
const NAMED_KEYS: ReadonlySet<string> = new Set([
	'event',
	'foreign',
	'group',
	'idempotency',
	'lookup',
	'partition',
	'primary',
	'sort',
	'upsert',
]);

/** Segments before a final `code` that make it a one-time or access code (`otp_code`, `auth_code`). */
const SECRET_CODES: ReadonlySet<string> = new Set([
	'access',
	'auth',
	'authorization',
	'confirmation',
	'mfa',
	'otp',
	'recovery',
	'reset',
	'security',
	'verification',
]);

/** Segments that name a person's contact details. */
const PERSONAL_SEGMENTS: ReadonlySet<string> = new Set([
	'address',
	'email',
	'fax',
	'mobile',
	'phone',
	'ssn',
]);

/** Segments before a final `number` that make it a personal or account number (`card_number`). */
const PERSONAL_NUMBERS: ReadonlySet<string> = new Set([
	'account',
	'card',
	'fax',
	'iban',
	'id',
	'licence',
	'license',
	'mobile',
	'passport',
	'phone',
	'routing',
	'social',
	'tax',
	'vat',
]);

/**
 * A key whose value is a credential (BATCH-Y Y78), judged by whole name segments: a secret word
 * (`client_secret`, `access_token`, `password`), a final `key` that is not a field's own name
 * (`api_key`, `privateKey`; not `sort_key`) or a one-time code (`otp_code`). `max_tokens`,
 * `keyword` and `passive` are not credentials.
 */
function isCredentialKey(key: string): boolean {
	const segments = keySegments(key);
	if (segments.some((segment) => CREDENTIAL_SEGMENTS.has(segment))) return true;
	const last = segments[segments.length - 1] ?? '';
	const before = segments[segments.length - 2] ?? '';
	if (last === 'key') return !NAMED_KEYS.has(before);
	return last === 'code' && SECRET_CODES.has(before);
}

/**
 * A key whose numbers are scrubbed at any size: a credential, a person's contact detail
 * (`phone`, `email_address`, a `to` or `from`), a personal or account number (`card_number`,
 * `tax_number`) or a postal code. `page_number` and `country_code` are not.
 */
function isSecretKey(key: string): boolean {
	if (isCredentialKey(key)) return true;
	const segments = keySegments(key);
	if (segments.some((segment) => PERSONAL_SEGMENTS.has(segment))) return true;
	const last = segments[segments.length - 1] ?? '';
	const before = segments[segments.length - 2] ?? '';
	if (last === 'to' || last === 'from') return true;
	if (last === 'number') return PERSONAL_NUMBERS.has(before);
	return last === 'code' && (before === 'postal' || before === 'zip');
}

/** A key that names a record (`id`, `contact_id`, `tagIds`): its values are scrubbed at any length. */
function isIdentifierKey(key: string): boolean {
	const last = keySegments(key).pop() ?? '';
	return last === 'id' || last === 'ids' || last === 'uuid';
}

/**
 * Sent values shorter than this are kept in an error unless they sit in an identifier or
 * secret field (BATCH-Y Y49 addendum): a country `US` or a page size of `50` would otherwise
 * erase the same word from the vendor's reason.
 */
const SCRUB_FROM_LENGTH = 3;

/**
 * A sent value worth looking for in a reason: one with a letter or digit. A space, `-`, `,` or
 * `""` occurs all over any message, so scrubbing it would garble the reason (BATCH-Y Y106).
 */
const HAS_WORD = /[\p{L}\p{N}]/u;

/**
 * Maps whose keys are a team's own labels (`custom_fields: {"Footprint": ""}`): a label is never
 * read as a field name, so "Password hint" or "Footprint" doesn't make its value a credential.
 */
const LABEL_MAPS: ReadonlySet<string> = new Set([
	'custom_fields',
	'customFields',
]);

/** Salesloft's own domains (BATCH-Y Y97): its hosts and role addresses are never scrubbed. */
const VENDOR_DOMAINS: readonly string[] = ['salesloft.com'];

/**
 * A host on Salesloft's domains, or a role address there (`support@`, `api@`): a reason that points at
 * Salesloft's docs or support keeps them even when the caller sent the same word. A person's address
 * at those domains is still an email and goes.
 */
const VENDOR_ADDRESS = new RegExp(
	`(?<![@A-Za-z0-9._%+-])(?:(?:support|help|api|developers?|dev|noreply|no-reply|privacy|security|billing|team|hello|info|success|contact)@)?(?:[A-Za-z0-9-]+\\.)*(?:${VENDOR_DOMAINS.map(escapeRegExp).join('|')})(?![A-Za-z0-9-]|\\.[A-Za-z0-9-])`,
	'gi',
);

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
		identifier = false,
		labels = false,
	) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			const kept = value.length < SCRUB_FROM_LENGTH && !secret && !identifier;
			if (HAS_WORD.test(value) && !kept && !found.has(value)) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			return;
		}
		// Any number in the body is customer data (a field value of 7500); in the query
		// (page sizes, limits) only five digits or more, or under a secret-looking key.
		if (typeof value === 'number' && (secret || identifier)) {
			const text = String(value);
			if (!found.has(text)) found.set(text, true);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value)
				visit(item, depth + 1, secret, sentBody, identifier);
			return;
		}
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				visit(
					inner,
					depth + 1,
					secret || (!labels && isSecretKey(key)),
					sentBody,
					!labels && isIdentifierKey(key),
					LABEL_MAPS.has(key),
				);
			}
		}
	};
	visit(request.body, 0, false, true);
	visit(request.query, 0, false);
	visit(request.path, 0, false);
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
 * Marks every sent string and every UNSENT match on the text as it came
 * back, then replaces each run of overlapping marks once, with the label of
 * its outermost mark. A sent value that holds an email still matches in
 * full, and an email that holds a sent value still goes whole.
 */
function scrubText(text: string, sent: SentString[]): string {
	// Spans of the vendor's own hosts and role addresses: no mark may touch them (Y97).
	const vendor = [...text.matchAll(VENDOR_ADDRESS)].map((match) => ({
		start: match.index ?? 0,
		end: (match.index ?? 0) + match[0].length,
	}));
	// Y117: a mark keeps its parts outside those spans, so a sent value that holds the
	// vendor's address still loses the rest ("Private Client support@…").
	const outsideVendor = (mark: {
		start: number;
		end: number;
		label: string;
	}) => {
		const parts: (typeof mark)[] = [];
		let from = mark.start;
		for (const span of vendor) {
			if (span.end <= from || span.start >= mark.end) continue;
			parts.push({ ...mark, start: from, end: span.start });
			from = span.end;
		}
		parts.push({ ...mark, start: from, end: mark.end });
		return parts
			.map((part) => {
				const piece = text.slice(part.start, part.end);
				const lead = piece.length - piece.trimStart().length;
				const tail = piece.length - piece.trimEnd().length;
				return { ...part, start: part.start + lead, end: part.end - tail };
			})
			.filter((part) => HAS_WORD.test(text.slice(part.start, part.end)));
	};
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
		// An empty needle matches at every index and never moves on (BATCH-Y Y91); one with no
		// letter or digit (" ", "-", ",") matches all over the reason and garbles it (Y106).
		if (!HAS_WORD.test(item.text)) continue;
		if (item.wholeWord) {
			const pattern = new RegExp(
				`(?<![A-Za-z0-9]|[0-9][.,])${escapeRegExp(item.text)}(?![A-Za-z0-9]|[.,][0-9])`,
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
	const [first, ...rest] = marks
		.flatMap(outsideVendor)
		.sort((a, b) => a.start - b.start || b.end - a.end);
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

/** Bracketed query-key parts that are Salesloft's own operators, never the caller's data. */
const QUERY_KEY_OPERATORS: ReadonlySet<string> = new Set([
	'',
	'gt',
	'gte',
	'lt',
	'lte',
	'_starts_with',
	'_not_in',
]);

/**
 * The query with every value redacted, and every bracketed key part that is not an operator
 * too: `custom_fields[Lead Source]` names a customer's own field, so the error keeps
 * `custom_fields[REDACTED]`; `updated_at[gt]` and `ids[]` stay as they are.
 */
function redactedQuery(
	// `unknown` because query values are validated scalars or lists.
	values: Record<string, unknown> | undefined,
): Record<string, string> | undefined {
	if (values === undefined) return undefined;
	return Object.fromEntries(
		Object.keys(values).map((key) => [
			key.replace(/\[([^\]]*)\]/g, (part, inner: string) =>
				QUERY_KEY_OPERATORS.has(inner) ? part : REDACTED,
			),
			REDACTED,
		]),
	);
}

/**
 * The route the call took, without the caller's values:
 * `<base>/account_stages/4821?page_size=5` → `<base>/account_stages/{id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = SALESLOFT_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/account_stages?page_size=5` → `https://…/account_stages?[REDACTED]`. */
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

/**
 * A 422's `errors` map, `{"email_address": ["is already taken"], "first_name": ["is required"]}`,
 * as `email_address: is already taken; first_name: is required` (five fields at most).
 */
// `unknown` because the error body is untrusted provider JSON.
function fieldErrorsText(errors: unknown): string | undefined {
	if (typeof errors !== 'object' || errors === null || Array.isArray(errors)) {
		return undefined;
	}
	const parts = Object.entries(errors)
		.map(([field, messages]) => {
			const list = (Array.isArray(messages) ? messages : [messages]).filter(
				(message): message is string =>
					typeof message === 'string' && message.trim().length > 0,
			);
			return list.length > 0 ? `${field}: ${list.join(', ')}` : undefined;
		})
		.filter((part): part is string => part !== undefined)
		.slice(0, 5);
	return parts.length > 0 ? parts.join('; ') : undefined;
}

/**
 * The query with Rails brackets (api-basics/filtering-paging-sorting): a list goes out as
 * repeated `key[]` values (`ids[]=1&ids[]=2`), a map as `key[inner]` (`updated_at[gt]=...`,
 * `name[_starts_with]=Hea`, `custom_fields[Lead Source]=Webinar`), and a list inside a map as
 * `key[inner][]` (`tag_id[_not_in][]=123`).
 */
// `unknown` because query values are validated scalars, lists or maps.
export function salesloftQuery(
	query: Record<string, unknown> | undefined,
): Record<string, unknown> | undefined {
	if (query === undefined) return undefined;
	// `unknown` because each value keeps its validated scalar type.
	const flat: Record<string, unknown> = {};
	// `unknown` because the walk goes through validated maps and lists.
	const walk = (key: string, value: unknown) => {
		if (value === undefined || value === null) return;
		if (Array.isArray(value)) {
			flat[`${key}[]`] = value.map(String);
			return;
		}
		if (typeof value === 'object') {
			for (const [inner, innerValue] of Object.entries(value)) {
				walk(`${key}[${inner}]`, innerValue);
			}
			return;
		}
		flat[key] = value;
	};
	for (const [key, value] of Object.entries(query)) walk(key, value);
	return flat;
}

// `unknown` because the record is untrusted provider JSON until its schema parses it.
function dropPath(record: unknown, dotted: string): unknown {
	if (typeof record !== 'object' || record === null || Array.isArray(record)) {
		return record;
	}
	const [head = '', ...rest] = dotted.split('.');
	const many = head.endsWith('[]');
	const name = many ? head.slice(0, -2) : head;
	// `unknown` because the record's fields keep their provider types.
	const copy = { ...(record as Record<string, unknown>) };
	if (!(name in copy)) return record;
	if (rest.length === 0) {
		delete copy[name];
		return copy;
	}
	const inner = copy[name];
	copy[name] =
		many && Array.isArray(inner)
			? inner.map((item) => dropPath(item, rest.join('.')))
			: dropPath(inner, rest.join('.'));
	return copy;
}

/**
 * A record without the credential fields its route drops (CREDENTIAL_PATHS). Webhook deliveries
 * of the same records use it too (Y44).
 */
// `unknown` because the record is untrusted provider JSON until its schema parses it.
export function withoutCredentialFields(
	route: string,
	record: unknown,
): unknown {
	let result = record;
	for (const dotted of CREDENTIAL_PATHS[route] ?? []) {
		result = dropPath(result, dotted);
	}
	return result;
}

/**
 * The answer as the output schema reads it: `{data}` (and `metadata` on lists), each record less
 * its route's credential fields. Salesloft wraps every answer that has a body ("The key that all
 * returned data lives under is called data and will be provided in all responses that have a
 * body"); an answer that comes back bare is wrapped the same way.
 */
// `unknown` because the answer is untrusted provider JSON until its schema parses it.
export function salesloftAnswer(route: string, answer: unknown): unknown {
	const wrapped =
		typeof answer === 'object' &&
		answer !== null &&
		!Array.isArray(answer) &&
		'data' in answer
			? // `unknown` because the document's members are read one by one.
				{ ...(answer as Record<string, unknown>) }
			: { data: answer };
	wrapped.data = Array.isArray(wrapped.data)
		? wrapped.data.map((record) => withoutCredentialFields(route, record))
		: withoutCredentialFields(route, wrapped.data);
	return wrapped;
}

/**
 * A sent string that is only names or allowed values from the operation's schema (`name`,
 * `-updated_at`, `created_at,name`): the vendor's reason may quote it, and it is never data.
 */
function isPlainValue(text: string, plain: ReadonlySet<string>): boolean {
	if (plain.size === 0 || text.length === 0) return false;
	return text
		.split(',')
		.every((part) => plain.has(part.trim().replace(/^[-+]/, '')));
}

/**
 * Strings this call sent under a credential key. They are scrubbed from an
 * error even when the same text is also a schema name or allowed value.
 */
function credentialStrings(request: ApiError['request']): Set<string> {
	const found = new Set<string>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (
		value: unknown,
		depth: number,
		credential: boolean,
		labels = false,
	) => {
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			if (credential && HAS_WORD.test(value)) found.add(value);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, credential);
			return;
		}
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				visit(
					inner,
					depth + 1,
					credential || (!labels && isCredentialKey(key)),
					LABEL_MAPS.has(key),
				);
			}
		}
	};
	visit(request.body, 0, false);
	visit(request.query, 0, false);
	visit(request.headers, 0, false);
	return found;
}
