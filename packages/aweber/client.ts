import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * AWeber's HTTP API (https://api.aweber.com/). Every route takes the account's
 * OAuth 2 access token as `Authorization: Bearer <token>`.
 */
export const AWEBER_API_BASE = 'https://api.aweber.com/1.0';

export const AWEBER_DEFAULT_TIMEOUT_MS = 60_000;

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
export type AWeberCallContext = {
	key: string;
	options: object;
	/** Core's token refresh for this call (OAuth 2): one refresh per call. */
	_refreshAuth?: () => Promise<string>;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeAWeberPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid AWeber path value');
	}
	return encodeURIComponent(value);
}

export type AWeberHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type AWeberRequest = {
	method: AWeberHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value or URL-encoded fields. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** The content type of a raw body. */
	mediaType?: string;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	/**
	 * A response header that stands in for the body on success: AWeber's
	 * creates answer with an empty body and the record's URL in `Location`.
	 */
	responseHeader?: string;
	/**
	 * Caller strings that aren't values the transport can see: map keys
	 * (metadata keys). Scrubbed from error bodies like the
	 * values sent.
	 */
	sensitive?: string[];
	/**
	 * Sent values that are the vendor's own words (enum members, `true`/`false`):
	 * left in error text, so a reason that lists the allowed values survives.
	 */
	plain?: readonly string[];
};

function configFor(base: string, key: string) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeAWeberPathValue,
		TIMEOUT: AWEBER_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core sleeps any `Retry-After` in full, however long (an hourly or daily
 * reset), so it sends each request once (`maxRetries: 0`) and
 * `makeAWeberRequest` retries a rate limit itself: AWeber's 403 "Rate Limit
 * Error" after 5, 10 and 20 seconds, and a 429 up to three times after
 * `Retry-After` (seconds) or 1, 2 and 4 seconds, never when the wait would
 * pass a minute. That 429 reaches the caller at once with its `retryAfter`.
 */
export const AWEBER_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	// AWeber documents no X-RateLimit-* headers, and core would let a reset
	// header replace Retry-After: only Retry-After is read.
	headerNames: {
		retryAfter: 'retry-after',
	},
};

/** How many times a rate-limited call is retried. */
export const AWEBER_MAX_RETRIES = 3;

/** The longest wait before a retry; a longer `Retry-After` fails at once. */
export const AWEBER_MAX_RETRY_WAIT_MS = 60_000;

/**
 * AWeber's rate-limit answer: 403 `ForbiddenError` with the message "Rate
 * Limit Error", not 429 (api.aweber.com, Troubleshooting and FAQ: 120
 * requests a minute per customer account). Other 403s (a suspended account,
 * a missing "Manage Email" permission) are not rate limits.
 */
// `unknown` because the error body is untrusted provider JSON.
export function isAWeberRateLimit(status: number, body: unknown): boolean {
	if (status !== 403 || typeof body !== 'object' || body === null) {
		return false;
	}
	// `unknown` because the nested error object is narrowed below.
	const error = (body as Record<string, unknown>).error;
	if (typeof error !== 'object' || error === null) return false;
	const message = (error as Record<string, unknown>).message;
	return typeof message === 'string' && /rate limit error/i.test(message);
}

/**
 * The 403s AWeber's Troubleshooting page says to "try again using an
 * exponential backoff": not a sign-in problem, so never a reconnect.
 */
const AWEBER_TRY_LATER =
	/the email address provided cannot be accepted at this time|this account is not accepting requests at this time|your request cannot be processed at this time/i;

/** One of AWeber's documented "try again later" 403s. */
// `unknown` because the error body is untrusted provider JSON.
export function isAWeberTryLater(status: number, body: unknown): boolean {
	return (
		status === 403 &&
		AWEBER_TRY_LATER.test(aweberErrorMessage(status, '', body))
	);
}

/**
 * The waits before retrying AWeber's 403 rate limit, which carries no
 * Retry-After: 5, 10 and 20 seconds, 35 in all, inside the one-minute window.
 */
export const AWEBER_RATE_LIMIT_WAITS_MS: readonly number[] = [
	5_000, 10_000, 20_000,
];

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: AWeber's 403 rate limit (AWEBER_RATE_LIMIT_WAITS_MS), or a 429
 * after its Retry-After or 1, 2 and 4 seconds; never past three retries or a
 * wait past a minute.
 */
export function aWeberRetryWaitMs(
	error: ApiError,
	attempt: number,
): number | undefined {
	if (attempt > AWEBER_MAX_RETRIES) return undefined;
	if (isAWeberRateLimit(error.status, error.body)) {
		return AWEBER_RATE_LIMIT_WAITS_MS[attempt - 1];
	}
	// A "try again later" 403 is retried on reads; a write may be refused for
	// its own content (the email address), so it is reported instead.
	if (
		error.request?.method === 'GET' &&
		isAWeberTryLater(error.status, error.body)
	) {
		return AWEBER_RATE_LIMIT_WAITS_MS[attempt - 1];
	}
	// A 5xx on a read: 1 and 2 seconds, twice at most. A write may already
	// have happened, and AWeber documents no idempotency keys.
	if (error.status >= 500) {
		return error.request?.method === 'GET' && attempt <= 2
			? 1000 * 2 ** (attempt - 1)
			: undefined;
	}
	if (error.status !== 429) return undefined;
	const wait = error.retryAfter ?? 1000 * 2 ** (attempt - 1);
	return wait > AWEBER_MAX_RETRY_WAIT_MS ? undefined : wait;
}

function mediaTypeFor(options: AWeberRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

/**
 * Sends one AWeber call through core's transport; retries a rate limit (403
 * "Rate Limit Error", or a 429) as `aWeberRetryWaitMs` allows and raises
 * `ApiError` with the status.
 */
export async function makeAWeberRequest(
	ctx: AWeberCallContext,
	options: AWeberRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('aweber', 'oauth_2');
	}
	const base = AWEBER_API_BASE;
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
		...(options.responseHeader
			? { responseHeader: options.responseHeader }
			: {}),
	};
	// Y64: every wait of one call, added up, stays within AWEBER_MAX_RETRY_WAIT_MS.
	let waited = 0;
	// Backoff retries only: a 401 replay doesn't use one up.
	let retries = 0;
	for (;;) {
		try {
			return await request<unknown>(config, requestOptions, {
				rateLimitConfig: AWEBER_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			// AWeber's refresh invalidates the previous access token, so a token
			// another connection refreshed first gets a 401. AWeber did nothing
			// then: one refresh and one replay is safe for any method (Y94).
			if (
				error instanceof ApiError &&
				error.status === 401 &&
				!refreshed &&
				typeof ctx._refreshAuth === 'function'
			) {
				refreshed = true;
				key = await ctx._refreshAuth();
				config = configFor(base, key);
				continue;
			}
			const wait =
				error instanceof ApiError
					? aWeberRetryWaitMs(error, retries + 1)
					: undefined;
			if (wait !== undefined && waited + wait <= AWEBER_MAX_RETRY_WAIT_MS) {
				retries += 1;
				waited += wait;
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			if (error instanceof ApiError) {
				throw withoutRequestData(
					error,
					key,
					base,
					options.sensitive,
					options.plain,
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
 * Core keeps the sent body on `ApiError.request`. AWeber requests and responses carry subscribers' personal data (emails, names, IP addresses, locations, activity) so the error
 * is rebuilt without it (and without request headers, which carry the
 * access token), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case AWeber quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides AWeber's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = AWEBER_API_BASE,
	sensitive: readonly string[] = [],
	plain: readonly string[] = [],
): ApiError {
	const vendorWords = new Set(plain);
	const credentials = credentialStrings(error.request);
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		// Map keys the caller chose: a vendor word among them stays (Y79).
		...sensitive
			.filter((text) => text.length >= 1 && !vendorWords.has(text))
			.map((text) => ({ text, wholeWord: true })),
		...sentStrings(error.request).filter(
			(item) => credentials.has(item.text) || !vendorWords.has(item.text),
		),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(error.body), sent);
	const message = aweberErrorMessage(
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
 * AWeber's two error bodies: the API's `{ error: { status, type, message,
 * documentation_url } }` ("Rate Limit Error (ForbiddenError)") and OAuth's
 * `{ error, error_description }` ("The access token is invalid
 * (invalid_token)").
 */
// `unknown` because each field is narrowed below.
function aweberReason(fields: Record<string, unknown>): string | undefined {
	const error = fields.error;
	if (typeof error === 'object' && error !== null && !Array.isArray(error)) {
		// `unknown` because the nested error object's fields are narrowed one by one.
		const inner = error as Record<string, unknown>;
		const message = textOf(inner.message);
		const type = textOf(inner.type);
		if (message)
			return type && type !== message ? `${message} (${type})` : message;
		return type;
	}
	const description = textOf(fields.error_description);
	if (!description) return undefined;
	const code = textOf(error);
	return code ? `${description} (${code})` : description;
}

/**
 * The reason in an AWeber error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function aweberErrorMessage(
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
		aweberReason(fields) ??
		textOf(fields.message) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	// A documented "try again later" refusal says so: reconnecting won't help.
	const later =
		status === 403 && reason && AWEBER_TRY_LATER.test(reason)
			? " AWeber asks to try again later with backoff; reconnecting won't help."
			: '';
	const text = `AWeber ${status}: ${reason || statusText || 'request failed'}${later}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/**
 * Secret strings shorter than this, and every other sent string at any
 * length, are matched as whole words only, down to one character (a last
 * name `Q`), so they can't take out letters or digits inside other words
 * (`domain` inside `subdomains`, Y79). A longer secret is matched anywhere.
 */
const WHOLE_WORD_BELOW = 6;
/**
 * A field name split into lower-case words: `api_key`, `apiKey` and
 * `X-Api-Key` all give `api`, `key`.
 */
function nameWords(key: string): string[] {
	return key
		.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter((word) => word !== '');
}

/** Words that make a field name a secret wherever they stand (`password`, `access_token`, `otp`). */
const SECRET_WORDS = new Set([
	'password',
	'passwd',
	'pass',
	'passcode',
	'passphrase',
	'secret',
	'token',
	'credential',
	'credentials',
	'otp',
	'pin',
	'signature',
	'cvv',
	'cvc',
	'ssn',
]);

/** Run-together names that end in a secret word (`apikey`, `accesstoken`, `clientsecret`). */
const SECRET_COMPOUND =
	/^(?:api|access|auth|refresh|bearer|session|client|private|signing|webhook|app|secret)(?:key|token|secret)$/;

/**
 * `key`, `code` and `number` are secret only after one of these words
 * (`api_key`, `otp_code`, `card_number`); `keyword`, `country_code` and
 * `page_number` are ordinary fields (Y78).
 */
const SECRET_AFTER = new Map<string, Set<string>>([
	[
		'key',
		new Set([
			'api',
			'access',
			'secret',
			'private',
			'client',
			'signing',
			'webhook',
			'auth',
			'license',
			'encryption',
			'session',
		]),
	],
	[
		'code',
		new Set([
			'otp',
			'auth',
			'authorization',
			'verification',
			'security',
			'access',
			'confirmation',
			'recovery',
			'backup',
			'mfa',
			'totp',
			'sms',
		]),
	],
	[
		'number',
		new Set([
			'card',
			'account',
			'routing',
			'tax',
			'passport',
			'ssn',
			'iban',
			'license',
			'security',
			'social',
			'vat',
		]),
	],
]);

/** True for a field name whose value is a credential (Y27, Y78). */
function isSecretName(key: string): boolean {
	const words = nameWords(key);
	return words.some(
		(word, index) =>
			SECRET_WORDS.has(word) ||
			SECRET_COMPOUND.test(word) ||
			(SECRET_AFTER.get(word)?.has(words[index - 1] ?? '') ?? false),
	);
}

/** Words of a field that holds a person's contact details. */
const PERSONAL_WORDS = new Set([
	'phone',
	'phones',
	'mobile',
	'email',
	'emails',
	'address',
	'addresses',
	'zip',
	'zipcode',
	'postal',
	'postcode',
	'surname',
]);

/** `name` is a person's after one of these (`first_name`, `lastName`). */
const PERSON_NAME_AFTER = new Set([
	'first',
	'last',
	'middle',
	'full',
	'given',
	'family',
]);

/**
 * Whole names of the fields that hold a person: a message's recipients or
 * sender, and a subscriber's `name` ("The subscriber's name", Y100).
 */
const PERSONAL_NAMES = new Set([
	'name',
	'to',
	'from',
	'cc',
	'bcc',
	'reply_to',
	'replyTo',
]);

/**
 * Short values and numbers under these keys (a secret, a phone number, a
 * postal code, a last name) are scrubbed at any size.
 */
function isScrubbedName(key: string): boolean {
	return (
		isSecretName(key) ||
		PERSONAL_NAMES.has(key) ||
		nameWords(key).some(
			(word, index, words) =>
				PERSONAL_WORDS.has(word) ||
				(word === 'name' && PERSON_NAME_AFTER.has(words[index - 1] ?? '')),
		)
	);
}

/** Keys that name an id (`id`, `contact_id`, `contactId`, `listIds`): short values there are still scrubbed. */
const ID_KEY = /(?:^id|_id|Id|ID)s?$/;

type SentString = { text: string; wholeWord: boolean };

/** Headers every call sends the same way: not values the caller chose. */
const TRANSPORT_HEADERS = new Set([
	'accept',
	'authorization',
	'content-type',
	'user-agent',
]);

/**
 * The values of a sent link's key parameters (`secret`, `token`, `sig`,
 * `key`, `code`, `auth`, any credential name), as sent and percent-encoded.
 * Anything that isn't an http(s) link has none.
 */
function linkKeyValues(value: string): string[] {
	if (!/^https?:\/\/\S+$/i.test(value)) return [];
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		return [];
	}
	const keys = new Set<string>();
	for (const pair of url.search.slice(1).split('&')) {
		const equals = pair.indexOf('=');
		if (equals === -1) continue;
		const raw = pair.slice(equals + 1);
		let name = pair.slice(0, equals);
		let key = raw;
		try {
			name = decodeURIComponent(name.replaceAll('+', ' '));
			key = decodeURIComponent(raw.replaceAll('+', ' '));
		} catch {
			// A malformed escape: the spelling as sent is still scrubbed.
		}
		if (
			!key ||
			!(isSecretName(name) || /^(?:key|sig|code|auth)$/i.test(name))
		) {
			continue;
		}
		// As sent (`my+key`), decoded (`my key`) and re-encoded (`my%20key`).
		keys.add(raw);
		keys.add(key);
		keys.add(encodeURIComponent(key));
	}
	return [...keys];
}

/**
 * Every string this call sent (JSON body, query values, path values, caller
 * headers), longest first, so a message that quotes one back loses it while
 * keeping its reason.
 * Any of them can be user data (a note, a name); under 3 characters only ids
 * and secrets count (Y49), and short ones are matched as whole words, so they
 * can't take out letters or digits inside other words.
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
			// Under 3 characters, only an id or a secret is scrubbed: a short free
			// value ('in', 'US') would erase the same word from the reason (Y49).
			// No letter or digit (empty, a space, a dash): never a value to scrub (Y106).
			if (/[\p{L}\p{N}]/u.test(value) && (value.length >= 3 || secret)) {
				// The same text sent twice (a link and a token) is matched anywhere
				// when any of its occurrences needs that (a long secret).
				const wholeWord = !secret || value.length < WHOLE_WORD_BELOW;
				found.set(value, (found.get(value) ?? true) && wholeWord);
			}
			// A key on a sent link (`?secret=`) is a credential of its own (Y115):
			// an echo of it alone, reordered or percent-encoded, goes too.
			for (const key of linkKeyValues(value)) {
				visit(key, depth + 1, true, sentBody);
			}
			return;
		}
		// A number is scrubbed only when it was sent as an id or a secret: an
		// amount, a coordinate or a page size is part of the reason (Y98).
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
					secret || isScrubbedName(key) || ID_KEY.test(key),
					sentBody,
				);
			}
		}
	};
	visit(formFields(request) ?? request.body, 0, false, true);
	// Find filters AWeber reads as one JSON string: each value on its own.
	visit(jsonParsed(request.query), 0, false);
	// Each path value and caller header by its own name (Y81): ids and secrets at
	// any length, other values from 3 characters, enum members kept.
	visit(request.path, 0, false);
	visit(
		Object.fromEntries(
			Object.entries(request.headers ?? {}).filter(
				([name]) => !TRANSPORT_HEADERS.has(name.toLowerCase()),
			),
		),
		0,
		false,
	);
	return [...found]
		.map(([text, wholeWord]) => ({ text, wholeWord }))
		.sort((a, b) => b.text.length - a.text.length);
}

/** Query values, the JSON-encoded ones (find filters) parsed. */
// `unknown` because a value is text or the JSON value it encodes.
function jsonParsed(query: unknown): unknown {
	if (typeof query !== 'object' || query === null) return query;
	return Object.fromEntries(
		Object.entries(query).map(([name, value]) => {
			if (typeof value === 'string' && /^[[{]/.test(value)) {
				try {
					return [name, JSON.parse(value)];
				} catch {
					// Plain text that starts with a bracket.
				}
			}
			return [name, value];
		}),
	);
}

/**
 * A URL-encoded body as its fields, JSON values (tag and id lists) parsed, so
 * each value sent is scrubbed on its own rather than as one encoded string.
 */
// `unknown` because a field holds text or the JSON value it encodes.
function formFields(
	request: ApiError['request'],
): Record<string, unknown> | undefined {
	if (
		request.mediaType !== 'application/x-www-form-urlencoded' ||
		typeof request.body !== 'string'
	) {
		return undefined;
	}
	// `unknown` because a field holds text or the JSON value it encodes.
	const fields: Record<string, unknown> = {};
	for (const [name, value] of new URLSearchParams(request.body)) {
		// `unknown` because the value is plain text or parsed JSON.
		let parsed: unknown = value;
		if (/^[[{]/.test(value)) {
			try {
				parsed = JSON.parse(value);
			} catch {
				// Plain text that starts with a bracket.
			}
		}
		fields[name] = parsed;
	}
	return fields;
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
 * The vendor's own addresses (aweber.com hosts and emails, a support address)
 * in a reason are never the caller's data: a sent value inside one doesn't
 * turn it into `support@[REDACTED].com` (Y97). Only the host is kept: a
 * path or query after it is scrubbed as usual, and a sent value that
 * reaches past the address is scrubbed whole. Bounded parts (a 64-character
 * local part, ten 63-character labels) keep the scan linear on long text.
 */
const VENDOR_ADDRESS =
	/(?<![A-Za-z0-9.-])(?:[A-Za-z0-9._%+-]{1,64}@)?(?:[A-Za-z0-9-]{1,63}\.){0,10}aweber\.com(?![A-Za-z0-9-]|\.[A-Za-z0-9])/gi;

/**
 * AWeber's documented refusal reasons (API Errors, Troubleshooting): the error
 * handlers classify a 403 by them, so a sent value never takes a word out.
 */
const AWEBER_REASONS = new RegExp(
	[
		'rate limit error',
		AWEBER_TRY_LATER.source,
		'account temporarily suspended',
		'not available while the account is on hold',
		'subscriber complaints error',
		'subscriber limit reached',
		'resource temporarily unavailable',
	].join('|'),
	'gi',
);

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
		// An empty string matches at every index: the loops below would never end
		// or would mark every word boundary (Y91). A value with no letter or digit
		// (a space, '-', '""') matches all over the reason too (Y106).
		if (!/[\p{L}\p{N}]/u.test(item.text)) continue;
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
	// The vendor's own addresses stay whole (Y97): a mark inside one goes, a
	// mark that reaches past it (a secret or a value holding it) stays.
	const vendorSpans = [
		...text.matchAll(VENDOR_ADDRESS),
		...text.matchAll(AWEBER_REASONS),
	].map((match) => ({
		start: match.index ?? 0,
		end: (match.index ?? 0) + match[0].length,
	}));
	// Earliest first, and the longest of those, so a run starts on its outermost mark.
	const [first, ...rest] = marks
		.filter(
			(mark) =>
				!vendorSpans.some(
					(span) => mark.start >= span.start && mark.end <= span.end,
				),
		)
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
 * `<base>/accounts/4821?page_size=5` → `<base>/accounts/{accountId}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = AWEBER_API_BASE,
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

/**
 * Strings this call sent under a credential key. They are scrubbed from an
 * error even when the same text is also an enum member or a field name.
 */
function credentialStrings(request: ApiError['request']): Set<string> {
	const found = new Set<string>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (value: unknown, depth: number, credential: boolean) => {
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			if (credential && value.length > 0) found.add(value);
			for (const key of linkKeyValues(value)) found.add(key);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, credential);
			return;
		}
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				visit(inner, depth + 1, credential || isSecretName(key));
			}
		}
	};
	visit(request.body, 0, false);
	visit(request.query, 0, false);
	return found;
}
