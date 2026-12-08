import { STATUS_CODES } from 'node:http';
import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Currencyapi's HTTP API (https://currencyapi.com/docs/). Every route takes the account's API key in
 * the `apikey` header.
 */
export const CURRENCYAPI_API_BASE = 'https://api.currencyapi.com';

export const CURRENCYAPI_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const CURRENCYAPI_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type CurrencyapiCallContext = {
	key: string;
	tenantId?: string;
	options: { baseUrl?: string };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeCurrencyapiPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Currencyapi path value');
	}
	return encodeURIComponent(value);
}

export type CurrencyapiHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type CurrencyapiRequest = {
	method: CurrencyapiHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value, a multipart or URL-encoded form, or raw bytes. */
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
	timeoutMs?: number;
	/**
	 * One attempt only, even on a 429: a route whose 429 means a daily quota
	 * is spent (R8), where waiting out Retry-After would hold the call for hours.
	 */
	singleAttempt?: boolean;
	/**
	 * Caller strings that aren't values the transport can see: map keys
	 * (metadata keys) and file names. Scrubbed from error bodies like the
	 * values sent.
	 */
	sensitive?: string[];
};

/** The API base: the plugin's `baseUrl` option (a self-hosted server or a proxy), else Currencyapi's own. */
export function baseUrlOf(ctx: CurrencyapiCallContext): string {
	const configured =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.baseUrl?.trim()
			: undefined;
	if (!configured) return CURRENCYAPI_API_BASE;
	const url = new URL(configured);
	if (
		url.username ||
		url.password ||
		url.href.includes('?') ||
		url.href.includes('#')
	) {
		throw new Error(
			'Currencyapi baseUrl cannot include credentials, a query or a fragment',
		);
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'Currencyapi baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	return configured.replace(/\/+$/, '');
}

function configFor(
	base: string,
	key: string,
	timeoutMs?: number,
	rawPathValues?: Set<string>,
) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: (value: string) =>
			rawPathValues?.has(value) ? value : encodeCurrencyapiPathValue(value),
		TIMEOUT: Math.ceil(timeoutMs ?? CURRENCYAPI_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			apikey: key,
		},
	} satisfies OpenAPIConfig;
}

/** Backoff settings for the provider’s temporary request rate limit. */
export const CURRENCYAPI_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'Retry-After',
		remaining: 'X-RateLimit-Remaining-Quota-Month',
		limit: 'X-RateLimit-Limit-Quota-Month',
	},
};

function mediaTypeFor(options: CurrencyapiRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	if (typeof FormData !== 'undefined' && body instanceof FormData) {
		return undefined;
	}
	if (
		typeof URLSearchParams !== 'undefined' &&
		body instanceof URLSearchParams
	) {
		return 'application/x-www-form-urlencoded';
	}
	return 'application/json';
}

/**
 * Sends a Currencyapi call and retries temporary rate limits. Quota exhaustion returns immediately.
 */
export async function makeCurrencyapiRequest(
	ctx: CurrencyapiCallContext,
	options: CurrencyapiRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('currencyapi', 'api_key');
	}
	const base = baseUrlOf(ctx);
	const config = configFor(
		base,
		ctx.key,
		options.timeoutMs,
		options.rawPathValues,
	);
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
	for (let attempt = 0; ; attempt += 1) {
		try {
			return await request<unknown>(config, requestOptions, {
				rateLimitConfig: { ...CURRENCYAPI_RATE_LIMIT_CONFIG, maxRetries: 0 },
			});
		} catch (error) {
			if (!(error instanceof ApiError)) throw error;
			const delay = currencyapiRetryDelay(
				error,
				attempt,
				options.singleAttempt,
			);
			if (delay === undefined)
				throw withoutRequestData(error, base, ctx.key, options.sensitive);
			await new Promise<void>((resolve) => setTimeout(resolve, delay));
		}
	}
}

const REDACTED = '[REDACTED]';

const documentedReasons: Readonly<Record<string, string>> = {
	missing_api_key: 'No API key was supplied',
	invalid_api_key: 'The API key is invalid',
	key_not_allowed_for_product: 'The API key cannot access this product',
	referrer_not_allowed: "The request's referrer is forbidden",
	quota_exceeded: 'The monthly request quota is exhausted',
	grace_quota_exceeded: 'The grace request quota is exhausted',
	overage_quota_exceeded: 'The overage request quota is exhausted',
	rate_limit_exceeded: 'The request rate limit was exceeded',
	not_found: 'No matching data was found',
	forbidden: 'Access forbidden',
	plan_upgrade_required: 'This endpoint or parameter requires a different plan',
};

const MAX_ERROR_DEPTH = 6;

function errorFields(value: unknown): Record<string, unknown> {
	return value !== null && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function errorText(...values: unknown[]): string | undefined {
	return values
		.find(
			(value): value is string =>
				typeof value === 'string' &&
				value.trim() !== '' &&
				!value.trimStart().startsWith('<'),
		)
		?.trim();
}

function currencyapiErrorCode(body: unknown): unknown {
	const fields = errorFields(body);
	const detail = errorFields(fields.error);
	const providerStatus = errorFields(fields.status);
	return (
		detail.code ??
		detail.error_code ??
		fields.code ??
		fields.Code ??
		fields.error_code ??
		providerStatus.code ??
		(typeof fields.error === 'string' &&
		Object.hasOwn(documentedReasons, fields.error)
			? fields.error
			: undefined)
	);
}

/** Retain the provider's message and code without returning the raw request or error body. */
export function withoutRequestData(
	error: ApiError,
	base: string,
	key?: string,
	sensitive: readonly string[] = [],
): ApiError {
	const credentials: string[] = [...sensitive];
	if (key) {
		credentials.push(key);
		// Some key builders pack a related set of credentials into ctx.key.
		if (key.startsWith('{')) {
			try {
				for (const value of Object.values(errorFields(JSON.parse(key)))) {
					if (typeof value === 'string') credentials.push(value);
				}
			} catch {
				// The key itself is already covered.
			}
		}
	}
	const sent = [
		...credentials
			.filter(Boolean)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const fields = errorFields(error.body);
	const detail = errorFields(fields.error);
	const providerStatus = errorFields(fields.status);
	const rawCode = currencyapiErrorCode(error.body);
	const code =
		typeof rawCode === 'number' ||
		(typeof rawCode === 'string' && /^[A-Za-z0-9_-]+$/.test(rawCode))
			? rawCode
			: undefined;
	const status = error.status;
	const candidate = errorText(
		fields.message,
		fields.Message,
		fields.error_message,
		detail.message,
		detail.error_message,
		detail.info,
		detail.detail,
		providerStatus.message,
		fields.detail,
		fields.error,
		error.body,
	);
	const mapped =
		code !== undefined && Object.hasOwn(documentedReasons, String(code))
			? documentedReasons[String(code)]
			: undefined;
	const safeMessage =
		typeof candidate === 'string' ? scrubSent(candidate, sent) : undefined;
	const fallback = mapped ?? STATUS_CODES[status] ?? `HTTP ${status}`;
	const reason =
		safeMessage && safeMessage !== REDACTED
			? safeMessage
			: scrubSent(fallback, sent);
	const safeCode =
		typeof code === 'string' ? String(scrubSent(code, sent)) : code;
	return new ApiError(
		{ method: error.request.method, url: error.request.url },
		{
			url: routeUrl(error.url, error.request.url, base),
			ok: false,
			status,
			statusText: '',
			body: safeCode === undefined ? undefined : { code: safeCode },
		},
		`currencyapi HTTP ${status}: ${reason}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

const WHOLE_WORD_BELOW = 6;
/**
 * ...and one-character strings are left alone, unless they sit under a key
 * like these (a password, a token, a code, a phone number), where every
 * length counts.
 */
const SECRET_KEY =
	/pass|secret|token|credential|key$|otp|code$|phone|number|email|address|to$|from$/i;

type SentString = { text: string; wholeWord: boolean };

/**
 * Every string this call sent (JSON body, query values, path values), longest
 * first, so a message that quotes one back loses it while keeping its reason.
 * Any of them can be user data (a memory, a name), so length doesn't exempt
 * one; short ones are matched as whole words, so they can't take out letters
 * or digits inside other words.
 */
function sentStrings(request: ApiError['request']): SentString[] {
	const found = new Map<string, boolean>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (value: unknown, depth: number, secret: boolean) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			if (value.length >= (secret ? 1 : 2) && !found.has(value)) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			return;
		}
		if (typeof value === 'number' && secret) {
			const text = String(value);
			if (!found.has(text)) found.set(text, true);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, secret);
			return;
		}
		if (typeof FormData !== 'undefined' && value instanceof FormData) {
			// Text fields and file names; file contents are never read.
			value.forEach((entry) => {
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
				visit(inner, depth + 1, secret || SECRET_KEY.test(key));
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

/** Replaces every sent string inside an error body with [REDACTED]. */
// `unknown` because the error body is untrusted provider JSON.
function scrubSent(value: unknown, sent: SentString[], depth = 0): unknown {
	if (sent.length === 0) return value;
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (typeof value === 'string') {
		let text = value;
		for (const item of sent) {
			text = item.wholeWord
				? text.replace(
						new RegExp(
							`(?<![A-Za-z0-9])${escapeRegExp(item.text)}(?![A-Za-z0-9])`,
							'g',
						),
						REDACTED,
					)
				: text.split(item.text).join(REDACTED);
		}
		return text;
	}
	if (Array.isArray(value)) {
		return value.map((item) => scrubSent(item, sent, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field is scrubbed by its own type.
		const result: Record<string, unknown> = {};
		for (const [key, inner] of Object.entries(value)) {
			// A key can be caller data too (a field error keyed by an email).
			const name = scrubSent(key, sent, depth + 1) as string;
			result[name === key ? key : `${REDACTED}#${Object.keys(result).length}`] =
				scrubSent(inner, sent, depth + 1);
		}
		return result;
	}
	return value;
}

/**
 * The route the call took, without the caller's values:
 * `<base>/things/abc?limit=5` → `<base>/things/{id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = CURRENCYAPI_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/things?query=…` → `https://…/things?[REDACTED]`. */
export function withoutQuery(url: string): string {
	const mark = url.indexOf('?');
	return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
}

/** A page from a route that sends its next-page token in a response header. */
export type CurrencyapiHeaderPage = {
	// `unknown` because the page body is validated by the operation's output schema.
	body: unknown;
	/** The header's value as sent, or null when the response had none. */
	header: string | null;
};

/** The longest backoff when a 429 has no Retry-After, as in core. */
const MAX_RETRY_DELAY_MS = 60_000;

function currencyapiRetryDelay(
	error: ApiError,
	attempt: number,
	singleAttempt?: boolean,
): number | undefined {
	if (
		singleAttempt ||
		error.status !== 429 ||
		currencyapiErrorCode(error.body) !== 'rate_limit_exceeded' ||
		attempt >= CURRENCYAPI_RATE_LIMIT_CONFIG.maxRetries
	)
		return undefined;
	const retryAfter = error.retryAfter;
	const delay =
		retryAfter !== undefined && Number.isFinite(retryAfter) && retryAfter >= 0
			? retryAfter
			: CURRENCYAPI_RATE_LIMIT_CONFIG.initialRetryDelay *
				CURRENCYAPI_RATE_LIMIT_CONFIG.backoffMultiplier ** attempt;
	return delay <= MAX_RETRY_DELAY_MS ? delay : undefined;
}

/**
 * The URL core's `request()` builds for the same options: path values through
 * the same encoder, lists as repeated keys, maps as `name[key]=value`.
 */
export function currencyapiRequestUrl(
	base: string,
	options: CurrencyapiRequest,
): string {
	const path = options.path.replace(/\{([^}]+)\}/g, (match, name: string) => {
		const value = options.pathParameters?.[name];
		if (value === undefined) return match;
		return options.rawPathValues?.has(value)
			? value
			: encodeCurrencyapiPathValue(value);
	});
	const parts: string[] = [];
	// `unknown` because query values are validated scalars, lists or maps.
	const add = (key: string, value: unknown) => {
		if (value === undefined || value === null) return;
		if (Array.isArray(value)) {
			for (const item of value) add(key, item);
		} else if (typeof value === 'object') {
			for (const [inner, innerValue] of Object.entries(value)) {
				add(`${key}[${inner}]`, innerValue);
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
	return `${base}/${path.replace(/^\/+/, '')}${parts.length > 0 ? `?${parts.join('&')}` : ''}`;
}

function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value.trim())) return Number(value) * 1000;
	if (/^-\d+$/.test(value.trim())) return undefined;
	const date = Date.parse(value);
	return Number.isNaN(date) ? undefined : Math.max(0, date - Date.now());
}

/**
 * A GET whose next-page token comes back in a response header (the
 * `headerCursor` routes, such as a `Next-Cursor` header). Core's `request()` returns the body or
 * one header, never both, so this sends the call with `fetch` and keeps the
 * header. Everything else matches `makeCurrencyapiRequest`: the same URL, API key
 * header, timeout, and response-aware 429 handling.
 */
export async function makeCurrencyapiHeaderPagedRequest(
	ctx: CurrencyapiCallContext,
	options: CurrencyapiRequest,
	header: string,
): Promise<CurrencyapiHeaderPage> {
	if (!ctx.key) {
		throw new AuthMissingError('currencyapi', 'api_key');
	}
	if (options.method !== 'GET' || options.body !== undefined) {
		throw new Error('Currencyapi header paging is for GET routes only');
	}
	const base = baseUrlOf(ctx);
	const config = configFor(
		base,
		ctx.key,
		options.timeoutMs,
		options.rawPathValues,
	);
	const url = currencyapiRequestUrl(base, options);
	const requestOptions: ApiRequestOptions = {
		method: 'GET',
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
	};
	for (let attempt = 0; ; attempt += 1) {
		const response = await fetch(url, {
			method: 'GET',
			headers: { ...config.HEADERS, ...options.headers },
			signal: AbortSignal.timeout(config.TIMEOUT),
		});
		const retryAfter = retryAfterMs(response.headers.get('retry-after'));
		const text = await response.text();
		if (!response.ok) {
			// `unknown` because an error body is untrusted provider JSON or text.
			let errorBody: unknown = text.length === 0 ? undefined : text;
			try {
				errorBody = JSON.parse(text);
			} catch {
				// Not JSON: keep the text.
			}
			const error = new ApiError(
				requestOptions,
				{
					url,
					ok: false,
					status: response.status,
					statusText: response.statusText,
					body: errorBody,
				},
				response.statusText || `HTTP ${response.status}`,
				retryAfter === undefined ? undefined : { retryAfter },
			);
			const delay = currencyapiRetryDelay(
				error,
				attempt,
				options.singleAttempt,
			);
			if (delay === undefined)
				throw withoutRequestData(error, base, ctx.key, options.sensitive);
			await new Promise<void>((resolve) => setTimeout(resolve, delay));
			continue;
		}
		// `unknown` because the page body is validated by the operation's output schema.
		let body: unknown;
		if (text.trim().length > 0) {
			try {
				body = JSON.parse(text);
			} catch {
				// The body itself stays out of the message: it can hold page content.
				throw new Error('Currencyapi answered with a body that is not JSON');
			}
		}
		return { body, header: response.headers.get(header) };
	}
}
