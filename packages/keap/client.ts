import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Keap's HTTP API on one host: REST v2 (`/crm/rest/v2`, https://developer.keap.com/docs/restv2/),
 * the v1 routes v2 has no equivalent for (`/crm/rest/v1`: REST hooks, appointments) and the
 * Services API (`/services/v2`: deal pipelines, deals, forms). Every route takes a Personal Access
 * Token, a Service Account Key or an OAuth 2.0 access token as a Bearer token ("use it as a bearer
 * token against any Keap API endpoint", docs/resources/personal-access-tokens).
 */
export const KEAP_API_BASE = 'https://api.infusionsoft.com';

/** The OAuth authorization page (docs/resources/getting-started-oauth); `full` is the only scope. */
export const KEAP_OAUTH_AUTH_URL =
	'https://accounts.infusionsoft.com/app/oauth/authorize';

/**
 * The OAuth token endpoint. The code exchange sends the client id and secret in the body, a
 * refresh sends them as Basic auth. Access tokens last 24 hours; each refresh returns a new
 * refresh token and invalidates the old one, and a refresh token expires 45 days after it was
 * issued.
 */
export const KEAP_OAUTH_TOKEN_URL = 'https://api.infusionsoft.com/token';

export const KEAP_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const KEAP_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type KeapCallContext = {
	key: string;
	options: object;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeKeapPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Keap path value');
	}
	return encodeURIComponent(value);
}

export type KeapHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type KeapRequest = {
	method: KeapHttpMethod;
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
	/** A JSON value or a multipart form. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** The content type of a raw body. */
	mediaType?: string;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	/**
	 * Secrets this call put on the wire itself (the tenant's webhook secret in a hook URL): an
	 * error scrubs each one wherever it appears, raw or URL-encoded (Y115).
	 */
	secrets?: readonly string[];
};

function configFor(base: string, key: string) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeKeapPathValue,
		TIMEOUT: KEAP_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Keap limits each OAuth client to 1,500 calls a minute and 150,000 a day across every app it
 * reaches, and each Personal Access Token or Service Account Key to 10 a second, 240 a minute and
 * 30,000 a day, with a 25-a-second spike limit and 500 a minute per app on top
 * (docs/resources/rate-limits). Every answer carries what is left (`x-keap-product-throttle-*`
 * for the minute, `x-keap-product-quota-*` for the day); the page documents no `Retry-After`.
 * Core sleeps any `Retry-After` in full, however long, so it sends each request once
 * (`maxRetries: 0`) and `makeKeapRequest` retries a 429 itself (`keapRetryWaitMs`), never once
 * the waits of one call would pass a minute in total (BATCH-Y Y64):
 * - the day's quota is spent (`x-keap-product-quota-available: 0`): no retry; the error's
 *   `retryAfter` is the wait until the quota's expiry time;
 * - quota is left, so a throttle is spent: one retry after a second (the per-second limits),
 *   then one at the next whole minute (the minute's, which Keap gives no reset time for);
 * - no quota header (a gateway's 429): its `Retry-After`, or 1, 2 and 4 seconds.
 */
export const KEAP_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
		// The day's quota: when it is spent nothing frees up before its expiry, an epoch time
		// in milliseconds (`x-keap-product-quota-expiry-time: 1771459200000`).
		remaining: 'x-keap-product-quota-available',
		resetTime: 'x-keap-product-quota-expiry-time',
		limit: 'x-keap-product-quota-limit',
	},
};

/** How many times a 429 is retried. */
export const KEAP_MAX_RETRIES = 3;

/** The longest wait before a retry; a longer `Retry-After` fails at once. */
export const KEAP_MAX_RETRY_WAIT_MS = 60_000;

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: not a 429, out of retries, or waits that would pass a minute in all.
 */
export function keapRetryWaitMs(
	error: ApiError,
	attempt: number,
	waited = 0,
	now: number = Date.now(),
): number | undefined {
	if (error.status !== 429 || attempt > KEAP_MAX_RETRIES) return undefined;
	// The day's quota is spent: nothing frees up before its expiry, so the call fails at once.
	if (error.rateLimitRemaining === 0) return undefined;
	const wait = keapThrottleWait(error, attempt, now);
	// The minute bounds every wait of the call together, not each one (BATCH-Y Y64).
	return waited + wait > KEAP_MAX_RETRY_WAIT_MS ? undefined : wait;
}

/** The wait until the next whole minute, with a quarter second to spare. */
function untilNextMinute(now: number): number {
	return 60_000 - (now % 60_000) + 250;
}

/**
 * The wait before retry `attempt` of a 429 (see KEAP_RATE_LIMIT_CONFIG). With quota left a
 * throttle is spent, and core's `retryAfter` is the quota's expiry, hours away, so it is not used.
 */
function keapThrottleWait(
	error: ApiError,
	attempt: number,
	now: number,
): number {
	const quota = error.rateLimitRemaining;
	if (quota !== undefined && quota > 0) {
		return attempt === 1 ? 1000 : untilNextMinute(now);
	}
	return keapRetryAfter(error.retryAfter, now) ?? 1000 * 2 ** (attempt - 1);
}

/** Seconds since 1970 for 2001-09-09: a larger "seconds" value is a time, not a wait. */
const EPOCH_SECONDS_FLOOR = 1_000_000_000;

/**
 * The wait a 429's `Retry-After` asks for (BATCH-Y Y72). Keap documents none; core reads digits
 * as seconds and a date as an HTTP date. Digits that are really an epoch time (a reset time, as
 * gateways send) are read as that time, so a wait never comes out decades long.
 */
export function keapRetryAfter(
	retryAfter: number | undefined,
	now: number = Date.now(),
): number | undefined {
	if (retryAfter === undefined) return undefined;
	if (retryAfter < EPOCH_SECONDS_FLOOR * 1000) return retryAfter;
	return Math.max(0, retryAfter - now);
}

function mediaTypeFor(options: KeapRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	if (typeof FormData !== 'undefined' && body instanceof FormData) {
		return undefined;
	}
	return 'application/json';
}

/**
 * Sends one Keap call through core's transport; retries a 429 as
 * `keapRetryWaitMs` allows and raises `ApiError` with the status.
 */
export async function makeKeapRequest(
	ctx: KeapCallContext,
	options: KeapRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('keap', 'api_key');
	}
	const base = KEAP_API_BASE;
	let key = ctx.key;
	let config = configFor(base, key);
	let refreshed = false;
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
				rateLimitConfig: KEAP_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			// Refreshing a Keap token ends the old access token at once, so another process's
			// refresh can leave this call with a dead one. Keap ran nothing on a 401: refresh
			// once and send the same request again, for writes too (Y94). Core's own 401 retry
			// covers reads only and is skipped once this one ran.
			const refresh = (ctx as { _refreshAuth?: unknown })._refreshAuth;
			if (
				!refreshed &&
				error instanceof ApiError &&
				error.status === 401 &&
				typeof refresh === 'function'
			) {
				refreshed = true;
				key = await (refresh as () => Promise<string>)();
				config = configFor(base, key);
				continue;
			}
			const wait =
				error instanceof ApiError
					? keapRetryWaitMs(error, attempt, waited)
					: undefined;
			if (wait !== undefined) {
				waited += wait;
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			if (error instanceof ApiError) {
				throw withoutRequestData(
					error,
					key,
					base,
					options.plain,
					options.secrets,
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
 * Core keeps the sent body on `ApiError.request`. Keap requests and responses carry private customer data (contacts, emails, orders, payments and notes) so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Keap quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Keap's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = KEAP_API_BASE,
	plain: ReadonlySet<string> = new Set(),
	secrets: readonly string[] = [],
): ApiError {
	const credentials = credentialStrings(error.request);
	for (const secret of secrets) {
		if (!HAS_WORD.test(secret)) continue;
		credentials.add(secret);
		credentials.add(encodeURIComponent(secret));
	}
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		// A credential (a webhook secret the plugin sent) is matched anywhere, like the key,
		// whatever its length and even when it is also a schema name.
		...[...credentials].map((text) => ({ text, wholeWord: false })),
		...sentStrings(error.request).filter(
			({ text }) => !credentials.has(text) && !isPlainValue(text, plain),
		),
	].sort((a, b) => b.text.length - a.text.length);
	// A `secret=` value is masked whatever its order or encoding in the URL Keap quotes.
	const body = withoutHookSecrets(
		scrubSent(withoutEchoedValues(error.body), sent),
	);
	const message = keapErrorMessage(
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
			retryAfter:
				error.status === 429 && (error.rateLimitRemaining ?? 0) > 0
					? untilNextMinute(Date.now())
					: keapRetryAfter(error.retryAfter),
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
 * The reason in a Keap error body: the gateway's `fault` (an expired token, a spent quota), a
 * REST `message` (v2 also names the resource in `details`), OAuth's `error` and
 * `error_description`, or `detail` / `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function keapErrorMessage(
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
	// `error_description` ({"error": "invalid_grant", "error_description": "..."}).
	const pairReason =
		typeof fields.error === 'string' &&
		typeof fields.error_description === 'string' &&
		fields.error_description.trim().length > 0
			? `${fields.error.trim()}: ${fields.error_description.trim()}`
			: undefined;
	let reason =
		pairReason ??
		faultReason(fields.fault) ??
		textOf(fields.message) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	// v2's machine code (`{"code": 400, "message": "…", "status": "INVALID_ARGUMENT"}`).
	if (
		reason &&
		typeof fields.status === 'string' &&
		/^[A-Z][A-Z_]+$/.test(fields.status)
	) {
		reason = `${reason} (${fields.status})`;
	}
	const text = `Keap ${status}: ${reason || statusText || 'request failed'}`;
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

/** Keap's own domains (BATCH-Y Y97): its hosts and role addresses are never scrubbed. */
const VENDOR_DOMAINS: readonly string[] = ['infusionsoft.com', 'keap.com'];

/**
 * A host on Keap's domains, or a role address there (`support@`, `api@`): a reason that points at
 * Keap's docs or support keeps them even when the caller sent the same word. A person's address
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
		if (typeof FormData !== 'undefined' && value instanceof FormData) {
			// Text fields and file names; file contents are never read.
			value.forEach((entry, name) => {
				if (typeof entry === 'string')
					visit(
						entry,
						depth + 1,
						secret || isSecretKey(name),
						sentBody,
						isIdentifierKey(name),
					);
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

/**
 * The route the call took, without the caller's values:
 * `<base>/crm/rest/v2/affiliates/4821?page_size=5` → `<base>/crm/rest/v2/affiliates/{id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = KEAP_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/crm/rest/v2/affiliates?page_size=5` → `https://…/crm/rest/v2/affiliates?[REDACTED]`. */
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
 * Keap's gateway answers an expired token or a spent quota with a fault, not a REST error:
 * `{"fault": {"faultstring": "Invalid Access Token", "detail": {"errorcode":
 * "keymanagement.service.invalid_access_token"}}}` reads as `Invalid Access Token
 * (keymanagement.service.invalid_access_token)`.
 */
// `unknown` because the fault is untrusted provider JSON.
function faultReason(fault: unknown): string | undefined {
	if (typeof fault !== 'object' || fault === null || Array.isArray(fault)) {
		return undefined;
	}
	// `unknown` because the fault's fields are narrowed one by one.
	const fields = fault as Record<string, unknown>;
	const text = textOf(fields.faultstring);
	if (!text) return undefined;
	const detail = fields.detail;
	const code =
		typeof detail === 'object' && detail !== null && !Array.isArray(detail)
			? textOf((detail as Record<string, unknown>).errorcode)
			: undefined;
	return code ? `${text} (${code})` : text;
}

/**
 * The `secret` query value of a REST hook URL (the tenant's webhook secret, X60), raw or
 * URL-encoded (`%3Fsecret%3D…`), wherever the URL sits in a text (Y115).
 */
const HOOK_URL_SECRET = /((?:[?&]|%3F|%26)secret(?:=|%3D))[^&#\s"'<>]*/gi;

/**
 * A REST hook subscription with the `secret` of its URL hidden:
 * `https://hooks.acme.example/corsair/webhooks?tenantId=acme&secret=[REDACTED]`. Keap answers the
 * URL as it was registered, and the secret is what Corsair's webhook route checks deliveries
 * against, so no answer shows it (Y27, Y44).
 */
// `unknown` because the answer is untrusted provider JSON until its schema parses it.
export function withoutHookSecrets(answer: unknown, depth = 0): unknown {
	// Every string at any depth (Y84): an answer of an unexpected shape still loses the secret.
	if (typeof answer === 'string') {
		return answer.replace(HOOK_URL_SECRET, `$1${REDACTED}`);
	}
	if (depth > 32 || typeof answer !== 'object' || answer === null)
		return answer;
	if (Array.isArray(answer)) {
		return answer.map((item) => withoutHookSecrets(item, depth + 1));
	}
	// `unknown` because the subscription's other fields keep their provider types.
	return Object.fromEntries(
		Object.entries(answer as Record<string, unknown>).map(([name, value]) => [
			name,
			withoutHookSecrets(value, depth + 1),
		]),
	);
}

/**
 * The URL a REST hook subscription registers. It names the call's tenant (`tenantId`, set for any
 * tenant but the default one and replacing a caller's value): a hook of another tenant would
 * otherwise run as the default tenant and fail Keap's check with its secret (review 6 #4).
 * Keap signs no delivery, so the tenant's webhook secret, as the `secret` query value, is how
 * Corsair's webhook route tells Keap's posts from anyone else's. It goes only to the origin of
 * `corsairUrl` (the plugin's `webhookUrl` option, set by the app): a host holding the secret
 * could post forged deliveries to Corsair, so a hook to any other host, or any hook when the
 * option is unset, is registered without it (and without a `secret` the caller put there).
 */
export function keapHookUrl(
	url: string,
	secret: string,
	tenantId = 'default',
	corsairUrl?: string,
): string {
	let parsed: URL;
	try {
		parsed = new URL(url);
	} catch {
		throw new Error('Keap hookUrl must be an absolute https URL');
	}
	if (parsed.protocol !== 'https:') {
		throw new Error('Keap hookUrl must be an absolute https URL');
	}
	if (tenantId === 'default') parsed.searchParams.delete('tenantId');
	else parsed.searchParams.set('tenantId', tenantId);
	if (corsairUrl && parsed.origin === keapCorsairOrigin(corsairUrl)) {
		parsed.searchParams.set('secret', secret);
	} else {
		parsed.searchParams.delete('secret');
	}
	return parsed.toString();
}

/** The origin of the plugin's `webhookUrl` option, which must be an absolute https URL. */
function keapCorsairOrigin(url: string): string {
	let parsed: URL;
	try {
		parsed = new URL(url);
	} catch {
		throw new Error('Keap webhookUrl option must be an absolute https URL');
	}
	if (parsed.protocol !== 'https:') {
		throw new Error('Keap webhookUrl option must be an absolute https URL');
	}
	return parsed.origin;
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

/** Nine digits written as a US Social Security number (`123-45-6789`, `123456789`). */
const SSN = /(?<![0-9])[0-9]{3}-?[0-9]{2}-?[0-9]{4}(?![0-9])/g;

/**
 * An answer with every SSN-shaped value inside a `custom_fields` list or map masked (Y100,
 * review 6 #5). Keap has a "Social Security Number" custom field type, and its content comes back
 * whole on contact reads and writes; the plugin doesn't look up which fields have that type, so it
 * masks the shape in every custom field value.
 */
// `unknown` because the answer is untrusted provider JSON until its schema parses it.
export function withoutSsns(
	answer: unknown,
	inCustomFields = false,
	depth = 0,
): unknown {
	if (typeof answer === 'string') {
		return inCustomFields ? answer.replace(SSN, REDACTED) : answer;
	}
	if (depth > 32 || typeof answer !== 'object' || answer === null)
		return answer;
	if (Array.isArray(answer)) {
		return answer.map((item) => withoutSsns(item, inCustomFields, depth + 1));
	}
	// `unknown` because the record's other fields keep their provider types.
	return Object.fromEntries(
		Object.entries(answer as Record<string, unknown>).map(([name, value]) => [
			name,
			withoutSsns(
				value,
				inCustomFields || name === 'custom_fields' || name === 'customFields',
				depth + 1,
			),
		]),
	);
}
