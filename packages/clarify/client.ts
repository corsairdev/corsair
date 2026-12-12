import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Clarify's HTTP API (https://developer.clarify.ai/docs). Every route takes the account's API key in
 * the `Authorization` header.
 */
export const CLARIFY_API_BASE = 'https://api.clarify.ai/v1';

export const CLARIFY_DEFAULT_TIMEOUT_MS = 60_000;

const NO_DEK_ERROR_PATTERN = /no dek found/i;

/**
 * Reads a stored value. `ctx.keys.get_*()` throws, rather than returning
 * null, when the account has no DEK at all: a valid state for an account that
 * passes the key in plugin options. Anything else thrown is a real failure
 * and propagates.
 */
export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined> | undefined,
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
export type ClarifyCallContext = {
	key: string;
	tenantId?: string;
	options: {
		baseUrl?: string;
		workspace?: string;
		authType?: 'api_key' | 'oauth_2';
	};
	keys?: { get_workspace_slug?: () => Promise<string | null | undefined> };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeClarifyPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Clarify path value');
	}
	return encodeURIComponent(value);
}

export type ClarifyHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type ClarifyRequest = {
	method: ClarifyHttpMethod;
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
	readOnly?: boolean;
};

/** The API base: the plugin's `baseUrl` option (a proxy), else Clarify's own. */
export function baseUrlOf(ctx: ClarifyCallContext): string {
	const configured =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.baseUrl?.trim()
			: undefined;
	if (!configured) return CLARIFY_API_BASE;
	const url = new URL(configured);
	if (
		url.username ||
		url.password ||
		url.href.includes('?') ||
		url.href.includes('#')
	) {
		throw new Error(
			'Clarify baseUrl cannot include credentials, a query or a fragment',
		);
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'Clarify baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	return configured.replace(/\/+$/, '');
}

function configFor(
	base: string,
	key: string,
	authType: 'api_key' | 'oauth_2',
	timeoutMs?: number,
) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeClarifyPathValue,
		TIMEOUT: Math.ceil(timeoutMs ?? CLARIFY_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			'Clarify-Version': '2026-10',
			Authorization: `${authType === 'oauth_2' ? 'Bearer' : 'api-key'} ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * A 429 is retried three times by withCappedRateLimitWaits: after `Retry-After` in seconds when it is a minute or less, with a backoff of 1, 2 and 4 seconds when the header is missing; a longer `Retry-After` fails at once.
 */
export const CLARIFY_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'Retry-After',
		limit: 'X-RateLimit-Limit',
		remaining: 'X-RateLimit-Remaining',
	},
};

function mediaTypeFor(options: ClarifyRequest): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

/**
 * Sends one Clarify call through core's transport (a 429 is retried by
 * withCappedRateLimitWaits) and raises `ApiError` with the status.
 */
export async function makeClarifyRequest(
	ctx: ClarifyCallContext,
	options: ClarifyRequest,
): Promise<unknown> {
	const authType = ctx.options.authType ?? 'api_key';
	if (options.path === '/workspaces' && authType !== 'oauth_2') {
		throw new Error(
			'Listing accessible workspaces requires a Clarify OAuth connection',
		);
	}
	if (!ctx.key) {
		throw new AuthMissingError('clarify', authType);
	}
	const base = baseUrlOf(ctx);
	const config = configFor(base, ctx.key, authType, options.timeoutMs);
	const pathParameters = { ...options.pathParameters };
	if (options.path.includes('{workspace}')) {
		const storedWorkspace = await tryGetStoredKey(() =>
			ctx.keys?.get_workspace_slug?.(),
		);
		const workspace =
			storedWorkspace ||
			((ctx.tenantId ?? 'default') === 'default'
				? ctx.options.workspace
				: undefined);
		if (!workspace || !/^[A-Za-z0-9_-]+$/.test(workspace)) {
			throw new Error('Set a valid Clarify workspace_slug on the connection');
		}
		pathParameters.workspace = workspace;
	}
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	try {
		const rateLimit = {
			...CLARIFY_RATE_LIMIT_CONFIG,
			enabled: options.method === 'GET' || options.readOnly === true,
		};
		return await withCappedRateLimitWaits(
			() =>
				request<unknown>(config, requestOptions, {
					rateLimitConfig: { ...rateLimit, enabled: true, maxRetries: 0 },
				}),
			rateLimit,
		);
	} catch (error) {
		if (error instanceof ApiError) {
			throw withoutRequestData(error, base);
		}
		throw error;
	}
}

/** The longest Retry-After this client waits out; a longer one fails at once. */
export const MAX_RATE_LIMIT_WAIT_MS = 60_000;

/**
 * Runs `send` (one core request with core's own 429 retries off) and retries
 * a rate-limited answer up to `rateLimit.maxRetries` times: after
 * `Retry-After` when it is a minute or less, else with core's backoff when
 * there is none. A longer `Retry-After` (an hourly or daily window) fails at
 * once with `retryAfter` on the error, instead of holding the call that long.
 */
export async function withCappedRateLimitWaits<T>(
	send: () => Promise<T>,
	rateLimit: RateLimitConfig,
): Promise<T> {
	for (let attempt = 0; ; attempt++) {
		try {
			return await send();
		} catch (error) {
			if (
				!(error instanceof ApiError) ||
				!rateLimit.enabled ||
				!(
					error.status === 429 ||
					rateLimit.isRateLimitError?.(error.status, error.body) === true
				) ||
				attempt >= rateLimit.maxRetries
			) {
				throw error;
			}
			const wait =
				error.retryAfter ??
				rateLimit.initialRetryDelay * rateLimit.backoffMultiplier ** attempt;
			if (wait > MAX_RATE_LIMIT_WAIT_MS) throw error;
			await new Promise((resolve) => setTimeout(resolve, wait));
		}
	}
}

/** The provider may echo arbitrary CRM fields. Keep only the error status and retry metadata. */
export function withoutRequestData(error: ApiError, base: string): ApiError {
	const status = error.status;
	const message = status === 429 ? 'rate limit exceeded' : 'request failed';
	return new ApiError(
		{ method: error.request.method, url: error.request.url },
		{
			url: base + error.request.url,
			ok: false,
			status,
			statusText: '',
			body: undefined,
		},
		`Clarify HTTP ${status}: ${message}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}
