import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * PlanningCenterOnline's HTTP API (https://api.planningcenteronline.com/docs/overview/authentication). Every route takes the account's OAuth bearer token in
 * the `Authorization` header.
 */
export const PLANNINGCENTERONLINE_API_BASE =
	'https://api.planningcenteronline.com';

const apiVersionByApp: Readonly<Record<string, string>> = {
	api: '2026-09-24',
	calendar: '2026-10-19',
	'check-ins': '2025-05-28',
	current: '2018-08-01',
	giving: '2019-10-18',
	groups: '2026-11-10',
	people: '2026-10-05',
	publishing: '2024-03-25',
	registrations: '2025-05-01',
	services: '2018-11-01',
	webhooks: '2022-10-20',
};

export const PLANNINGCENTERONLINE_DEFAULT_TIMEOUT_MS = 60_000;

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
export type PlanningCenterOnlineCallContext = {
	key: string;
	tenantId?: string;
	options: { baseUrl?: string };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodePlanningCenterOnlinePathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid PlanningCenterOnline path value');
	}
	return encodeURIComponent(value);
}

export type PlanningCenterOnlineHttpMethod =
	| 'GET'
	| 'POST'
	| 'PUT'
	| 'PATCH'
	| 'DELETE';

export type PlanningCenterOnlineRequest = {
	method: PlanningCenterOnlineHttpMethod;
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
};

/** The API base: the plugin's `baseUrl` option (a proxy), else PlanningCenterOnline's own. */
export function baseUrlOf(ctx: PlanningCenterOnlineCallContext): string {
	const configured =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.baseUrl?.trim()
			: undefined;
	if (!configured) return PLANNINGCENTERONLINE_API_BASE;
	let url: URL;
	try {
		url = new URL(configured);
	} catch {
		throw new Error('Planning Center Online requires a valid baseUrl');
	}
	if (
		url.username ||
		url.password ||
		url.href.includes('?') ||
		url.href.includes('#')
	) {
		throw new Error(
			'PlanningCenterOnline baseUrl cannot include credentials, a query or a fragment',
		);
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'PlanningCenterOnline baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	return configured.replace(/\/+$/, '');
}

function configFor(base: string, key: string, timeoutMs?: number) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodePlanningCenterOnlinePathValue,
		TIMEOUT: Math.ceil(timeoutMs ?? PLANNINGCENTERONLINE_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * A 429 is retried three times by withCappedRateLimitWaits: after `Retry-After` in seconds when it is a minute or less, with a backoff of 1, 2 and 4 seconds when the header is missing; a longer `Retry-After` fails at once.
 */
export const PLANNINGCENTERONLINE_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'Retry-After',
		limit: 'X-PCO-API-Request-Rate-Limit',
	},
};

function mediaTypeFor(
	options: PlanningCenterOnlineRequest,
): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

/**
 * Sends one PlanningCenterOnline call through core's transport (a 429 is retried by
 * withCappedRateLimitWaits) and raises `ApiError` with the status.
 */
export async function makePlanningCenterOnlineRequest(
	ctx: PlanningCenterOnlineCallContext,
	options: PlanningCenterOnlineRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('planningcenteronline', 'oauth_2');
	}
	const base = baseUrlOf(ctx);
	const config = configFor(base, ctx.key, options.timeoutMs);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: {
			...options.headers,
			'X-PCO-API-Version':
				apiVersionByApp[options.path.split('/')[1] ?? ''] ?? '',
		},
		requireJsonResponse: options.responseType !== 'binary',
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	try {
		const rateLimit = {
			...PLANNINGCENTERONLINE_RATE_LIMIT_CONFIG,
			enabled: options.method === 'GET',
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

/**
 * Errors can contain membership, contribution, and attendance records. Keep
 * status and throttling metadata while dropping provider and request data.
 */
export function withoutRequestData(error: ApiError, base: string): ApiError {
	return new ApiError(
		{ method: error.request.method, url: error.request.url },
		{
			url: base + error.request.url,
			ok: false,
			status: error.status,
			statusText: '',
			body: undefined,
		},
		`Planning Center Online HTTP ${error.status}: request failed`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}
