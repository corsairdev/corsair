import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { requestGetWithBody } from './get-with-body';

/**
 * BambooHR's HTTP API (https://documentation.bamboohr.com/). Every route takes the account's API key in
 * the `Authorization` headerBambooHR keys use HTTP Basic authentication with the key as the username..
 */
export const BAMBOOHR_API_BASE = 'https://example-company.bamboohr.com';

export const BAMBOOHR_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const BAMBOOHR_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type BambooHRCallContext = {
	key: string;
	tenantId?: string;
	options: { companyDomain?: string; key?: string };
	keys?: { get_company_domain?: () => Promise<string | null> };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeBambooHRPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid BambooHR path value');
	}
	return encodeURIComponent(value);
}

export type BambooHRHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type BambooHRRequest = {
	method: BambooHRHttpMethod;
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

function companySlug(value: string): string {
	const slug = value.trim().toLowerCase();
	if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(slug)) {
		throw new Error('Invalid BambooHR company subdomain');
	}
	return slug;
}

function boundCredential(value: string): {
	key: string;
	companyDomain?: string;
} {
	if (!value.startsWith('{')) return { key: value };
	try {
		const parsed: unknown = JSON.parse(value);
		if (
			parsed &&
			typeof parsed === 'object' &&
			'key' in parsed &&
			typeof parsed.key === 'string' &&
			'companyDomain' in parsed &&
			typeof parsed.companyDomain === 'string'
		)
			return { key: parsed.key, companyDomain: parsed.companyDomain };
	} catch {
		// Only a credential envelope from the key builder has this form.
	}
	throw new AuthMissingError('bamboohr', 'api_key');
}

async function baseUrlOf(
	ctx: BambooHRCallContext,
	boundDomain?: string,
): Promise<string> {
	const local =
		(ctx.tenantId ?? 'default') === 'default' ? ctx.options : undefined;
	const configured = local?.companyDomain;
	const stored =
		boundDomain ??
		(local?.key
			? undefined
			: await tryGetStoredKey(
					() => ctx.keys?.get_company_domain?.() ?? Promise.resolve(undefined),
				));
	if (stored && configured && companySlug(stored) !== companySlug(configured)) {
		throw new Error('BambooHR credential belongs to a different company');
	}
	const company = stored ?? configured;
	if (!company) throw new AuthMissingError('bamboohr', 'api_key');
	return `https://${companySlug(company)}.bamboohr.com`;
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
			rawPathValues?.has(value) ? value : encodeBambooHRPathValue(value),
		TIMEOUT: Math.ceil(timeoutMs ?? BAMBOOHR_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Basic ${Buffer.from(`${key}:x`).toString('base64')}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core retries a 429 three times, honouring `Retry-After` (seconds or an
 * HTTP date), with a backoff of 1, 2 and 4 seconds when the header is missing.
 */
export const BAMBOOHR_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

function mediaTypeFor(options: BambooHRRequest): string | undefined {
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
 * Sends one BambooHR call through core's transport, which retries a 429 three
 * times (honouring Retry-After) and raises `ApiError` with the status.
 */
export async function makeBambooHRRequest(
	ctx: BambooHRCallContext,
	options: BambooHRRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('bamboohr', 'api_key');
	}
	const credential = boundCredential(ctx.key);
	const base = await baseUrlOf(ctx, credential.companyDomain);
	const config = configFor(
		base,
		credential.key,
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
	const rateLimitConfig = options.singleAttempt
		? { ...BAMBOOHR_RATE_LIMIT_CONFIG, maxRetries: 0 }
		: BAMBOOHR_RATE_LIMIT_CONFIG;
	try {
		if (options.method === 'GET' && options.body !== undefined) {
			return await requestGetWithBody(
				bamboohrRequestUrl(base, options),
				config,
				requestOptions,
				rateLimitConfig,
			);
		}
		return await request<unknown>(config, requestOptions, { rateLimitConfig });
	} catch (error) {
		if (error instanceof ApiError) {
			throw withoutRequestData(error);
		}
		throw error;
	}
}

const documentedErrorReasons: Readonly<Record<number, string>> = {
	400: 'Invalid request',
	401: 'Invalid or missing credentials',
	403: 'Insufficient permissions',
	404: 'Resource not found',
	409: 'Conflict',
	422: 'Unprocessable request',
	429: 'Rate limit exceeded',
	500: 'Internal server error',
	503: 'Service unavailable',
};

const safeProviderReasons = new Set<string>(['BadRequest', 'BadPage']);

function errorReason(error: ApiError): string {
	const body: unknown = error.body;
	if (body && typeof body === 'object') {
		const detail = 'errors' in body ? body.errors : undefined;
		const message = 'message' in body ? body.message : undefined;
		const providerError = 'error' in body ? body.error : undefined;
		const code =
			providerError &&
			typeof providerError === 'object' &&
			'code' in providerError
				? providerError.code
				: undefined;
		for (const reason of [
			...(Array.isArray(detail) ? detail : [detail]),
			message,
			code,
		]) {
			if (typeof reason === 'string' && safeProviderReasons.has(reason))
				return reason;
		}
	}
	return documentedErrorReasons[error.status] ?? 'Request failed';
}

/** Free-form provider errors can contain confidential customer data. */
export function withoutRequestData(error: ApiError): ApiError {
	return new ApiError(
		{ method: error.request.method, url: error.request.url },
		{
			url: `${BAMBOOHR_API_BASE}${error.request.url}`,
			ok: false,
			status: error.status,
			statusText: '',
			body: {},
		},
		`${errorReason(error)} (BambooHR HTTP ${error.status})`,
		{
			retryAfter: error.retryAfter,
			rateLimitLimit: error.rateLimitLimit,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitReset: error.rateLimitReset,
		},
	);
}

/** A page from a route that sends its next-page token in a response header. */
export type BambooHRHeaderPage = {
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
export function bamboohrRequestUrl(
	base: string,
	options: BambooHRRequest,
): string {
	const path = options.path.replace(/\{([^}]+)\}/g, (match, name: string) => {
		const value = options.pathParameters?.[name];
		if (value === undefined) return match;
		return options.rawPathValues?.has(value)
			? value
			: encodeBambooHRPathValue(value);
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
	const seconds = Number.parseInt(value, 10);
	// An explicit wait is kept as sent, as core does; only the fallback is capped.
	return Number.isNaN(seconds) ? undefined : Math.max(seconds, 0) * 1000;
}

/**
 * A GET whose next-page token comes back in a response header (the
 * `headerCursor` routes, such as a `Next-Cursor` header). Core's `request()` returns the body or
 * one header, never both, so this sends the call with `fetch` and keeps the
 * header. Everything else matches `makeBambooHRRequest`: the same URL, API key
 * header and timeout, a 429 retried three times (Retry-After in seconds, else
 * 1, 2 and 4 s), and failures raised as the same scrubbed `ApiError`.
 */
export async function makeBambooHRHeaderPagedRequest(
	ctx: BambooHRCallContext,
	options: BambooHRRequest,
	header: string,
): Promise<BambooHRHeaderPage> {
	if (!ctx.key) {
		throw new AuthMissingError('bamboohr', 'api_key');
	}
	if (options.method !== 'GET' || options.body !== undefined) {
		throw new Error('BambooHR header paging is for GET routes only');
	}
	const credential = boundCredential(ctx.key);
	const base = await baseUrlOf(ctx, credential.companyDomain);
	const config = configFor(
		base,
		credential.key,
		options.timeoutMs,
		options.rawPathValues,
	);
	const url = bamboohrRequestUrl(base, options);
	const requestOptions: ApiRequestOptions = {
		method: 'GET',
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
	};
	const maxRetries = options.singleAttempt
		? 0
		: BAMBOOHR_RATE_LIMIT_CONFIG.maxRetries;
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
							BAMBOOHR_RATE_LIMIT_CONFIG.initialRetryDelay *
								BAMBOOHR_RATE_LIMIT_CONFIG.backoffMultiplier ** (attempt - 1),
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
			);
		}
		// `unknown` because the page body is validated by the operation's output schema.
		let body: unknown;
		if (text.trim().length > 0) {
			try {
				body = JSON.parse(text);
			} catch {
				// The body itself stays out of the message: it can hold page content.
				throw new Error('BambooHR answered with a body that is not JSON');
			}
		}
		return { body, header: response.headers.get(header) };
	}
}
