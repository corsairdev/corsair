import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, downloadPublicFile, request } from 'corsair/http';
import {
	commercelayerDefinitions,
	commercelayerOperations,
} from './endpoints/manifest';

/**
 * Commerce Layer's Core API (https://docs.commercelayer.io/core/api-reference).
 * Each organization has its own host, `https://<slug>.commercelayer.io`: the
 * plugin trades the integration's client id and secret for an access token
 * and reads the slug from the token, as Commerce Layer's js-auth does.
 */
export const COMMERCELAYER_API_VERSION = '2026-05';

/** An organization's Core API base, at the API version above. */
export function commercelayerApiBase(slug: string): string {
	return `https://${slug}.commercelayer.io/api/${COMMERCELAYER_API_VERSION}`;
}

/** The base Commerce Layer's docs name (`yourdomain`), for messages and tests. */
export const COMMERCELAYER_API_BASE = commercelayerApiBase('yourdomain');

/** Where integration credentials are traded for an access token. */
export const COMMERCELAYER_AUTH_BASE = 'https://auth.commercelayer.io';

export const COMMERCELAYER_DEFAULT_TIMEOUT_MS = 60_000;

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

type StoredValue = () => Promise<string | null | undefined>;

/** Where a call's credentials come from: the plugin options for the default tenant, else the account. */
export type CommercelayerCredentialSource = {
	tenantId?: string;
	options: { key?: string; clientId?: string };
	keys?: { get_api_key?: StoredValue; get_client_id?: StoredValue };
};

/** What a call needs from the endpoint context: `key` is the access token. */
export type CommercelayerCallContext = CommercelayerCredentialSource & {
	key: string;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeCommercelayerPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Commerce Layer path value');
	}
	return encodeURIComponent(value);
}

export type CommercelayerHttpMethod =
	| 'GET'
	| 'POST'
	| 'PUT'
	| 'PATCH'
	| 'DELETE';

export type CommercelayerRequest = {
	method: CommercelayerHttpMethod;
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

/** The API base of the organization the call's access token belongs to. */
export function baseUrlOf(ctx: { key: string }): string {
	return commercelayerApiBase(organizationSlugOf(ctx.key));
}

function configFor(base: string, key: string) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeCommercelayerPathValue,
		TIMEOUT: COMMERCELAYER_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/vnd.api+json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core sends each request once (`maxRetries: 0`) and
 * `makeCommercelayerRequest` retries a 429 itself: up to three times, after 1,
 * 2 and 4 seconds. Commerce Layer sends no `Retry-After` (its windows slide;
 * `X-Ratelimit-Interval` is the window's length), so a 429 that outlasts those
 * waits reaches the caller.
 */
export const COMMERCELAYER_RATE_LIMIT_CONFIG: RateLimitConfig = {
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
export const COMMERCELAYER_MAX_RETRIES = 3;

/** The longest wait before a retry; a longer `Retry-After` fails at once. */
export const COMMERCELAYER_MAX_RETRY_WAIT_MS = 60_000;

/**
 * The most one call waits in all its retries (Y64): a retry that would pass
 * it is not made, and the 429 reaches the caller with its `retryAfter`.
 */
export const COMMERCELAYER_MAX_TOTAL_WAIT_MS = 60_000;

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: not a 429, out of retries, a wait past a minute.
 */
export function commercelayerRetryWaitMs(
	error: ApiError,
	attempt: number,
): number | undefined {
	if (error.status !== 429 || attempt > COMMERCELAYER_MAX_RETRIES)
		return undefined;
	const wait = error.retryAfter ?? 1000 * 2 ** (attempt - 1);
	return wait > COMMERCELAYER_MAX_RETRY_WAIT_MS ? undefined : wait;
}

function mediaTypeFor(options: CommercelayerRequest): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/vnd.api+json';
}

/** Rate-limit settings for the token endpoint (30 requests a minute): no retries. */
const TOKEN_RATE_LIMIT_CONFIG: RateLimitConfig = {
	...COMMERCELAYER_RATE_LIMIT_CONFIG,
};

/** An integration's credentials: the account's secret (its key) and its client id. */
export type CommercelayerCredentials = {
	clientId: string;
	clientSecret: string;
};

async function storedValue(read?: StoredValue): Promise<string | undefined> {
	if (!read) return undefined;
	return (await tryGetStoredKey(read))?.trim() || undefined;
}

/**
 * The integration's client secret and client id: from the plugin options for
 * the default tenant, else from the account (its key and `client_id`).
 */
export async function commercelayerCredentialsOf(
	source: CommercelayerCredentialSource,
): Promise<CommercelayerCredentials> {
	const isDefault = (source.tenantId ?? 'default') === 'default';
	const clientSecret =
		(isDefault ? source.options.key?.trim() : undefined) ||
		(await storedValue(source.keys?.get_api_key));
	const clientId =
		(isDefault ? source.options.clientId?.trim() : undefined) ||
		(await storedValue(source.keys?.get_client_id));
	// No secret or client id: AuthMissingError makes core ask the tenant to connect.
	if (!clientSecret || !clientId) {
		throw new AuthMissingError('commercelayer', 'api_key');
	}
	return { clientId, clientSecret };
}

/** A token is renewed this long before it expires (or at half its life, when that comes first). */
export const COMMERCELAYER_TOKEN_RENEW_MS = 15 * 60_000;

/** How many integrations' tokens are kept; the oldest goes first. */
const MAX_CACHED_TOKENS = 1000;

/**
 * A token refused sooner than this after it was issued is not renewed: the
 * refusal is about access (Commerce Layer answers 401 to a call the
 * credentials may not make), and the token endpoint allows 30 requests a minute.
 */
export const COMMERCELAYER_MIN_TOKEN_AGE_MS = 60_000;

type IssuedToken = { token: string; issuedAt: number; renewAt: number };

/** Tokens by integration (a hash of its id and secret), so one is minted per integration and lifetime. */
const issuedTokens = new Map<string, Promise<IssuedToken>>();

/** Forgets every cached token. */
export function clearCommercelayerTokens(): void {
	issuedTokens.clear();
}

function tokenCacheKey(credentials: CommercelayerCredentials): string {
	return createHash('sha256')
		.update(`${credentials.clientId}\u0000${credentials.clientSecret}`)
		.digest('hex');
}

/**
 * An access token for the integration: the cached one while it is fresh,
 * else a new one (concurrent calls share one request: the token endpoint
 * allows 30 a minute). `rejected` is a token Commerce Layer just refused
 * (a 401): it is replaced (Y94), unless it is under a minute old, when the
 * same token comes back.
 */
export async function commercelayerAccessToken(
	credentials: CommercelayerCredentials,
	rejected?: string,
): Promise<string> {
	const id = tokenCacheKey(credentials);
	for (let attempt = 0; attempt < 2; attempt++) {
		let pending = issuedTokens.get(id);
		if (!pending) {
			const minting = mintCommercelayerToken(credentials);
			pending = minting;
			issuedTokens.set(id, minting);
			if (issuedTokens.size > MAX_CACHED_TOKENS) {
				const oldest = issuedTokens.keys().next().value;
				if (oldest !== undefined) issuedTokens.delete(oldest);
			}
			// A failed request is not kept: the next call asks again.
			minting.catch(() => {
				if (issuedTokens.get(id) === minting) issuedTokens.delete(id);
			});
		}
		const issued = await pending;
		if (
			issued.token === rejected &&
			Date.now() - issued.issuedAt < COMMERCELAYER_MIN_TOKEN_AGE_MS
		) {
			return issued.token;
		}
		if (issued.token !== rejected && issued.renewAt > Date.now()) {
			return issued.token;
		}
		if (issuedTokens.get(id) === pending) issuedTokens.delete(id);
	}
	throw new Error('Commerce Layer issued an access token it then refused');
}

/** Trades the credentials for a token (client credentials grant). */
async function mintCommercelayerToken(
	credentials: CommercelayerCredentials,
): Promise<IssuedToken> {
	const started = Date.now();
	// `unknown` because the token answer is untrusted JSON, narrowed below.
	let answer: unknown;
	try {
		answer = await request<unknown>(
			{
				BASE: COMMERCELAYER_AUTH_BASE,
				VERSION: '1',
				WITH_CREDENTIALS: false,
				CREDENTIALS: 'omit',
				TIMEOUT: COMMERCELAYER_DEFAULT_TIMEOUT_MS,
				HEADERS: { Accept: 'application/json' },
			},
			{
				method: 'POST',
				url: '/oauth/token',
				body: {
					grant_type: 'client_credentials',
					client_id: credentials.clientId,
					client_secret: credentials.clientSecret,
				},
				mediaType: 'application/json',
				requireJsonResponse: true,
			},
			{ rateLimitConfig: TOKEN_RATE_LIMIT_CONFIG },
		);
	} catch (error) {
		if (error instanceof ApiError) {
			const clean = withoutRequestData(
				error,
				credentials.clientSecret,
				COMMERCELAYER_AUTH_BASE,
			);
			clean.message = clean.message.replace(
				/^Commerce Layer /,
				'Commerce Layer sign-in ',
			);
			throw clean;
		}
		if (
			error instanceof Error &&
			error.message === 'Expected a valid JSON response'
		) {
			throw new Error(
				'Commerce Layer sign-in answered without a valid JSON body',
			);
		}
		throw error;
	}
	const fields =
		typeof answer === 'object' && answer !== null && !Array.isArray(answer)
			? // `unknown` because the token answer's fields are narrowed one by one.
				(answer as Record<string, unknown>)
			: {};
	const token = fields.access_token;
	if (typeof token !== 'string' || token.length === 0) {
		throw new Error('Commerce Layer sign-in answered without an access token');
	}
	organizationSlugOf(token);
	const lifetime =
		typeof fields.expires_in === 'number' && fields.expires_in > 0
			? fields.expires_in * 1000
			: 2 * 60 * 60_000;
	return {
		token,
		issuedAt: started,
		renewAt:
			started + Math.max(lifetime - COMMERCELAYER_TOKEN_RENEW_MS, lifetime / 2),
	};
}

/**
 * The organization slug in an access token (`organization.slug` in its
 * payload), checked as Commerce Layer's js-auth checks it.
 */
export function organizationSlugOf(token: string): string {
	const payload = token.split('.')[1];
	// `unknown` because the token payload is JSON narrowed field by field.
	let slug: unknown;
	if (payload) {
		try {
			// `unknown` because the payload's fields are narrowed one by one.
			const fields = JSON.parse(
				Buffer.from(payload, 'base64url').toString('utf8'),
			) as Record<string, unknown>;
			const organization = fields?.organization;
			if (typeof organization === 'object' && organization !== null) {
				slug = (organization as Record<string, unknown>).slug;
			}
		} catch {
			slug = undefined;
		}
	}
	if (typeof slug !== 'string' || !/^[a-z0-9_-]+$/.test(slug)) {
		throw new Error(
			'The Commerce Layer access token names no organization: connect an integration (client id and secret)',
		);
	}
	return slug;
}

/** `exports.download` and `imports.download`: plugin routes, not Commerce Layer's. */
const DOWNLOAD_ROUTE = /^\/(exports|imports)\/\{(\w+)\}\/download$/;

/**
 * Sends one Commerce Layer call with the context's access token. A 401 can
 * mean Commerce Layer refused the token (expired or revoked early): the call
 * gets one new token and is sent once more (Y94), unless the token is under a
 * minute old (then the 401 is about access, and reaches the caller).
 */
export async function makeCommercelayerRequest(
	ctx: CommercelayerCallContext,
	options: CommercelayerRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('commercelayer', 'api_key');
	}
	if (options.method === 'POST' && options.path === '/cleanups') {
		checkCleanupFilters(options.body);
	}
	const download = DOWNLOAD_ROUTE.exec(options.path);
	let token = ctx.key;
	for (let renewed = false; ; renewed = true) {
		try {
			if (download) {
				return await downloadCommercelayerFile(
					token,
					download[1] === 'exports' ? 'exports' : 'imports',
					download[2] ?? '',
					options,
				);
			}
			const answer = await sendCommercelayerRequest(token, options);
			return options.responseType === 'binary'
				? answer
				: withoutSecretFields(answer);
		} catch (error) {
			if (renewed || !(error instanceof ApiError) || error.status !== 401) {
				throw error;
			}
			const credentials = await commercelayerCredentialsOf(ctx).catch(
				() => undefined,
			);
			if (!credentials) throw error;
			const fresh = await commercelayerAccessToken(credentials, token);
			if (fresh === token) throw error;
			token = fresh;
		}
	}
}

/**
 * Sends one call through core's transport to the token's organization;
 * retries a 429 as `commercelayerRetryWaitMs` allows and raises `ApiError`
 * with the status. A JSON:API answer (`application/vnd.api+json`, which core
 * hands back as text) is parsed.
 */
async function sendCommercelayerRequest(
	token: string,
	options: CommercelayerRequest,
): Promise<unknown> {
	const base = commercelayerApiBase(organizationSlugOf(token));
	const config = configFor(base, token);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: commercelayerQuery(options.query),
		body: jsonApiDocument(options),
		mediaType: mediaTypeFor(options),
		...(options.responseType ? { responseType: options.responseType } : {}),
		...(options.requireJsonResponse ? { requireJsonResponse: true } : {}),
	};
	// Milliseconds this call has waited before its retries (Y64).
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		try {
			return jsonOf(
				await request<unknown>(config, requestOptions, {
					rateLimitConfig: COMMERCELAYER_RATE_LIMIT_CONFIG,
				}),
			);
		} catch (error) {
			const wait =
				error instanceof ApiError
					? commercelayerRetryWaitMs(error, attempt)
					: undefined;
			if (
				wait !== undefined &&
				waited + wait <= COMMERCELAYER_MAX_TOTAL_WAIT_MS
			) {
				waited += wait;
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			if (error instanceof ApiError) {
				throw withoutRequestData(error, token, base);
			}
			throw error;
		}
	}
}

/**
 * A write goes out as a JSON:API document, `{ data: { type, id, attributes,
 * relationships } }`: the type is the route's first segment (true of every
 * write in the spec) and an update names the id its path names.
 */
function jsonApiDocument(options: CommercelayerRequest): unknown {
	if (options.body === undefined) return undefined;
	const type = options.path.split('/')[1] ?? '';
	const id =
		options.method === 'PATCH'
			? Object.values(options.pathParameters ?? {})[0]
			: undefined;
	return {
		data: {
			type,
			...(id === undefined ? {} : { id }),
			// `unknown` because the body's attributes and relationships were validated by the input schema.
			...(options.body as Record<string, unknown>),
		},
	};
}

/**
 * `filter[q]` lists go out comma-separated (`filter[q][id_in]=a,b`), the way
 * Commerce Layer reads them; core would repeat the key.
 */
function commercelayerQuery(
	// `unknown` because query values are validated scalars, lists or maps.
	query: Record<string, unknown> | undefined,
): Record<string, unknown> | undefined {
	const filter = query?.['filter[q]'];
	if (!query || typeof filter !== 'object' || filter === null) return query;
	return {
		...query,
		'filter[q]': Object.fromEntries(
			Object.entries(filter).map(([predicate, value]) => [
				predicate,
				Array.isArray(value) ? value.join(',') : value,
			]),
		),
	};
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Commerce Layer requests and responses carry shopper data (names, emails, phone numbers, addresses, orders and payments) so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Commerce Layer quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Commerce Layer's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = COMMERCELAYER_API_BASE,
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(jsonOf(error.body)), sent);
	const message = commercelayerErrorMessage(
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

/** JSON:API error entries: `detail` (else `title`), the attribute (`source.pointer`) and `code`. */
// `unknown` because the entries are untrusted provider JSON, narrowed below.
function jsonApiReason(errors: unknown): string | undefined {
	if (!Array.isArray(errors)) return undefined;
	const parts = errors
		.map((item) => {
			if (typeof item !== 'object' || item === null) return undefined;
			// `unknown` because each entry's fields are narrowed one by one.
			const entry = item as Record<string, unknown>;
			const text = textOf(entry.detail) ?? textOf(entry.title);
			if (!text) return undefined;
			const source =
				typeof entry.source === 'object' && entry.source !== null
					? // `unknown` because the source's fields are narrowed one by one.
						(entry.source as Record<string, unknown>)
					: {};
			const pointer =
				typeof source.pointer === 'string'
					? source.pointer.replace(
							/^\/data\/(?:attributes\/|relationships\/)?/,
							'',
						)
					: undefined;
			// `quantity - must be ...` already names its attribute.
			const lower = text.toLowerCase();
			const where =
				pointer &&
				!lower.startsWith(pointer) &&
				!lower.startsWith(pointer.replace(/_/g, ' '))
					? `${pointer}: `
					: '';
			const code = textOf(entry.code);
			return `${where}${text}${code ? ` (${code})` : ''}`;
		})
		.filter((part): part is string => part !== undefined)
		.slice(0, 5);
	return parts.length > 0 ? parts.join('; ') : undefined;
}

/** The token endpoint's OAuth error: `error_description (error)` (Y75). */
// `unknown` because the fields are untrusted provider JSON.
function oauthReason(fields: Record<string, unknown>): string | undefined {
	const code = typeof fields.error === 'string' ? fields.error.trim() : '';
	const text = textOf(fields.error_description);
	if (!code) return undefined;
	return text ? `${text} (${code})` : code;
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
 * The reason in a Commerce Layer error body: its JSON:API `errors` (each
 * entry's `detail`, else `title`, with its `code` and the attribute it names),
 * the token endpoint's OAuth `error` and `error_description` (Y75), or a
 * `message`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function commercelayerErrorMessage(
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
		jsonApiReason(fields.errors) ??
		oauthReason(fields) ??
		textOf(fields.message) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `Commerce Layer ${status}: ${reason || statusText || 'request failed'}`;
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
const PERSONAL_FIELDS: ReadonlySet<string> = new Set(['billing_info']);

/** Numbers and short values under a field named like this are scrubbed at any size. */
function isSecretKey(key: string): boolean {
	if (PERSONAL_FIELDS.has(key)) return true;
	const words = nameWords(key);
	if (words.some((word) => SECRET_WORDS.has(word))) return true;
	if (ADDRESS_NAMES.has(words.join(' '))) return true;
	const last = words[words.length - 1] ?? '';
	const after = SECRET_AFTER[last];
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
	visit(commercelayerDefinitions, 0);
	for (const operation of commercelayerOperations) visit(operation.input, 0);
	vocabularyCache = words;
	return words;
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
				value.length > 0 &&
				// A number written as text counts like a number (Y98).
				(secret || !/^[-+]?\d+(?:[.,]\d+)?$/.test(value)) &&
				(value.length >= SHORT_BELOW || secret) &&
				!found.has(value) &&
				!vocabulary().has(value)
			) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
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
	/(?<![A-Za-z0-9._%+-])(?:[A-Za-z0-9._%+-]+@)?(?:[A-Za-z0-9-]+\.)*(?:commercelayer\.io)(?![A-Za-z0-9-])/gi;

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
		// indexOf('') finds the same place forever, so an empty value would never end the loop (Y91).
		if (!item.text) continue;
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
	// Earliest first, and the longest of those, so a run starts on its outermost mark.
	const [first, ...rest] = marks
		.filter(
			(mark) =>
				!vendorAddresses.some((p) => mark.start < p.end && p.start < mark.end),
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
 * `<base>/addresses/4821?page_size=5` → `<base>/addresses/{addressId}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = COMMERCELAYER_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/addresses?page_size=5` → `https://…/addresses?[REDACTED]`. */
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

/** A JSON:API answer comes back from core as text: parsed here; anything else stays as it came. */
// `unknown` because the answer is untrusted provider JSON or text.
export function jsonOf(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	const text = value.trim();
	if (!text.startsWith('{') && !text.startsWith('[')) return value;
	try {
		return JSON.parse(text);
	} catch {
		return value;
	}
}

/**
 * Attributes that sign, authenticate or pay, by resource type: webhook and
 * external-service shared secrets, gateway webhook secrets, the EasyPost
 * login, the password reset token, browser-side payment secrets, the
 * Satispay activation code and the 5-minute storage links of exports and
 * imports. They are removed from every answer and webhook payload.
 */
const SECRET_ATTRIBUTES: Readonly<Record<string, readonly string[]>> = {
	adyen_gateways: ['webhook_endpoint_secret', 'token_webhook_endpoint_secret'],
	braintree_payments: ['client_token', 'payment_method_nonce'],
	carrier_accounts: ['credentials'],
	checkout_com_gateways: ['webhook_endpoint_secret'],
	checkout_com_payments: ['payment_session'],
	customer_password_resets: ['reset_password_token'],
	exports: ['attachment_url'],
	external_gateways: ['shared_secret'],
	external_promotions: ['shared_secret'],
	external_tax_calculators: ['shared_secret'],
	imports: ['attachment_url'],
	klarna_payments: ['client_token', 'auth_token'],
	markets: ['shared_secret'],
	payment_setting_adyens: [
		'webhook_endpoint_secret',
		'token_webhook_endpoint_secret',
	],
	payment_setting_checkout_coms: ['webhook_endpoint_secret'],
	payment_setting_externals: ['shared_secret'],
	payment_setting_stripes: ['webhook_endpoint_secret'],
	satispay_gateways: ['token'],
	shipping_methods: ['shared_secret'],
	stripe_gateways: ['webhook_endpoint_secret'],
	stripe_payments: ['client_secret'],
	webhooks: ['shared_secret'],
};

/** Every secret attribute above, whatever its resource. */
const SECRET_ATTRIBUTE_NAMES: ReadonlySet<string> = new Set(
	Object.values(SECRET_ATTRIBUTES).flat(),
);

/**
 * An event store's `payload` holds each changed attribute's values before and
 * after (`{ shared_secret: { from, to } }`): a secret attribute's change keeps
 * its name and loses both values.
 */
function withoutSecretChanges(attributes: unknown): unknown {
	if (
		typeof attributes !== 'object' ||
		attributes === null ||
		Array.isArray(attributes)
	) {
		return attributes;
	}
	// `unknown` because each attribute keeps its own type.
	const fields = attributes as Record<string, unknown>;
	const payload = fields.payload;
	if (
		typeof payload !== 'object' ||
		payload === null ||
		Array.isArray(payload)
	) {
		return attributes;
	}
	return {
		...fields,
		payload: Object.fromEntries(
			Object.entries(payload).map(([name, change]) => [
				name,
				SECRET_ATTRIBUTE_NAMES.has(name) ? '[REDACTED]' : change,
			]),
		),
	};
}

/** Removes SECRET_ATTRIBUTES from every resource object (`data`, `included`, at any depth). */
// `unknown` because answers are any JSON value.
export function withoutSecretFields(value: unknown, depth = 0): unknown {
	if (depth > 64 || typeof value !== 'object' || value === null) return value;
	if (Array.isArray(value)) {
		return value.map((item) => withoutSecretFields(item, depth + 1));
	}
	// `unknown` because each field keeps its own type.
	const fields = value as Record<string, unknown>;
	const dropped =
		typeof fields.type === 'string' &&
		Object.hasOwn(SECRET_ATTRIBUTES, fields.type)
			? SECRET_ATTRIBUTES[fields.type]
			: undefined;
	// `unknown` because each field keeps its own type.
	const result: Record<string, unknown> = {};
	for (const [key, inner] of Object.entries(fields)) {
		const cleaned = withoutSecretFields(inner, depth + 1);
		if (
			dropped &&
			key === 'attributes' &&
			typeof cleaned === 'object' &&
			cleaned !== null &&
			!Array.isArray(cleaned)
		) {
			result[key] = Object.fromEntries(
				Object.entries(cleaned).filter(([name]) => !dropped.includes(name)),
			);
			continue;
		}
		result[key] =
			fields.type === 'event_stores' && key === 'attributes'
				? withoutSecretChanges(cleaned)
				: cleaned;
	}
	return result;
}

/** The largest export or import file the download routes return, uncompressed. */
export const COMMERCELAYER_MAX_FILE_BYTES = 5 * 1024 * 1024;

/** Fetches a storage link (Commerce Layer's files sit on public, 5-minute links); tests replace it. */
export const commercelayerStorage = { download: downloadPublicFile };

/** A downloaded export or import file. */
export type CommercelayerFile = {
	format: string;
	contentType: string;
	size: number;
	content: string;
};

/**
 * Reads the export or import, fetches its gzipped file on the server and
 * returns the text: the storage link itself never leaves the plugin.
 */
async function downloadCommercelayerFile(
	token: string,
	kind: 'exports' | 'imports',
	parameter: string,
	options: CommercelayerRequest,
): Promise<CommercelayerFile> {
	const record = await sendCommercelayerRequest(token, {
		method: 'GET',
		path: `/${kind}/{${parameter}}`,
		pathParameters: options.pathParameters,
		requireJsonResponse: true,
	});
	const what = kind === 'exports' ? 'export' : 'import';
	const data =
		typeof record === 'object' && record !== null
			? // `unknown` because the record is untrusted provider JSON, narrowed below.
				(record as { data?: { attributes?: Record<string, unknown> } }).data
			: undefined;
	const attributes = data?.attributes ?? {};
	if (attributes.status !== 'completed') {
		const status =
			typeof attributes.status === 'string' &&
			/^[a-z_]{1,20}$/.test(attributes.status)
				? attributes.status
				: 'not ready';
		throw new Error(
			`The Commerce Layer ${what} is ${status}: its file is there once the status is completed`,
		);
	}
	const url = attributes.attachment_url;
	if (typeof url !== 'string' || url.length === 0) {
		throw new Error(`The completed Commerce Layer ${what} has no file`);
	}
	let bytes: Uint8Array;
	try {
		bytes = (
			await commercelayerStorage.download(url, {
				maxBytes: COMMERCELAYER_MAX_FILE_BYTES,
			})
		).bytes;
	} catch (error) {
		// The storage link signs the download: it stays out of the message.
		const message = error instanceof Error ? error.message : String(error);
		throw new Error(
			`Could not download the Commerce Layer ${what} file: ${message.split(url).join('[storage link]')}`,
		);
	}
	if (bytes[0] === 0x1f && bytes[1] === 0x8b) {
		try {
			bytes = gunzipSync(bytes, {
				maxOutputLength: COMMERCELAYER_MAX_FILE_BYTES,
			});
		} catch (error) {
			throw new Error(
				// Node's ERR_BUFFER_TOO_LARGE: the file passed maxOutputLength.
				(error as { code?: unknown } | null)?.code === 'ERR_BUFFER_TOO_LARGE'
					? `The Commerce Layer ${what} file is larger than 5 MB uncompressed: ${what} fewer records (filters) and download each part`
					: `The Commerce Layer ${what} file is not valid gzip`,
			);
		}
	}
	const csv = attributes.format === 'csv';
	return {
		format: csv ? 'csv' : 'json',
		contentType: csv ? 'text/csv' : 'application/json',
		size: bytes.length,
		content: new TextDecoder().decode(bytes),
	};
}

/**
 * What each resource type a cleanup removes can be filtered on: its id,
 * attributes and relationships (as its list route filters them, Y92).
 */
const CLEANUP_FIELDS: Readonly<Record<string, readonly string[]>> = {
	bundles: [
		'code',
		'compare_at_amount_cents',
		'compare_at_amount_float',
		'created_at',
		'currency_code',
		'description',
		'do_not_ship',
		'do_not_track',
		'formatted_compare_at_amount',
		'formatted_price_amount',
		'id',
		'image_url',
		'metadata',
		'name',
		'price_amount_cents',
		'price_amount_float',
		'reference',
		'reference_origin',
		'skus_count',
		'updated_at',
	],
	coupons: [
		'code',
		'created_at',
		'customer_single_use',
		'expires_at',
		'id',
		'metadata',
		'recipient_email',
		'reference',
		'reference_origin',
		'updated_at',
		'usage_count',
		'usage_limit',
	],
	gift_cards: [
		'balance_cents',
		'balance_float',
		'balance_log',
		'balance_max_cents',
		'balance_max_float',
		'code',
		'created_at',
		'currency_code',
		'distribute_discount',
		'expires_at',
		'formatted_balance',
		'formatted_balance_max',
		'formatted_initial_balance',
		'id',
		'image_url',
		'initial_balance_cents',
		'initial_balance_float',
		'metadata',
		'rechargeable',
		'recipient_email',
		'reference',
		'reference_origin',
		'single_use',
		'status',
		'updated_at',
		'usage_log',
	],
	prices: [
		'amount_cents',
		'amount_float',
		'compare_at_amount_cents',
		'compare_at_amount_float',
		'created_at',
		'currency_code',
		'formatted_amount',
		'formatted_compare_at_amount',
		'formatted_original_amount',
		'id',
		'jwt_custom_claim',
		'metadata',
		'original_amount_cents',
		'processed_at',
		'reference',
		'reference_origin',
		'resource_payload',
		'rule_outcomes',
		'rules',
		'sku_code',
		'updated_at',
	],
	promotions: [
		'active',
		'coupons_count',
		'created_at',
		'currency_code',
		'disabled_at',
		'exclusive',
		'expires_at',
		'id',
		'metadata',
		'name',
		'priority',
		'reference',
		'reference_origin',
		'starts_at',
		'status',
		'total_usage_count',
		'total_usage_limit',
		'total_usage_reached',
		'type',
		'updated_at',
		'weight',
	],
	sku_lists: [
		'created_at',
		'description',
		'id',
		'image_url',
		'manual',
		'metadata',
		'name',
		'reference',
		'reference_origin',
		'sku_code_regex',
		'slug',
		'updated_at',
	],
	sku_options: [
		'created_at',
		'currency_code',
		'delay_days',
		'delay_hours',
		'description',
		'formatted_price_amount',
		'id',
		'metadata',
		'name',
		'price_amount_cents',
		'price_amount_float',
		'reference',
		'reference_origin',
		'sku_code_regex',
		'updated_at',
	],
	skus: [
		'code',
		'created_at',
		'description',
		'do_not_ship',
		'do_not_track',
		'hs_tariff_number',
		'id',
		'image_url',
		'inventory',
		'jwt_custom_claim',
		'metadata',
		'name',
		'pieces_per_pack',
		'reference',
		'reference_origin',
		'unit_of_weight',
		'updated_at',
		'weight',
	],
	stock_items: [
		'created_at',
		'id',
		'low_quantity',
		'metadata',
		'quantity',
		'reference',
		'reference_origin',
		'sku_code',
		'updated_at',
	],
};
const CLEANUP_RELATIONSHIPS: Readonly<Record<string, readonly string[]>> = {
	bundles: [
		'attachments',
		'event_stores',
		'events',
		'market',
		'sku_list',
		'skus',
		'tags',
	],
	coupons: [
		'coupon_recipient',
		'event_stores',
		'events',
		'promotion_rule',
		'tags',
	],
	gift_cards: [
		'attachments',
		'event_stores',
		'events',
		'gift_card_recipient',
		'market',
		'tags',
	],
	prices: [
		'attachments',
		'event_stores',
		'jwt_customer',
		'jwt_markets',
		'jwt_stock_locations',
		'price_frequency_tiers',
		'price_list',
		'price_tiers',
		'price_volume_tiers',
		'sku',
	],
	promotions: [
		'attachments',
		'coupon_codes_promotion_rule',
		'coupons',
		'custom_promotion_rule',
		'event_stores',
		'events',
		'market',
		'order_amount_promotion_rule',
		'promotion_rules',
		'sku_list',
		'sku_list_promotion_rule',
		'tags',
	],
	sku_lists: [
		'attachments',
		'bundles',
		'customer',
		'event_stores',
		'links',
		'sku_list_items',
		'skus',
	],
	sku_options: ['attachments', 'event_stores', 'events', 'market', 'tags'],
	skus: [
		'attachments',
		'delivery_lead_times',
		'event_stores',
		'events',
		'jwt_customer',
		'jwt_markets',
		'jwt_stock_locations',
		'links',
		'prices',
		'shipping_category',
		'sku_list_items',
		'sku_lists',
		'sku_options',
		'stock_items',
		'stock_reservations',
		'tags',
	],
	stock_items: [
		'attachments',
		'event_stores',
		'reserved_stock',
		'sku',
		'stock_location',
		'stock_reservations',
	],
};

/** Commerce Layer's filter matchers (Filtering data), longest first. */
const MATCHERS = [
	'does_not_match_all',
	'does_not_match_any',
	'not_eq_or_null',
	'not_in_or_null',
	'not_i_cont_all',
	'not_i_cont_any',
	'does_not_match',
	'not_start_all',
	'not_start_any',
	'not_cont_all',
	'not_cont_any',
	'not_end_all',
	'not_end_any',
	'matches_all',
	'matches_any',
	'not_eq_all',
	'eq_or_null',
	'in_or_null',
	'i_cont_all',
	'i_cont_any',
	'not_i_cont',
	'start_all',
	'start_any',
	'cont_all',
	'cont_any',
	'gteq_all',
	'gteq_any',
	'lteq_all',
	'lteq_any',
	'not_start',
	'not_null',
	'end_all',
	'end_any',
	'not_cont',
	'not_end',
	'present',
	'matches',
	'gt_all',
	'gt_any',
	'lt_all',
	'lt_any',
	'not_eq',
	'not_in',
	'i_cont',
	'blank',
	'false',
	'jcont',
	'start',
	'cont',
	'gteq',
	'lteq',
	'null',
	'true',
	'end',
	'eq',
	'gt',
	'in',
	'lt',
] as const;

/** Whether `predicate` is `<attribute>_<matcher>` for the type (attributes may be joined by `_or_`). */
function isCleanupPredicate(type: string, predicate: string): boolean {
	const matcher = MATCHERS.find((name) => predicate.endsWith(`_${name}`));
	if (!matcher) return false;
	const subject = predicate.slice(0, -(matcher.length + 1));
	const fields = CLEANUP_FIELDS[type] ?? [];
	const relationships = CLEANUP_RELATIONSHIPS[type] ?? [];
	return subject
		.split('_or_')
		.every(
			(part) =>
				fields.includes(part) ||
				relationships.some(
					(name) =>
						part.startsWith(`${name}_`) && part.length > name.length + 1,
				),
		);
}

/**
 * A cleanup deletes every record of its type that its filters match, and
 * Commerce Layer ignores a filter it doesn't know: a typo or no filters at
 * all would delete every record. Filters must be given, and each must be a
 * predicate on the type (Y92).
 */
// `unknown` because the body was validated by the input schema, narrowed again here.
function checkCleanupFilters(body: unknown): void {
	const attributes =
		typeof body === 'object' && body !== null
			? // `unknown` because the attributes were validated by the input schema.
				((body as { attributes?: Record<string, unknown> }).attributes ?? {})
			: {};
	const type =
		typeof attributes.resource_type === 'string'
			? attributes.resource_type
			: '';
	const filters = attributes.filters;
	if (
		typeof filters !== 'object' ||
		filters === null ||
		Array.isArray(filters) ||
		Object.keys(filters).length === 0
	) {
		throw new Error(
			'cleanups.create needs filters: without them Commerce Layer deletes every record of the resource type. Name the records with a predicate such as {"code_start": "SHIRT"} or {"id_in": ["..."]}',
		);
	}
	if (!Object.hasOwn(CLEANUP_FIELDS, type)) return;
	const wrong = Object.keys(filters).filter(
		(predicate) => !isCleanupPredicate(type, predicate),
	).length;
	if (wrong > 0) {
		throw new Error(
			`cleanups.create: ${wrong} filter${wrong === 1 ? ' is' : 's are'} not a predicate on ${type} (an attribute or relationship of ${type} plus a matcher such as _eq, _in, _start or _lt); Commerce Layer would ignore ${wrong === 1 ? 'it' : 'them'} and delete more than asked. ${type} filters on ${(CLEANUP_FIELDS[type] ?? []).join(', ')} and the relationships ${(CLEANUP_RELATIONSHIPS[type] ?? []).join(', ')}`,
		);
	}
}
