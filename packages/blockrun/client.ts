import { STATUS_CODES } from 'node:http';
import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * BlockRun's HTTP API (https://blockrun.ai/docs/getting-started/enterprise-api). Every route takes the account's API key in
 * the `Authorization` header.
 */
export const BLOCKRUN_API_BASE = 'https://api.blockrun.ai';

export const BLOCKRUN_DEFAULT_TIMEOUT_MS = 60_000;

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
export type BlockRunCallContext = {
	key: string;
	tenantId?: string;
	options: { baseUrl?: string };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeBlockRunPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid BlockRun path value');
	}
	return encodeURIComponent(value);
}

export type BlockRunHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type BlockRunRequest = {
	method: BlockRunHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	timeoutMs?: number;
	/**
	 * One attempt only, even on a 429: a route whose 429 means a daily quota
	 * is spent (R8), where waiting out Retry-After would hold the call for hours.
	 */
	singleAttempt?: boolean;
};

/** The API base: the plugin's `baseUrl` option (a proxy), else BlockRun's own. */
export function baseUrlOf(ctx: BlockRunCallContext): string {
	const configured =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.baseUrl?.trim()
			: undefined;
	if (!configured) return BLOCKRUN_API_BASE;
	let url: URL;
	try {
		url = new URL(configured);
	} catch {
		throw new Error('BlockRun baseUrl must be a valid HTTP or HTTPS URL');
	}
	if (
		url.username ||
		url.password ||
		url.href.includes('?') ||
		url.href.includes('#')
	) {
		throw new Error(
			'BlockRun baseUrl cannot include credentials, a query or a fragment',
		);
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'BlockRun baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	return configured.replace(/\/+$/, '');
}

function configFor(
	base: string,
	key: string,
	timeoutMs: number | undefined,
	binary: boolean,
) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeBlockRunPathValue,
		TIMEOUT: Math.ceil(timeoutMs ?? BLOCKRUN_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: binary ? 'text/csv' : 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Discovery and billing reads may retry a 429. Paid requests are sent once.
 */
export const BLOCKRUN_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

function mediaTypeFor(options: BlockRunRequest): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

export async function makeBlockRunRequest(
	ctx: BlockRunCallContext,
	options: BlockRunRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('blockrun', 'api_key');
	}
	if (!/^[\x21-\x7e]+$/.test(ctx.key)) {
		throw new Error(
			'BlockRun API key contains characters invalid in an Authorization header',
		);
	}
	const base = baseUrlOf(ctx);
	const config = configFor(
		base,
		ctx.key,
		options.timeoutMs,
		options.responseType === 'binary',
	);
	const requestOptions: ApiRequestOptions = {
		includeServerRetryAfter: true,
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	// Core parses the throttle headers. This loop bounds the entire wait budget.
	let waited = 0;
	let throttleRetries = 0;
	let serverRetries = 0;
	for (let attempt = 0; ; attempt++) {
		try {
			return await request<unknown>(config, requestOptions, {
				rateLimitConfig: { ...BLOCKRUN_RATE_LIMIT_CONFIG, maxRetries: 0 },
			});
		} catch (error) {
			if (!(error instanceof ApiError)) throw error;
			const throttle = error.status === 429;
			const transient = error.status >= 500 && error.status <= 599;
			const delay =
				error.retryAfter ??
				BLOCKRUN_RATE_LIMIT_CONFIG.initialRetryDelay *
					BLOCKRUN_RATE_LIMIT_CONFIG.backoffMultiplier ** attempt;
			if (
				options.singleAttempt ||
				options.method !== 'GET' ||
				waited + delay > 60_000 ||
				(throttle
					? throttleRetries >= BLOCKRUN_RATE_LIMIT_CONFIG.maxRetries
					: !transient || serverRetries >= 2)
			) {
				throw withoutRequestData(error, base, ctx.key);
			}
			if (throttle) throttleRetries++;
			else serverRetries++;
			waited += delay;
			await new Promise((resolve) => setTimeout(resolve, delay));
		}
	}
}

const REASONS: Record<string, string> = {
	invalid_api_key: 'Invalid API key',
	invalid_json_body: 'The request body must be JSON',
	invalid_parameter: 'A request parameter is invalid',
	unpriceable_request: 'The model cannot be priced at this endpoint',
	model_retired: 'The model has been retired',
	IP_NOT_ALLOWED: 'The source address is restricted',
	feature_not_enabled: 'The account does not have access to this feature',
	BALANCE_EXHAUSTED: 'The account has run out of prepaid credit',
	CREDIT_LIMIT_REACHED: 'The postpaid account reached its credit limit',
	KEY_CREDIT_LIMIT_REACHED: 'This key reached its spending limit',
	DAILY_SPEND_CAP: 'The account reached its daily spending cap',
	ACCOUNT_SUSPENDED: 'The account was suspended',
	rate_limit_exceeded: 'Too Many Requests',
	upstream_unavailable: 'The upstream provider is unavailable',
	empty_upstream_response: 'The upstream provider returned an empty response',
	request_too_large: 'The request is too large',
	unsupported_endpoint: 'The gateway does not support this endpoint',
	wrong_host: 'The gateway rejected the requested host or path',
};

function recordOf(value: unknown): Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

/** The provider may echo private prompts, usage details or credentials. Only known codes leave the transport. */
export function withoutRequestData(
	error: ApiError,
	base: string,
	key?: string,
): ApiError {
	const code = recordOf(recordOf(error.body).error).code;
	const safeCode =
		typeof code === 'string' &&
		Object.hasOwn(REASONS, code) &&
		(!key || !code.includes(key))
			? code
			: undefined;
	const reason =
		(safeCode ? REASONS[safeCode] : undefined) ??
		STATUS_CODES[error.status] ??
		'Request failed';
	const safeReason = key ? reason.split(key).join('[REDACTED]') : reason;
	const route = error.request.url;
	return new ApiError(
		{ method: error.request.method, url: route },
		{
			url: `${base}${route}${error.url.includes('?') ? '?[REDACTED]' : ''}`,
			ok: false,
			status: error.status,
			statusText: '',
			body: safeCode ? { code: safeCode } : undefined,
		},
		`BlockRun HTTP ${error.status}: ${safeReason}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}
