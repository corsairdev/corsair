import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	BinaryResponse,
	DownloadDeps,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, downloadPublicFile, request } from 'corsair/http';

/**
 * GetResponse APIv3 (https://apireference.getresponse.com/). Every route takes
 * the account's API key as `X-Auth-Token: api-key <key>`, or an OAuth access
 * token as `Authorization: Bearer <token>`. GetResponse MAX accounts use their
 * environment's host and send their domain in `X-Domain`.
 */
export const GETRESPONSE_API_BASE = 'https://api.getresponse.com/v3';

export const GETRESPONSE_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const GETRESPONSE_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type GetResponseCallContext = {
	key: string;
	tenantId?: string;
	options: { environment?: string; domain?: string };
	/** Core's OAuth refresh: the new access token (Y94). */
	_refreshAuth?: () => Promise<string>;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeGetResponsePathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid GetResponse path value');
	}
	return encodeURIComponent(value);
}

export type GetResponseHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type GetResponseRequest = {
	method: GetResponseHttpMethod;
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
	 * One attempt only, even on a 429: a route whose 429 means a daily quota
	 * is spent (R8), where waiting out Retry-After would hold the call for hours.
	 */
	singleAttempt?: boolean;
	/**
	 * Sent values that are GetResponse's own words (enum members, `true`/`false`,
	 * field names): left in error text, so a reason that names them survives.
	 */
	plain?: readonly string[];
};

/**
 * The API host of each GetResponse environment (the `servers` of
 * apireference.getresponse.com): standard accounts, and GetResponse MAX
 * accounts in the US and Polish environments.
 */
export const GETRESPONSE_HOSTS = {
	getresponse: GETRESPONSE_API_BASE,
	'max-us': 'https://api3.getresponse360.com/v3',
	'max-pl': 'https://api3.getresponse360.pl/v3',
} as const;

export type GetResponseEnvironment = keyof typeof GETRESPONSE_HOSTS;

/** How the secret goes out: `X-Auth-Token: api-key <key>`, or an OAuth `Bearer` token. */
export type GetResponseAuthKind = 'api_key' | 'oauth_2';

/** One login as the key builder binds it: the secret, how it is sent, and where it goes. */
export type GetResponseCredential = {
	key: string;
	auth: GetResponseAuthKind;
	environment: GetResponseEnvironment;
	/** A MAX account's custom domain, sent as `X-Domain` on every call. */
	domain?: string;
};

/** `getresponse` (the default), `max-us` or `max-pl`; anything else is refused. */
export function getresponseEnvironment(
	value: string | undefined,
): GetResponseEnvironment {
	const name = (value ?? '').trim().toLowerCase() || 'getresponse';
	if (!Object.hasOwn(GETRESPONSE_HOSTS, name)) {
		throw new Error(
			'Invalid GetResponse environment: use getresponse, max-us or max-pl',
		);
	}
	return name as GetResponseEnvironment;
}

/**
 * A MAX account's domain as GetResponse wants it in `X-Domain`: the bare
 * name, without `https://` or a path (`contoso.com`, `news.contoso.com`).
 */
export function getresponseDomain(value: string): string {
	const domain = value
		.trim()
		.toLowerCase()
		.replace(/^https?:\/\//, '')
		.replace(/[/?#].*$/, '')
		.replace(/\.$/, '');
	if (
		!/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,61}[a-z0-9]$/.test(
			domain,
		)
	) {
		throw new Error(
			'Invalid GetResponse domain: use the MAX account domain, such as news.contoso.com',
		);
	}
	return domain;
}

/** The key builder's value: the credential as JSON, which the transport reads back with credentialOf. */
export function bindGetResponseCredential(
	credential: GetResponseCredential,
): string {
	return JSON.stringify(credential);
}

/**
 * The credential a call uses. The key builder binds the secret to its
 * environment and domain as one JSON value, so a tenant's secret never goes to
 * another tenant's host. A bare key (tests, direct calls) is an API key for
 * the default tenant's `environment` and `domain` options.
 */
export function credentialOf(
	ctx: GetResponseCallContext,
): GetResponseCredential {
	let credential: GetResponseCredential;
	if (ctx.key.startsWith('{')) {
		let parsed: unknown;
		try {
			parsed = JSON.parse(ctx.key);
		} catch {
			throw new AuthMissingError('getresponse', 'api_key');
		}
		// `unknown` until each field is checked below.
		const fields = (parsed ?? {}) as Record<string, unknown>;
		if (
			typeof fields.key !== 'string' ||
			!fields.key ||
			(fields.auth !== 'api_key' && fields.auth !== 'oauth_2')
		) {
			throw new AuthMissingError('getresponse', 'api_key');
		}
		credential = {
			key: fields.key,
			auth: fields.auth,
			environment: getresponseEnvironment(
				typeof fields.environment === 'string' ? fields.environment : undefined,
			),
			...(typeof fields.domain === 'string' && fields.domain
				? { domain: getresponseDomain(fields.domain) }
				: {}),
		};
	} else {
		const local =
			(ctx.tenantId ?? 'default') === 'default' ? ctx.options : undefined;
		credential = {
			key: ctx.key,
			auth: 'api_key',
			environment: getresponseEnvironment(local?.environment),
			...(local?.domain ? { domain: getresponseDomain(local.domain) } : {}),
		};
	}
	if (credential.environment !== 'getresponse' && !credential.domain) {
		throw new Error(
			'GetResponse MAX accounts need their domain (the X-Domain header): set `domain` with `environment`',
		);
	}
	return credential;
}

/** The API base of a credential's environment. */
export function baseUrlOf(credential: GetResponseCredential): string {
	return GETRESPONSE_HOSTS[credential.environment];
}

function configFor(base: string, credential: GetResponseCredential) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeGetResponsePathValue,
		TIMEOUT: GETRESPONSE_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json',
			...(credential.auth === 'oauth_2'
				? { Authorization: `Bearer ${credential.key}` }
				: { 'X-Auth-Token': `api-key ${credential.key}` }),
			...(credential.domain ? { 'X-Domain': credential.domain } : {}),
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core sleeps any `Retry-After` in full, however long (an hourly or daily
 * reset), so it sends each request once (`maxRetries: 0`) and
 * `makeGetResponseRequest` retries a 429 itself: up to three times, after
 * `Retry-After` (seconds) or 1, 2 and 4 seconds, and never when the wait would
 * pass a minute. That 429 reaches the caller at once with its `retryAfter`.
 */
export const GETRESPONSE_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		// The seconds left in GetResponse's 10-minute window (not a timestamp):
		// core reads a digits-only value here as the seconds to wait.
		retryAfter: 'x-ratelimit-reset',
		remaining: 'x-ratelimit-remaining',
		limit: 'x-ratelimit-limit',
	},
};

/** How many times a 429 is retried. */
export const GETRESPONSE_MAX_RETRIES = 3;

/** The longest wait before a retry; a longer `Retry-After` fails at once. */
export const GETRESPONSE_MAX_RETRY_WAIT_MS = 60_000;

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: not a 429, out of retries, a wait past a minute.
 */
export function getResponseRetryWaitMs(
	error: ApiError,
	attempt: number,
): number | undefined {
	if (error.status !== 429 || attempt > GETRESPONSE_MAX_RETRIES)
		return undefined;
	const wait =
		error.retryAfter ??
		getresponseResetMs(error.body) ??
		1000 * 2 ** (attempt - 1);
	return wait > GETRESPONSE_MAX_RETRY_WAIT_MS ? undefined : wait;
}

function mediaTypeFor(options: GetResponseRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	if (typeof FormData !== 'undefined' && body instanceof FormData) {
		return undefined;
	}
	return 'application/json';
}

/**
 * Sends one GetResponse call through core's transport; retries a 429 as
 * `getResponseRetryWaitMs` allows and raises `ApiError` with the status.
 */
export async function makeGetResponseRequest(
	ctx: GetResponseCallContext,
	options: GetResponseRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('getresponse', 'api_key');
	}
	let credential = credentialOf(ctx);
	const base = baseUrlOf(credential);
	let config = configFor(base, credential);
	// Y94: one refresh per call (core's own 401 retry is for reads only).
	let refreshed = false;
	const usedKeys = [credential.key];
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
	// Y64: every wait of one call, added up, stays within GETRESPONSE_MAX_RETRY_WAIT_MS.
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		try {
			return await request<unknown>(config, requestOptions, {
				rateLimitConfig: options.singleAttempt
					? { ...GETRESPONSE_RATE_LIMIT_CONFIG, maxRetries: 0 }
					: GETRESPONSE_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			// GetResponse: "You need to refresh your access token if you receive
			// this error message as a response to your request" (401, code 1014),
			// on any route. A 401 means the call didn't happen, so an OAuth call is
			// sent once more with the refreshed token, writes included (Y94).
			if (
				error instanceof ApiError &&
				error.status === 401 &&
				credential.auth === 'oauth_2' &&
				!refreshed &&
				typeof ctx._refreshAuth === 'function'
			) {
				refreshed = true;
				credential = { ...credential, key: await ctx._refreshAuth() };
				usedKeys.push(credential.key);
				config = configFor(base, credential);
				continue;
			}
			const wait =
				// A single-attempt route (a daily quota) is never retried here either.
				error instanceof ApiError && !options.singleAttempt
					? getResponseRetryWaitMs(error, attempt)
					: undefined;
			if (
				wait !== undefined &&
				waited + wait <= GETRESPONSE_MAX_RETRY_WAIT_MS
			) {
				waited += wait;
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			if (error instanceof ApiError) {
				throw withoutRequestData(error, usedKeys, base, options.plain);
			}
			throw error;
		}
	}
}

/** GetResponse's paging headers on a list page; see endpoints/paging.ts. */
export type GetResponsePageHeaders = {
	currentPage?: number;
	totalPages?: number;
	totalCount?: number;
};

function headerCount(headers: Headers, name: string): number | undefined {
	const raw = headers.get(name)?.trim();
	return raw && /^\d+$/.test(raw) ? Number(raw) : undefined;
}

/** The request URL as core's transport builds it: encoded path values, `name[key]=value` maps, repeated lists. */
export function getresponseRequestUrl(
	base: string,
	options: GetResponseRequest,
): string {
	const path = options.path.replace(/\{(\w+)\}/g, (whole, name: string) =>
		options.pathParameters?.[name] === undefined
			? whole
			: encodeGetResponsePathValue(options.pathParameters[name]),
	);
	const parts: string[] = [];
	const add = (key: string, value: unknown) => {
		if (value === undefined || value === null) return;
		if (Array.isArray(value)) {
			for (const item of value) add(key, item);
		} else if (typeof value === 'object') {
			for (const [inner, item] of Object.entries(value)) {
				add(`${key}[${inner}]`, item);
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
	return `${base}${path}${parts.length > 0 ? `?${parts.join('&')}` : ''}`;
}

/** A response body as core reads it: JSON by content type, else text; none when unreadable. */
async function readGetResponseBody(response: Response): Promise<unknown> {
	if (response.status === 204) return undefined;
	const contentType = response.headers.get('content-type')?.toLowerCase();
	const text = await response.text().catch(() => undefined);
	if (text === undefined || !contentType) return undefined;
	if (
		contentType.startsWith('application/json') ||
		contentType.startsWith('application/problem+json')
	) {
		try {
			return JSON.parse(text);
		} catch {
			return undefined;
		}
	}
	return text;
}

/**
 * A list GET that keeps GetResponse's paging headers (`CurrentPage`,
 * `TotalPages`, `TotalCount`), which core's transport drops. It is sent with
 * `fetch` and otherwise matches `makeGetResponseRequest`: the same URL, auth
 * and `X-Domain` headers and timeout, a 429 retried as
 * `getResponseRetryWaitMs` allows (`X-RateLimit-Reset` read as seconds), and
 * failures raised as the same scrubbed `ApiError`.
 */
export async function makeGetResponsePagedRequest(
	ctx: GetResponseCallContext,
	options: GetResponseRequest,
): Promise<{ body: unknown; page: GetResponsePageHeaders }> {
	if (!ctx.key) {
		throw new AuthMissingError('getresponse', 'api_key');
	}
	if (options.method !== 'GET' || options.body !== undefined) {
		throw new Error('GetResponse paging headers are read on GET routes only');
	}
	let credential = credentialOf(ctx);
	const base = baseUrlOf(credential);
	let config = configFor(base, credential);
	const usedKeys = [credential.key];
	let refreshed = false;
	const url = getresponseRequestUrl(base, options);
	const requestOptions: ApiRequestOptions = {
		method: 'GET',
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
	};
	// Y64: every wait of one call, added up, stays within GETRESPONSE_MAX_RETRY_WAIT_MS.
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(url, {
			method: 'GET',
			headers: { ...config.HEADERS, ...options.headers },
			credentials: 'omit',
			signal: AbortSignal.timeout(config.TIMEOUT),
		});
		const body = await readGetResponseBody(response);
		if (response.ok) {
			const page: GetResponsePageHeaders = {};
			const currentPage = headerCount(response.headers, 'CurrentPage');
			const totalPages = headerCount(response.headers, 'TotalPages');
			const totalCount = headerCount(response.headers, 'TotalCount');
			if (currentPage !== undefined) page.currentPage = currentPage;
			if (totalPages !== undefined) page.totalPages = totalPages;
			if (totalCount !== undefined) page.totalCount = totalCount;
			return { body, page };
		}
		// GetResponse's 401 (code 1014) asks for a refresh on any route (Y94).
		if (
			response.status === 401 &&
			credential.auth === 'oauth_2' &&
			!refreshed &&
			typeof ctx._refreshAuth === 'function'
		) {
			refreshed = true;
			credential = { ...credential, key: await ctx._refreshAuth() };
			usedKeys.push(credential.key);
			config = configFor(base, credential);
			continue;
		}
		const reset = headerCount(response.headers, 'X-RateLimit-Reset');
		const error = new ApiError(
			requestOptions,
			{
				url,
				ok: false,
				status: response.status,
				statusText: response.statusText,
				body,
			},
			`GetResponse request failed with HTTP ${response.status}`,
			// Rate-limit details on a 429 only, as core's transport records them.
			response.status === 429
				? {
						retryAfter: reset === undefined ? undefined : reset * 1000,
						rateLimitRemaining: headerCount(
							response.headers,
							'X-RateLimit-Remaining',
						),
						rateLimitLimit: headerCount(response.headers, 'X-RateLimit-Limit'),
					}
				: undefined,
		);
		const wait = options.singleAttempt
			? undefined
			: getResponseRetryWaitMs(error, attempt);
		if (wait !== undefined && waited + wait <= GETRESPONSE_MAX_RETRY_WAIT_MS) {
			waited += wait;
			await new Promise((done) => setTimeout(done, wait));
			continue;
		}
		throw withoutRequestData(error, usedKeys, base, options.plain);
	}
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. GetResponse requests and responses carry subscribers' personal data (emails, names, IPs, activity) so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case GetResponse quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides GetResponse's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string | readonly string[],
	base: string = GETRESPONSE_API_BASE,
	plain: readonly string[] = [],
): ApiError {
	const vendorWords = new Set(plain);
	const credentials = credentialStrings(error.request);
	const keys = typeof key === 'string' ? [key] : (key ?? []);
	const sent: SentString[] = [
		...keys
			.filter((text) => text)
			.map((text) => ({ text, wholeWord: false, credential: true as const })),
		...[...credentials]
			.filter((text) => !/[\p{L}\p{N}]/u.test(text))
			.map((text) => ({ text, wholeWord: false, credential: true as const })),
		...sentStrings(error.request).filter(
			(item) => credentials.has(item.text) || !vendorWords.has(item.text),
		),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(error.body), sent);
	const message = getresponseErrorMessage(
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
 * GetResponse's own error body (apireference.getresponse.com, ErrorResponse):
 * `{ httpStatus, code, codeDescription, message, moreInfo, context, uuid }`.
 * The reason is the message with GetResponse's error code, plus the field and
 * description a validation error (code 1000) names in `context`, the reset
 * time and limit a 429 names there (`timeToReset`, `currentLimit`), and the
 * error's `uuid`, which GetResponse support asks for (Y51).
 */
// `unknown` because the body's fields are untrusted provider JSON.
function getresponseReason(
	fields: Record<string, unknown>,
): string | undefined {
	const message = textOf(fields.message);
	if (!message || typeof fields.code !== 'number') return undefined;
	const context =
		typeof fields.context === 'object' &&
		fields.context !== null &&
		!Array.isArray(fields.context)
			? // `unknown` because each context field is narrowed below.
				(fields.context as Record<string, unknown>)
			: {};
	const field = textOf(context.fieldName);
	const detail = textOf(context.errorDescription);
	const extra = detail ? ` (${field ? `${field}: ` : ''}${detail})` : '';
	const reset = wholeNumberText(context.timeToReset);
	const limit = wholeNumberText(context.currentLimit);
	const window = [
		...(reset ? [`resets in ${reset} seconds`] : []),
		...(limit ? [`limit ${limit}`] : []),
	].join(', ');
	const uuid = textOf(fields.uuid);
	return `${message}${extra}${window ? ` (${window})` : ''} [code ${fields.code}]${uuid ? ` (error id ${uuid})` : ''}`;
}

/**
 * The wait a 429 body names (`context.timeToReset`, seconds left in
 * GetResponse's window), in milliseconds: the fallback when the
 * `X-RateLimit-Reset` header is missing or not plain digits (Y72).
 */
// `unknown` because the body is untrusted provider JSON.
export function getresponseResetMs(body: unknown): number | undefined {
	if (typeof body !== 'object' || body === null || Array.isArray(body)) {
		return undefined;
	}
	// `unknown` because each field is narrowed below.
	const context = (body as Record<string, unknown>).context;
	if (typeof context !== 'object' || context === null) return undefined;
	const seconds = wholeNumberText(
		(context as Record<string, unknown>).timeToReset,
	);
	return seconds === undefined ? undefined : Number(seconds) * 1000;
}

/**
 * A whole number GetResponse sent as a number, as digits, or with its unit
 * (the docs' 429 example has `"timeToReset": "100 seconds"`), as text.
 */
// `unknown` because the value is untrusted provider JSON.
function wholeNumberText(value: unknown): string | undefined {
	if (typeof value === 'number' && Number.isSafeInteger(value) && value >= 0) {
		return String(value);
	}
	if (typeof value !== 'string') return undefined;
	return /^(\d{1,12})(?: seconds?)?$/.exec(value.trim())?.[1];
}

/**
 * An OAuth 2 error body (RFC 6749 section 5.2: `{ error, error_description }`),
 * as an OAuth token or a Bearer check answers: the description with the code.
 */
// `unknown` because the body's fields are untrusted provider JSON.
function oauthReason(fields: Record<string, unknown>): string | undefined {
	const description = textOf(fields.error_description);
	if (!description) return undefined;
	const code = textOf(fields.error);
	return code ? `${description} (${code})` : description;
}

/**
 * The reason in a GetResponse error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function getresponseErrorMessage(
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
		getresponseReason(fields) ??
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
	const text = `GetResponse ${status}: ${reason || statusText || 'request failed'}`;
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
export function nameWords(key: string): string[] {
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
export function isSecretName(key: string): boolean {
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

type SentString = { text: string; wholeWord: boolean; credential?: true };

/** Headers every call sends the same way: not values the caller chose. */
const TRANSPORT_HEADERS = new Set([
	'accept',
	'authorization',
	'content-type',
	'user-agent',
]);

/**
 * Link words that make a query parameter a key (Y50): GetResponse lets a
 * callback URL carry any parameter name ("The parameter value and the name
 * can be anything you want"). A name is a key when it is a credential's name,
 * as for fields (`webhook_secret`, `access_token`, `apiKey`, `password`), or
 * one of its words is `sig`, `auth` or `hmac`, or it is `key` or Azure
 * Functions' `code` alone, or a signed link's `X-Amz-*`. Whole words only:
 * `keyword`, `design`, `author`, `signup` and `passive` stay (Y78).
 */
const LINK_KEY_WORDS: ReadonlySet<string> = new Set(['sig', 'auth', 'hmac']);

/** Whether a query parameter name (percent-encoded or not) names a key. */
export function isLinkKeyName(name: string): boolean {
	let decoded = name;
	try {
		decoded = decodeURIComponent(name.replaceAll('+', ' '));
	} catch {
		// A malformed escape stays as written.
	}
	const words = nameWords(decoded);
	const whole = words.join('');
	return (
		isSecretName(decoded) ||
		words.some((word) => LINK_KEY_WORDS.has(word)) ||
		whole === 'key' ||
		whole === 'code' ||
		(words[0] === 'x' && words[1] === 'amz')
	);
}

/**
 * The values of a sent link's key parameters (`isLinkKeyName`: `secret`,
 * `token`, `x_auth`, `sig`, `key`, `code`), as sent and percent-encoded.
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
		if (!key || !isLinkKeyName(name)) continue;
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
		if (typeof FormData !== 'undefined' && value instanceof FormData) {
			// Text fields and file names; file contents are never read.
			// Each field by its own name, as a JSON field is (Y81).
			value.forEach((entry, name) => {
				const named = secret || isScrubbedName(name) || ID_KEY.test(name);
				if (typeof entry === 'string') visit(entry, depth + 1, named, sentBody);
				else if (typeof File !== 'undefined' && entry instanceof File) {
					visit(entry.name, depth + 1, named, sentBody);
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
 * The vendor's own addresses (getresponse.com and getresponse.pl, MAX's
 * getresponse360.com and getresponse360.pl: hosts and emails, a support address)
 * in a reason are never the caller's data: a sent value inside one doesn't
 * turn it into `support@[REDACTED].com` (Y97). Only the host is kept: a
 * path or query after it is scrubbed as usual, and a sent value that
 * reaches past the address is scrubbed whole. Bounded parts (a 64-character
 * local part, ten 63-character labels) keep the scan linear on long text.
 */
const VENDOR_ADDRESS =
	/(?<![A-Za-z0-9.-])(?:[A-Za-z0-9._%+-]{1,64}@)?(?:[A-Za-z0-9-]{1,63}\.){0,10}getresponse(?:360)?\.(?:com|pl)(?![A-Za-z0-9-]|\.[A-Za-z0-9])/gi;

/**
 * Marks every sent string and every UNSENT match on the text as it came
 * back, then replaces each run of overlapping marks once, with the label of
 * its outermost mark. A sent value that holds an email still matches in
 * full, and an email that holds a sent value still goes whole.
 */
function scrubText(text: string, sent: SentString[]): string {
	const marks: { start: number; end: number; label: string; sent?: true }[] =
		[];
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
		// A credential is scrubbed whatever it holds.
		if (!item.text || (!item.credential && !/[\p{L}\p{N}]/u.test(item.text)))
			continue;
		if (item.wholeWord) {
			const pattern = new RegExp(
				`(?<![A-Za-z0-9])${escapeRegExp(item.text)}(?![A-Za-z0-9])`,
				'g',
			);
			for (const match of text.matchAll(pattern)) {
				const at = match.index ?? 0;
				marks.push({
					start: at,
					end: at + match[0].length,
					label: REDACTED,
					sent: true,
				});
			}
			continue;
		}
		for (
			let at = text.indexOf(item.text);
			at !== -1;
			at = text.indexOf(item.text, at + item.text.length)
		) {
			marks.push({
				start: at,
				end: at + item.text.length,
				label: REDACTED,
				sent: true,
			});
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
					(span) =>
						mark.start >= span.start &&
						mark.end <= span.end &&
						// The caller sent the whole address: it is theirs, not GetResponse's.
						!(mark.sent && mark.start === span.start && mark.end === span.end),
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
 * `<base>/ab-tests/subject/4821?page_size=5` → `<base>/ab-tests/subject/{abTestId}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = GETRESPONSE_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/ab-tests/subject?page_size=5` → `https://…/ab-tests/subject?[REDACTED]`. */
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

/** Download hooks for tests (no DNS lookup or socket); empty in use. */
export const reportDownloadDeps: { current: DownloadDeps } = { current: {} };

type ReportFile = {
	id: string;
	url: string;
	status: string;
	expiresAt: string;
};

/** The `files` of a custom report (customReports.get). */
// `unknown` because the report is untrusted provider JSON.
function reportFiles(report: unknown): ReportFile[] {
	const files =
		typeof report === 'object' &&
		report !== null &&
		Array.isArray((report as { files?: unknown }).files)
			? (report as { files: unknown[] }).files
			: [];
	return files.flatMap((file) => {
		if (typeof file !== 'object' || file === null) return [];
		// `unknown` because each field is narrowed below.
		const record = file as Record<string, unknown>;
		if (typeof record.customReportFileId !== 'string') return [];
		return [
			{
				id: record.customReportFileId,
				url: typeof record.downloadUrl === 'string' ? record.downloadUrl : '',
				status: typeof record.status === 'string' ? record.status : 'unknown',
				expiresAt: typeof record.expiresAt === 'string' ? record.expiresAt : '',
			},
		];
	});
}

/** Each file as `id (status)`, for an error that has to name them. */
function fileList(files: readonly ReportFile[]): string {
	return files.map((file) => `${file.id} (${file.status})`).join(', ');
}

/**
 * customReports.downloadFile (Y54): reads the report with the tenant's
 * credential, then fetches one file from the `downloadUrl` GetResponse
 * regenerates on that read ("valid for 5 minutes"). The link goes out with no
 * GetResponse credential, through core's public download (public hosts only,
 * each redirect checked, core's 25 MB cap), and each failure keeps its own
 * reason (Y55).
 */
export async function downloadGetResponseReportFile(
	ctx: GetResponseCallContext,
	options: GetResponseRequest,
): Promise<BinaryResponse> {
	const reportId = options.pathParameters?.customReportId ?? '';
	const wanted = options.query?.customReportFileId;
	const report = await makeGetResponseRequest(ctx, {
		method: 'GET',
		path: '/custom-reports/{customReportId}',
		pathParameters: { customReportId: reportId },
		query: {},
		...(options.plain ? { plain: options.plain } : {}),
	});
	const files = reportFiles(report);
	const file =
		typeof wanted === 'string'
			? files.find((item) => item.id === wanted)
			: // The newest ready file: the one that expires last.
				files
					.filter((item) => item.status === 'ready')
					.sort((a, b) => b.expiresAt.localeCompare(a.expiresAt))[0];
	if (!file) {
		throw new Error(
			typeof wanted === 'string'
				? `GetResponse custom report ${reportId} has no file ${wanted}; its files: ${fileList(files) || 'none yet'}.`
				: `GetResponse custom report ${reportId} has no ready file yet${files.length ? ` (${fileList(files)})` : ''}; wait for its "generated" webhook or check customReports.get.`,
		);
	}
	if (file.status !== 'ready') {
		throw new Error(
			`GetResponse report file ${file.id} is ${file.status}, not ready; wait for the report's "generated" webhook or check customReports.get.`,
		);
	}
	if (!file.url) {
		throw new Error(
			`GetResponse report file ${file.id} came back without a download link.`,
		);
	}
	try {
		const got = await downloadPublicFile(
			file.url,
			{},
			reportDownloadDeps.current,
		);
		return { bytes: got.bytes, contentType: got.contentType };
	} catch (error) {
		throw new Error(
			`GetResponse report file ${file.id} could not be downloaded: ${downloadReason(error)}`,
		);
	}
}

/**
 * Why a report download failed, one message per cause (Y55): an expired or
 * refused link, a missing file, another status, a timeout, or core's own
 * reason (size cap, private address, DNS, redirects). Never the link itself.
 */
// `unknown` because anything can be thrown.
function downloadReason(error: unknown): string {
	// By name, not `instanceof Error`: the abort reason is a DOMException,
	// which may come from another realm.
	const name =
		typeof error === 'object' && error !== null && 'name' in error
			? error.name
			: undefined;
	if (name === 'TimeoutError' || name === 'AbortError') {
		return 'the file host did not answer within 30 seconds';
	}
	const message = error instanceof Error ? error.message : String(error);
	const status = /^Could not download the file \((\d{3})\)/.exec(message)?.[1];
	if (status === '401' || status === '403' || status === '410') {
		return `the link was refused (${status}); it is valid for 5 minutes, so call customReports.downloadFile again for a fresh one`;
	}
	if (status === '404') {
		return 'the file is no longer there (404); it may have expired';
	}
	if (status) return `the file host answered ${status}`;
	return message;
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
