import { STATUS_CODES } from 'node:http';
import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { AddressfinderAuth } from './auth';

/**
 * Addressfinder's HTTP API (https://addressfinder.com/au/docs/api/overview). Every route takes the account's API key in
 * the `Authorization` header.
 */
export const ADDRESSFINDER_API_BASE = 'https://api.addressfinder.io/api';

export const ADDRESSFINDER_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const ADDRESSFINDER_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type AddressfinderCallContext = {
	key: string;
	tenantId?: string;
	options: { baseUrl?: string };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeAddressfinderPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Addressfinder path value');
	}
	return encodeURIComponent(value);
}

export type AddressfinderHttpMethod =
	| 'GET'
	| 'POST'
	| 'PUT'
	| 'PATCH'
	| 'DELETE';

export type AddressfinderRequest = {
	method: AddressfinderHttpMethod;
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

/** The API base: the plugin's `baseUrl` option (a self-hosted server or a proxy), else Addressfinder's own. */
export function baseUrlOf(ctx: AddressfinderCallContext): string {
	const configured =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.baseUrl?.trim()
			: undefined;
	if (!configured) return ADDRESSFINDER_API_BASE;
	const url = new URL(configured);
	if (
		url.username ||
		url.password ||
		url.href.includes('?') ||
		url.href.includes('#')
	) {
		throw new Error(
			'Addressfinder baseUrl cannot include credentials, a query or a fragment',
		);
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'Addressfinder baseUrl must be an https URL (plain http only for localhost)',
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
			rawPathValues?.has(value) ? value : encodeAddressfinderPathValue(value),
		TIMEOUT: Math.ceil(timeoutMs ?? ADDRESSFINDER_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			Authorization: `${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core retries a 429 three times, honoring `Retry-After` in seconds, with a backoff of 1, 2 and 4 seconds when the header is missing.
 */
export const ADDRESSFINDER_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

function mediaTypeFor(options: AddressfinderRequest): string | undefined {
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
 * Sends one Addressfinder call through core's transport, which retries a 429 three
 * times (honouring Retry-After) and raises `ApiError` with the status.
 */
export async function makeAddressfinderRequest(
	ctx: AddressfinderCallContext,
	options: AddressfinderRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('addressfinder', 'api_key');
	}
	const credentials = JSON.parse(ctx.key) as AddressfinderAuth;
	const base = baseUrlOf(ctx);
	const config = configFor(
		base,
		credentials.authorization,
		options.timeoutMs,
		options.rawPathValues,
	);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: { ...options.query, format: 'json', key: credentials.key },
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	try {
		const response = await request<unknown>(config, requestOptions, {
			rateLimitConfig: options.singleAttempt
				? { ...ADDRESSFINDER_RATE_LIMIT_CONFIG, maxRetries: 0 }
				: ADDRESSFINDER_RATE_LIMIT_CONFIG,
		});
		if (
			response &&
			typeof response === 'object' &&
			Reflect.get(response, 'success') === false
		) {
			const code: unknown = Reflect.get(response, 'error_code');
			const statusByCode: Readonly<Record<string, number>> = {
				'1001': 401,
				'1002': 401,
				'1003': 403,
				'1004': 401,
				'1005': 403,
				'1006': 401,
				'1008': 403,
				'1009': 429,
				'1011': 404,
				'1013': 410,
				'1016': 403,
				'1017': 403,
				'1018': 403,
				'1019': 401,
				'1020': 403,
				'1021': 429,
				'1022': 403,
				'1023': 403,
				'1024': 401,
				'1025': 401,
				'1026': 403,
				'1030': 401,
			};
			const status = statusByCode[String(code)] ?? 400;
			throw new ApiError(
				requestOptions,
				{
					url: base + options.path,
					ok: false,
					status,
					statusText: '',
					body: response,
				},
				'Addressfinder rejected the request',
			);
		}
		return response;
	} catch (error) {
		if (error instanceof ApiError) {
			throw withoutRequestData(error, base, ctx.key, options.sensitive);
		}
		throw error;
	}
}

const REDACTED = '[REDACTED]';

const documentedReasons: Readonly<Record<string, string>> = {
	'1000': 'Invalid request parameters',
	'Q can not be blank': 'Q can not be blank',
	'1001': 'Key not found',
	'1002': 'Key not provided',
	'1003': 'Domain not registered with Addressfinder',
	'1004': 'Secret not provided',
	'1005': 'Direct API calls are not permitted on this plan',
	'1006': 'Invalid credentials',
	'1008': 'Secret should not be supplied',
	'1009': 'Free lookup allowance exceeded',
	'1011': 'Record not found',
	'1013': 'API discontinued',
	'1015': 'Domain parameter is invalid',
	'1016': 'Domain blocked',
	'1017': 'Service is not enabled on this plan',
	'1018': 'IP address blocked',
	'1019': 'Referer or Origin header required',
	'1020': 'Trial ended',
	'1021': 'Trial lookup allowance exceeded',
	'1022': 'Postal addresses are not enabled on this plan',
	'1023': 'Plan paused',
	'1024': 'Invalid bearer token',
	'1025': 'Project not found',
	'1026': 'Token does not have the required scope',
	'1030': 'Bearer token expired',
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
	const rawCode =
		detail.code ??
		detail.error_code ??
		fields.code ??
		fields.Code ??
		fields.error_code ??
		providerStatus.code ??
		(typeof fields.error === 'string' &&
		Object.hasOwn(documentedReasons, fields.error)
			? fields.error
			: undefined);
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
	const fallback =
		mapped ?? (error.statusText || STATUS_CODES[status] || `HTTP ${status}`);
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
		`Addressfinder HTTP ${status}: ${reason}`,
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
	base: string = ADDRESSFINDER_API_BASE,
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
export type AddressfinderHeaderPage = {
	// `unknown` because the page body is validated by the operation's output schema.
	body: unknown;
	/** The header's value as sent, or null when the response had none. */
	header: string | null;
};

/** The longest backoff when a 429 has no Retry-After, as in core. */
const MAX_RETRY_DELAY_MS = 60_000;

/**
 * The URL core's `request()` builds for the same options: path values through
 * the same encoder, lists as repeated keys, maps as `name[key]=value`.
 */
export function addressfinderRequestUrl(
	base: string,
	options: AddressfinderRequest,
): string {
	const path = options.path.replace(/\{([^}]+)\}/g, (match, name: string) => {
		const value = options.pathParameters?.[name];
		if (value === undefined) return match;
		return options.rawPathValues?.has(value)
			? value
			: encodeAddressfinderPathValue(value);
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
	const date = Date.parse(value);
	return Number.isNaN(date) ? undefined : Math.max(0, date - Date.now());
}

/**
 * A GET whose next-page token comes back in a response header (the
 * `headerCursor` routes, such as a `Next-Cursor` header). Core's `request()` returns the body or
 * one header, never both, so this sends the call with `fetch` and keeps the
 * header. Everything else matches `makeAddressfinderRequest`: the same URL, API key
 * header and timeout, a 429 retried three times (Retry-After in seconds, else
 * 1, 2 and 4 s), and failures raised as the same scrubbed `ApiError`.
 */
export async function makeAddressfinderHeaderPagedRequest(
	ctx: AddressfinderCallContext,
	options: AddressfinderRequest,
	header: string,
): Promise<AddressfinderHeaderPage> {
	if (!ctx.key) {
		throw new AuthMissingError('addressfinder', 'api_key');
	}
	if (options.method !== 'GET' || options.body !== undefined) {
		throw new Error('Addressfinder header paging is for GET routes only');
	}
	const base = baseUrlOf(ctx);
	const config = configFor(
		base,
		ctx.key,
		options.timeoutMs,
		options.rawPathValues,
	);
	const url = addressfinderRequestUrl(base, options);
	const requestOptions: ApiRequestOptions = {
		method: 'GET',
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
	};
	const maxRetries = options.singleAttempt
		? 0
		: ADDRESSFINDER_RATE_LIMIT_CONFIG.maxRetries;
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(url, {
			method: 'GET',
			headers: { ...config.HEADERS, ...options.headers },
			signal: AbortSignal.timeout(config.TIMEOUT),
		});
		const retryAfter = retryAfterMs(response.headers.get('retry-after'));
		if (response.status === 429 && attempt <= maxRetries) {
			await response.body?.cancel().catch(() => undefined);
			await new Promise((done) =>
				setTimeout(
					done,
					retryAfter ??
						Math.min(
							ADDRESSFINDER_RATE_LIMIT_CONFIG.initialRetryDelay *
								ADDRESSFINDER_RATE_LIMIT_CONFIG.backoffMultiplier **
									(attempt - 1),
							MAX_RETRY_DELAY_MS,
						),
				),
			);
			continue;
		}
		const text = await response.text();
		if (!response.ok) {
			// `unknown` because an error body is untrusted provider JSON or text.
			let errorBody: unknown = text.length === 0 ? undefined : text;
			try {
				errorBody = JSON.parse(text);
			} catch {
				// Not JSON: keep the text.
			}
			throw withoutRequestData(
				new ApiError(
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
				),
				base,
				ctx.key,
				options.sensitive,
			);
		}
		// `unknown` because the page body is validated by the operation's output schema.
		let body: unknown;
		if (text.trim().length > 0) {
			try {
				body = JSON.parse(text);
			} catch {
				// The body itself stays out of the message: it can hold page content.
				throw new Error('Addressfinder answered with a body that is not JSON');
			}
		}
		return { body, header: response.headers.get(header) };
	}
}
