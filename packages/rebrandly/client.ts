import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Rebrandly API v1 (https://developers.rebrandly.com/). Every route takes the
 * account's API key in the `apikey` header, or an OAuth access token as
 * `Authorization: Bearer <token>`. Cloud only: every account uses
 * api.rebrandly.com (enterprise-api.rebrandly.com is the same API for
 * high-volume plans).
 */
export const REBRANDLY_API_BASE = 'https://api.rebrandly.com/v1';

export const REBRANDLY_DEFAULT_TIMEOUT_MS = 60_000;

/** How the secret goes out: the `apikey` header, or an OAuth `Bearer` token. */
export type RebrandlyAuthKind = 'api_key' | 'oauth_2';

/** One login as a call uses it: the secret and how it is sent. */
export type RebrandlyCredential = { key: string; auth: RebrandlyAuthKind };

/** Marks the key builder's OAuth access tokens; a bare value is an API key. */
const OAUTH_TOKEN_PREFIX = 'oauth_2:';

/** The key builder's value for an OAuth access token (sent as `Authorization: Bearer`). */
export function bindRebrandlyOAuthToken(token: string): string {
	return `${OAUTH_TOKEN_PREFIX}${token}`;
}

/** The credential a call uses: a marked OAuth token, or an API key. */
export function credentialOf(key: string): RebrandlyCredential {
	return key.startsWith(OAUTH_TOKEN_PREFIX)
		? { key: key.slice(OAUTH_TOKEN_PREFIX.length), auth: 'oauth_2' }
		: { key, auth: 'api_key' };
}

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
export type RebrandlyCallContext = {
	key: string;
	options: object;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeRebrandlyPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Rebrandly path value');
	}
	return encodeURIComponent(value);
}

export type RebrandlyHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type RebrandlyRequest = {
	method: RebrandlyHttpMethod;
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

function configFor(base: string, credential: RebrandlyCredential) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeRebrandlyPathValue,
		TIMEOUT: REBRANDLY_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json',
			...(credential.auth === 'oauth_2'
				? { Authorization: `Bearer ${credential.key}` }
				: { apikey: credential.key }),
		},
	} satisfies OpenAPIConfig;
}

/**
 * Rebrandly allows 10 requests a second and 20,000 an hour, and answers 429
 * with `X-rate-limit-reset`, the Unix time its window resets
 * (developers.rebrandly.com/docs/api-limits and /docs/troubleshooting). Core
 * sleeps any wait in full, however long (the hourly window), so it sends each
 * request once (`maxRetries: 0`) and `makeRebrandlyRequest` retries a 429
 * itself: up to three times, after the reset time (or `Retry-After`, else 1, 2
 * and 4 seconds), and never when the wait would pass a minute. That 429
 * reaches the caller at once with its `retryAfter`.
 */
export const REBRANDLY_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
		remaining: 'x-rate-limit-remaining',
		// A Unix time in seconds: core turns it into the wait before a retry.
		resetTime: 'x-rate-limit-reset',
	},
};

/** How many times a 429 is retried. */
export const REBRANDLY_MAX_RETRIES = 3;

/** The longest wait before a retry; a longer `Retry-After` fails at once. */
export const REBRANDLY_MAX_RETRY_WAIT_MS = 60_000;

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: not a 429, out of retries, a wait past a minute.
 */
export function rebrandlyRetryWaitMs(
	error: ApiError,
	attempt: number,
): number | undefined {
	if (error.status !== 429 || attempt > REBRANDLY_MAX_RETRIES) return undefined;
	const wait = error.retryAfter ?? 1000 * 2 ** (attempt - 1);
	return wait > REBRANDLY_MAX_RETRY_WAIT_MS ? undefined : wait;
}

function mediaTypeFor(options: RebrandlyRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

/**
 * Sends one Rebrandly call through core's transport; retries a 429 as
 * `rebrandlyRetryWaitMs` allows and raises `ApiError` with the status.
 */
export async function makeRebrandlyRequest(
	ctx: RebrandlyCallContext,
	options: RebrandlyRequest,
): Promise<unknown> {
	const credential = credentialOf(ctx.key ?? '');
	if (!credential.key) {
		throw new AuthMissingError('rebrandly', credential.auth);
	}
	const base = REBRANDLY_API_BASE;
	const config = configFor(base, credential);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
	};
	// Y64: every wait of one call, added up, stays within REBRANDLY_MAX_RETRY_WAIT_MS.
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		try {
			return await request<unknown>(config, requestOptions, {
				rateLimitConfig: REBRANDLY_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			const wait =
				error instanceof ApiError
					? rebrandlyRetryWaitMs(error, attempt)
					: undefined;
			if (wait !== undefined && waited + wait <= REBRANDLY_MAX_RETRY_WAIT_MS) {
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
 * Core keeps the sent body on `ApiError.request`. Rebrandly requests and responses carry link destinations, teammates' emails and names, and billing details so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Rebrandly quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Rebrandly's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = REBRANDLY_API_BASE,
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
	const message = rebrandlyErrorMessage(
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

/** A string field, trimmed, when it has text. */
// `unknown` because the field comes from untrusted provider JSON.
function wordOf(value: unknown): string | undefined {
	return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

/**
 * Each entry of a Rebrandly `errors` list: the field it names, its message (or
 * the `constraints` texts of the templating API) and its code.
 */
// `unknown` because the list is untrusted provider JSON.
function rebrandlyDetails(errors: unknown): string | undefined {
	if (!Array.isArray(errors)) return undefined;
	const parts = errors
		.slice(0, 5)
		.map((item) => {
			if (typeof item !== 'object' || item === null) return undefined;
			// `unknown` because each entry's fields are narrowed one by one.
			const entry = item as Record<string, unknown>;
			const constraints =
				typeof entry.constraints === 'object' &&
				entry.constraints !== null &&
				!Array.isArray(entry.constraints)
					? Object.values(entry.constraints).filter(
							(text): text is string => typeof text === 'string',
						)
					: [];
			const message =
				wordOf(entry.message) ??
				(constraints.length > 0 ? constraints.join(', ') : undefined);
			const code = wordOf(entry.code);
			const property = wordOf(entry.property);
			if (!message && !code) return undefined;
			const text = message ?? code;
			return `${property ? `${property}: ` : ''}${text}${message && code ? ` (${code})` : ''}`;
		})
		.filter((part): part is string => typeof part === 'string');
	return parts.length > 0 ? parts.join('; ') : undefined;
}

/**
 * Rebrandly's error bodies (developers.rebrandly.com/docs/errors and the pages
 * under it): `{ code, message, httpCode, source, id }`; a validation error
 * that names its field (`property`) with the allowed `range` or a
 * `minLength`/`maxLength`; or `{ code, message, source, errors: [{ code,
 * property, message }] }`. The reason keeps the message, the field, those
 * hints, the source and the code (Y51), and the other validation hints
 * Rebrandly documents (developers.rebrandly.com/docs/validation-errors): the
 * developer message `verbose`, the `pattern` a value must match, the `prefix`
 * it must start with, the exact `length`, and the `character` it refused. The
 * `input` echo is dropped before this runs.
 */
// `unknown` because the body's fields are untrusted provider JSON.
function rebrandlyReason(fields: Record<string, unknown>): string | undefined {
	const message = wordOf(fields.message);
	const code = wordOf(fields.code);
	const details = rebrandlyDetails(fields.errors);
	if (!message && !code && !details) {
		// The OAuth server's `{ error, error_description }` (RFC 6749).
		const description = wordOf(fields.error_description);
		const error = wordOf(fields.error);
		if (!description) return undefined;
		return error ? `${description} (${error})` : description;
	}
	const property = wordOf(fields.property);
	let text = message ?? (details ? '' : (code ?? ''));
	if (property) text = `${property}: ${text}`;
	if (details) text = text ? `${text}: ${details}` : details;
	const hints: string[] = [];
	if (Array.isArray(fields.range)) {
		const allowed = fields.range
			.filter(
				(item): item is string | number =>
					typeof item === 'string' || typeof item === 'number',
			)
			.slice(0, 20);
		if (allowed.length > 0) hints.push(`allowed: ${allowed.join(', ')}`);
	}
	for (const limit of [
		'minLength',
		'maxLength',
		'length',
		'min',
		'max',
	] as const) {
		if (typeof fields[limit] === 'number') {
			hints.push(`${limit} ${fields[limit]}`);
		}
	}
	for (const rule of ['pattern', 'prefix', 'character'] as const) {
		// The refused character is one character of the caller's own input, so
		// it is not trimmed away when it is a space.
		const value =
			rule === 'character' && typeof fields.character === 'string'
				? fields.character.slice(0, 4)
				: wordOf(fields[rule]);
		if (value) hints.push(`${rule}: ${JSON.stringify(value)}`);
	}
	const source = wordOf(fields.source);
	if (source) hints.push(`source: ${source}`);
	const verbose = wordOf(fields.verbose);
	if (verbose && verbose !== text) hints.push(verbose);
	const extra = hints.length > 0 ? ` (${hints.join('; ')})` : '';
	return `${text}${extra}${code && code !== text ? ` [${code}]` : ''}`;
}

/**
 * The reason in a Rebrandly error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function rebrandlyErrorMessage(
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
		rebrandlyReason(fields) ??
		textOf(fields.message) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `Rebrandly ${status}: ${reason || statusText || 'request failed'}`;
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

/** Whole names of the fields that hold a message's recipients or sender. */
const PERSONAL_NAMES = new Set([
	'to',
	'from',
	'cc',
	'bcc',
	'reply_to',
	'replyTo',
	// The billing data's `regCode`: "Tax registration code (VAT number,
	// etc.)" (Y100: a personal identifier by its description, not its name).
	'regCode',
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
	const keys: string[] = [];
	for (const [name, key] of url.searchParams) {
		if (
			!key ||
			!(isSecretName(name) || /^(?:key|sig|code|auth)$/i.test(name))
		) {
			continue;
		}
		keys.push(key);
		const encoded = encodeURIComponent(key);
		if (encoded !== key) keys.push(encoded);
	}
	return keys;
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
	visit(request.body, 0, false, true);
	visit(request.query, 0, false);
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
 * The vendor's own addresses (rebrandly.com hosts and emails, a support address)
 * in a reason are never the caller's data: a sent value inside one doesn't
 * turn it into `support@[REDACTED].com` (Y97). Only the host is kept: a
 * path or query after it is scrubbed as usual, and a sent value that
 * reaches past the address is scrubbed whole. Bounded parts (a 64-character
 * local part, ten 63-character labels) keep the scan linear on long text.
 */
const VENDOR_ADDRESS =
	/(?<![A-Za-z0-9.-])(?:[A-Za-z0-9._%+-]{1,64}@)?(?:[A-Za-z0-9-]{1,63}\.){0,10}rebrandly\.com(?![A-Za-z0-9-]|\.[A-Za-z0-9])/gi;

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
	const vendorSpans = [...text.matchAll(VENDOR_ADDRESS)].map((match) => ({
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
 * `<base>/account/domains/4821/subdomains/count?page_size=5` → `<base>/account/domains/{domain_id}/subdomains/count?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = REBRANDLY_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/account/appkeys?page_size=5` → `https://…/account/appkeys?[REDACTED]`. */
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
