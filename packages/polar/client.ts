import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { polarDefinitions, polarOperations } from './endpoints/manifest';

/**
 * Polar's HTTP API (https://polar.sh/docs/api-reference/2026-10/introduction). Every route takes an organization access
 * token or an OAuth access token as a Bearer token, and `Polar-Version` pins the request and response shapes.
 */
export const POLAR_API_BASE = 'https://api.polar.sh/v1';

/** Polar's sandbox: its own accounts and tokens, test payments only. */
export const POLAR_SANDBOX_API_BASE = 'https://sandbox-api.polar.sh/v1';

/**
 * The API version every call asks for: Polar's Current version (it ships one
 * each quarter). The operation and webhook schemas follow this version.
 */
export const POLAR_API_VERSION = '2026-10';

export type PolarEnvironment = 'production' | 'sandbox';

/** `production` or `sandbox` from a stored or configured value; undefined when unset. */
export function parsePolarEnvironment(
	value: string | null | undefined,
): PolarEnvironment | undefined {
	const text = value?.trim().toLowerCase();
	if (!text) return undefined;
	if (text === 'production' || text === 'sandbox') return text;
	throw new Error('Polar environment must be "production" or "sandbox"');
}

export const POLAR_DEFAULT_TIMEOUT_MS = 60_000;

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
export type PolarCallContext = {
	key: string;
	tenantId?: string;
	options: { environment?: string };
	/** The account's stored values; `environment` is stored for token accounts. */
	keys?: { get_environment?: () => Promise<string | null | undefined> };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodePolarPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Polar path value');
	}
	return encodeURIComponent(value);
}

export type PolarHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type PolarRequest = {
	method: PolarHttpMethod;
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
	/** A JSON route: a 2xx body that isn't JSON throws instead of counting as the answer. */
	requireJsonResponse?: boolean;
};

/**
 * The API base for a call: the account's stored `environment`, else the
 * plugin's `environment` option, else production. Only Polar's two hosts are
 * possible, so a token never goes anywhere else.
 */
export async function baseUrlOf(ctx: PolarCallContext): Promise<string> {
	const read = ctx.keys?.get_environment?.bind(ctx.keys);
	const stored = read ? await tryGetStoredKey(read) : undefined;
	const environment =
		parsePolarEnvironment(stored) ??
		parsePolarEnvironment(ctx.options.environment) ??
		'production';
	return environment === 'sandbox' ? POLAR_SANDBOX_API_BASE : POLAR_API_BASE;
}

function configFor(base: string, key: string) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodePolarPathValue,
		TIMEOUT: POLAR_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
			'Polar-Version': POLAR_API_VERSION,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Polar allows 500 requests a minute per organization (100 in the sandbox)
 * and answers 429 with `Retry-After`, the only rate-limit header it
 * documents. Core sleeps any `Retry-After` in full, however long, so it sends each request once (`maxRetries: 0`) and
 * `makePolarRequest` retries a 429 itself: up to three times, after
 * `Retry-After` (seconds) or 1, 2 and 4 seconds, and never when one wait, or all
 * the waits of the call together, would pass a minute. That 429 reaches the
 * caller at once with its `retryAfter`.
 */
export const POLAR_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
	},
};

/** How many times a 429 is retried. */
export const POLAR_MAX_RETRIES = 3;

/** The longest wait before a retry; a longer `Retry-After` fails at once. */
export const POLAR_MAX_RETRY_WAIT_MS = 60_000;

/**
 * The most one call waits in all its retries (Y64): a retry that would pass
 * it is not made, and the 429 reaches the caller with its `retryAfter`.
 */
export const POLAR_MAX_TOTAL_WAIT_MS = 60_000;

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: not a 429, out of retries, a wait past a minute.
 */
export function polarRetryWaitMs(
	error: ApiError,
	attempt: number,
): number | undefined {
	if (error.status !== 429 || attempt > POLAR_MAX_RETRIES) return undefined;
	const wait = error.retryAfter ?? 1000 * 2 ** (attempt - 1);
	return wait > POLAR_MAX_RETRY_WAIT_MS ? undefined : wait;
}

function mediaTypeFor(options: PolarRequest): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

/**
 * Sends one Polar call through core's transport; retries a 429 as
 * `polarRetryWaitMs` allows and raises `ApiError` with the status. The answer
 * keeps credential fields (a webhook endpoint's `secret`): only the webhook
 * subscribe code, which hands them to Hub, may call it; `makePolarRequest` is
 * the one that is safe to show an agent.
 */
export async function makePolarRawRequest(
	ctx: PolarCallContext,
	options: PolarRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('polar', 'api_key');
	}
	const base = await baseUrlOf(ctx);
	const config = configFor(base, ctx.key);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType ? { responseType: options.responseType } : {}),
		...(options.requireJsonResponse ? { requireJsonResponse: true } : {}),
	};
	// Milliseconds this call has waited before its retries (Y64).
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		try {
			return await request<unknown>(config, requestOptions, {
				rateLimitConfig: POLAR_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			const wait =
				error instanceof ApiError
					? polarRetryWaitMs(error, attempt)
					: undefined;
			if (wait !== undefined && waited + wait <= POLAR_MAX_TOTAL_WAIT_MS) {
				waited += wait;
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			if (error instanceof ApiError) {
				throw withoutRequestData(error, ctx.key, base);
			}
			throw error;
		}
	}
}

export async function makePolarRequest(
	ctx: PolarCallContext,
	options: PolarRequest,
): Promise<unknown> {
	return withoutBearerFields(
		await makePolarRawRequest(ctx, options),
		options.path,
	);
}

/**
 * Fields that work as credentials on their own, left out of every answer: a
 * checkout's `client_secret` (it opens the checkout's client routes; the
 * checkout `url` embeds it too and stays, since it is the page the customer
 * pays on), a Slack shared-channel `invite_url` (it joins the channel) and a
 * license key benefit grant's `user_provided_key` (the full key).
 */
const BEARER_FIELDS = new Set([
	'client_secret',
	'invite_url',
	'user_provided_key',
]);

/** The one route whose answer keeps a license key string: the new key after a rotation. */
const KEY_ROUTE = '/license-keys/{id}/rotate';

/**
 * Webhook formats whose URL is a chat or MCP incoming-webhook URL, which
 * works as a credential wherever it appears.
 */
const CREDENTIAL_URL_FORMATS = new Set(['discord', 'slack', 'mcp']);

/**
 * An answer without its credential fields: BEARER_FIELDS, a webhook
 * endpoint's signing `secret`, a license key's `key` (in any object that
 * carries the masked `display_key`, except licenseKeys.rotate's answer) and
 * the path and query of every webhook endpoint `url` (the host stays): a
 * Discord, Slack or MCP URL is an incoming-webhook credential, and a raw
 * endpoint's URL can carry a token too. The event payloads webhookDeliveries.list returns are JSON text, so
 * they are cleaned too; webhook deliveries go through the same function.
 */
// `unknown` because the answer is untrusted provider JSON, checked by the output schema next.
export function withoutBearerFields(
	value: unknown,
	route: string,
	depth = 0,
): unknown {
	if (depth > 64 || typeof value !== 'object' || value === null) return value;
	if (ArrayBuffer.isView(value) || value instanceof ArrayBuffer) return value;
	if (Array.isArray(value)) {
		return value.map((item) => withoutBearerFields(item, route, depth + 1));
	}
	const endpoint = route.startsWith('/webhooks/endpoints');
	const deliveries = route.startsWith('/webhooks/deliveries');
	const masked = 'display_key' in value && route !== KEY_ROUTE;
	const format = (value as { format?: unknown }).format;
	const credentialUrl =
		endpoint ||
		(typeof format === 'string' && CREDENTIAL_URL_FORMATS.has(format));
	// `unknown` because each field keeps its own type.
	const result: Record<string, unknown> = {};
	for (const [key, inner] of Object.entries(value)) {
		if (
			BEARER_FIELDS.has(key) ||
			(endpoint && key === 'secret') ||
			(masked && key === 'key')
		)
			continue;
		if (credentialUrl && key === 'url' && typeof inner === 'string') {
			result[key] = withoutUrlPath(inner);
			continue;
		}
		result[key] =
			deliveries && key === 'payload' && typeof inner === 'string'
				? withoutBearerText(inner)
				: withoutBearerFields(inner, route, depth + 1);
	}
	return result;
}

/** A URL with only its origin left (`https://hooks.slack.com/…`); text that isn't a URL is replaced. */
function withoutUrlPath(text: string): string {
	try {
		return `${new URL(text).origin}/…`;
	} catch {
		return '[REDACTED]';
	}
}

/** A JSON text without its credential fields; text that isn't JSON stays as it is. */
function withoutBearerText(text: string): string {
	try {
		return JSON.stringify(withoutBearerFields(JSON.parse(text), ''));
	} catch {
		return text;
	}
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Polar requests and responses carry customer data (names, emails, billing addresses, tax ids, orders and payments) so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Polar quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Polar's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = POLAR_API_BASE,
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(error.body), sent);
	const message = polarErrorMessage(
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
 * The reason in a Polar error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function polarErrorMessage(
	status: number,
	statusText: string,
	body: unknown,
): string {
	const fields =
		typeof body === 'object' && body !== null && !Array.isArray(body)
			? // `unknown` because an error body's fields are narrowed one by one below.
				(body as Record<string, unknown>)
			: {};
	// Polar's own errors are `{ error: 'ResourceNotFound', detail: 'Not found' }`;
	// its OAuth layer answers `{ error: 'invalid_token', error_description }`.
	const code =
		typeof fields.error === 'string' && /^[A-Za-z_]{3,64}$/.test(fields.error)
			? fields.error
			: undefined;
	const detail =
		typeof fields.detail === 'string'
			? textOf(fields.detail)
			: textOf(fields.error_description);
	let reason =
		(code && detail ? `${detail} (${code})` : undefined) ??
		textOf(fields.message) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `Polar ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/**
 * Strings shorter than this are matched as whole words only, down to one
 * character (a last name `Q`), so they can't take out letters or digits
 * inside other words.
 */
const WHOLE_WORD_BELOW = 6;
/** A field name as lower-case words: `max_tokens` -> max, tokens; `otpCode` -> otp, code. */
function nameWords(key: string): string[] {
	return key
		.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter((word) => word.length > 0);
}

/** Words that make a field a secret or contact detail wherever they sit in its name (Y78). */
const SECRET_WORDS: ReadonlySet<string> = new Set([
	'password',
	'passwd',
	'passphrase',
	'passcode',
	'secret',
	'credential',
	'credentials',
	'otp',
	'totp',
	'pin',
	'cvc',
	'cvv',
	'ssn',
	'phone',
	'email',
	'address',
]);

/**
 * Last words that name a secret only after a word that gives them that
 * meaning (`access_token`, `api_key`, `otp_code`, `card_number`); `token` and
 * `key` also alone. Never `max_tokens`, `page_number` or `country_code` (Y78).
 */
const SECRET_AFTER: Readonly<Record<string, ReadonlySet<string>>> = {
	token: new Set([
		'access',
		'refresh',
		'id',
		'bearer',
		'session',
		'auth',
		'api',
		'client',
		'oauth',
		'csrf',
		'reset',
		'verification',
		'invite',
		'magic',
		'security',
		'device',
		'push',
		'webhook',
		'bot',
		'user',
		'app',
		'personal',
	]),
	key: new Set([
		'api',
		'secret',
		'private',
		'access',
		'license',
		'signing',
		'encryption',
		'client',
		'webhook',
		'provided',
		'master',
		'auth',
	]),
	code: new Set([
		'otp',
		'auth',
		'authorization',
		'verification',
		'security',
		'recovery',
		'backup',
		'mfa',
		'reset',
		'confirmation',
		'access',
		'pairing',
	]),
	number: new Set([
		'card',
		'account',
		'phone',
		'mobile',
		'fax',
		'iban',
		'routing',
		'passport',
		'tax',
		'social',
		'bank',
	]),
};

/** Whole names that hold an email address. */
const ADDRESS_NAMES: ReadonlySet<string> = new Set([
	'to',
	'from',
	'cc',
	'bcc',
	'reply to',
]);

/**
 * Fields the spec describes as personal identifiers (tax and VAT ids, passport
 * and national id numbers, bank accounts, fiscal codes), whatever their name (Y100).
 */
const PERSONAL_FIELDS: ReadonlySet<string> = new Set([
	'customer_tax_id',
	'tax_id',
]);

/** Numbers and short values under a field named like this are scrubbed at any size. */
function isSecretKey(key: string): boolean {
	if (PERSONAL_FIELDS.has(key)) return true;
	const words = nameWords(key);
	if (words.some((word) => SECRET_WORDS.has(word))) return true;
	if (ADDRESS_NAMES.has(words.join(' '))) return true;
	const last = words[words.length - 1] ?? '';
	// Own keys only: `custom_constructor` must not reach Object's inherited `constructor`.
	const after = Object.hasOwn(SECRET_AFTER, last)
		? SECRET_AFTER[last]
		: undefined;
	if (!after) return false;
	if (words.length === 1) return last === 'token' || last === 'key';
	return after.has(words[words.length - 2] ?? '');
}

/**
 * A sent value shorter than this (`in`, `US`, a quantity of 2) is too common
 * to scrub, unless it was sent in an identifier or secret field (Y49).
 */
const SHORT_BELOW = 3;
/** Last words of fields whose values are scrubbed at any length: ids, SKUs, codes and names. */
const IDENTIFIER_WORDS: ReadonlySet<string> = new Set([
	'id',
	'ids',
	'sku',
	'skus',
	'asin',
	'asins',
	'code',
	'codes',
	'name',
	'names',
]);

/** An id, SKU, code or name field, by its last word (`external_id`, `sellerSku`; not `paid`). */
function isIdentifierKey(key: string): boolean {
	const words = nameWords(key);
	return IDENTIFIER_WORDS.has(words[words.length - 1] ?? '');
}

type SentString = { text: string; wholeWord: boolean };

let vocabularyCache: ReadonlySet<string> | undefined;

/**
 * Every enum and const string in the manifest: values the vendor defines
 * (`percentage`, `month`, `usd`), not customer data, so an error that names
 * one the call sent keeps it. Read once, on the first error.
 */
function vocabulary(): ReadonlySet<string> {
	if (vocabularyCache) return vocabularyCache;
	const words = new Set<string>();
	// `unknown` because manifest schemas are JSON values walked key by key.
	const visit = (value: unknown, depth: number) => {
		if (depth > 64 || typeof value !== 'object' || value === null) return;
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1);
			return;
		}
		for (const [key, inner] of Object.entries(value)) {
			if (key === 'enum' && Array.isArray(inner)) {
				for (const item of inner) if (typeof item === 'string') words.add(item);
			} else if (key === 'const' && typeof inner === 'string') {
				words.add(inner);
			} else {
				visit(inner, depth + 1);
			}
		}
	};
	visit(polarDefinitions, 0);
	for (const operation of polarOperations) visit(operation.input, 0);
	vocabularyCache = words;
	return words;
}

/** Query parameter names that carry a credential in a URL (Y101, Y115). */
const QUERY_CREDENTIALS: ReadonlySet<string> = new Set([
	'secret',
	'token',
	'key',
	'sig',
	'signature',
	'code',
	'password',
	'access_token',
	'api_key',
	'apikey',
	'auth',
]);

/**
 * The values of a URL's credential query parameters, raw and percent-encoded
 * (Y115): a webhook URL ending `?secret=abc` gives `abc`.
 */
function queryCredentials(value: string): string[] {
	const at = value.indexOf('?');
	if (at === -1 || !value.includes('=')) return [];
	let params: URLSearchParams;
	try {
		params = new URLSearchParams(value.slice(at + 1).split('#')[0]);
	} catch {
		return [];
	}
	const out: string[] = [];
	for (const [name, inner] of params) {
		const lower = name.toLowerCase();
		if (!QUERY_CREDENTIALS.has(lower) && !isSecretKey(name)) continue;
		if (inner.length < 3 || !/[\p{L}\p{N}]/u.test(inner)) continue;
		out.push(inner);
		const encoded = encodeURIComponent(inner);
		if (encoded !== inner) out.push(encoded);
	}
	return out;
}

/**
 * Every string this call sent (JSON body, query values, path values), longest
 * first, so a message that quotes one back loses it while keeping its reason.
 * Values under three characters count only from id, code, name and secret
 * fields (Y49); short ones are matched as whole words, so they can't take out
 * letters or digits inside other words.
 */
function sentStrings(request: ApiError['request']): SentString[] {
	const found = new Map<string, boolean>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (value: unknown, depth: number, secret: boolean) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			if (
				// A value with no letter or digit (' ', '-', '""') matches all over a message (Y106).
				/[\p{L}\p{N}]/u.test(value) &&
				// A number written as text counts like a number (Y98).
				(secret || !/^[-+]?\d+(?:[.,]\d+)?$/.test(value)) &&
				(value.length >= SHORT_BELOW || secret) &&
				!found.has(value) &&
				!vocabulary().has(value)
			) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			// A credential in a URL's query (`?secret=`, `&token=`) is a sent value of
			// its own, so an echo that reorders or re-encodes the URL loses it (Y115).
			for (const credential of queryCredentials(value)) {
				if (!found.has(credential)) found.set(credential, false);
			}
			return;
		}
		// A number is scrubbed only when it was sent as an identifier or secret (an
		// id, a code, a phone or card number), never an amount, a quantity or a
		// lat/lng, which the vendor's reason needs (Y98).
		if (typeof value === 'number' && secret) {
			const text = String(value);
			if (!found.has(text)) found.set(text, true);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, secret);
			return;
		}
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				visit(
					inner,
					depth + 1,
					secret || isSecretKey(key) || isIdentifierKey(key),
				);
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
 * The vendor's own addresses: its support email and any address or host at its
 * domains. They stay in every message, even when the email pattern or a sent
 * value matches inside one (Y97).
 */
const VENDOR_ADDRESS: RegExp | undefined =
	/(?<![A-Za-z0-9._%+-])(?:[A-Za-z0-9._%+-]+@)?(?:[A-Za-z0-9-]+\.)*(?:polar\.sh)(?![A-Za-z0-9-]|\.[A-Za-z0-9])/gi;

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
		// indexOf('') finds the same place forever (Y91), and a value with no letter or
		// digit (' ', '-') matches all over the message (Y106): neither is scrubbed.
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
	// The vendor's own addresses are protected first: no mark may touch one (Y97).
	const vendorAddresses = VENDOR_ADDRESS
		? [...text.matchAll(VENDOR_ADDRESS)].map((match) => ({
				start: match.index ?? 0,
				end: (match.index ?? 0) + match[0].length,
			}))
		: [];
	// A vendor address protects only its own span (Y117): a mark that overlaps
	// one is cut around it, and the rest of the sent value is still redacted.
	const cut = marks.flatMap((mark) => {
		let pieces = [mark];
		for (const p of vendorAddresses) {
			pieces = pieces.flatMap((piece) =>
				piece.start < p.end && p.start < piece.end
					? [
							{ ...piece, end: p.start },
							{ ...piece, start: p.end },
						].filter((part) =>
							/[\p{L}\p{N}]/u.test(text.slice(part.start, part.end)),
						)
					: [piece],
			);
		}
		return pieces;
	});
	// Earliest first, and the longest of those, so a run starts on its outermost mark.
	const [first, ...rest] = cut.sort(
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
 * `<base>/benefits/4821?page_size=5` → `<base>/benefits/{id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = POLAR_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/benefit-grants/?page_size=5` → `https://…/benefit-grants/?[REDACTED]`. */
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
