import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/** Thrown for a failure that isn't an HTTP error (a network error, say). */
export class TavilyAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
	) {
		super(message);
		this.name = 'TavilyAPIError';
	}
}

const TAVILY_API_BASE = 'https://api.tavily.com';

/**
 * Tavily answers a spent allowance with its own statuses, not 429: 432 when
 * the key's or plan's credits run out, 433 when the pay-as-you-go limit is
 * reached (https://docs.tavily.com/documentation/api-reference/endpoint/search).
 * Retrying either only sends more requests against nothing.
 */
export const TAVILY_QUOTA_STATUSES = new Set([432, 433]);

/**
 * The transport's own 429 loop is off. Core treats every 429 as retryable
 * before it reads a plugin predicate, so the plugin's error handlers own the
 * retry instead (error-handlers.ts).
 */
const RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

/**
 * Performs a request to the Tavily API with the key as a Bearer token. An
 * HTTP failure comes back as core's `ApiError` with Tavily's reason and the
 * key scrubbed.
 */
export async function makeTavilyRequest<T>(
	endpoint: string,
	apiKey: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		body?: Record<string, unknown>;
		query?: Record<string, string | number | boolean | undefined>;
	} = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;
	const token = apiKey.trim();
	if (!token) throw new AuthMissingError('tavily', 'api_key');
	// A control character makes the Headers constructor throw a TypeError that
	// quotes the whole header, key included.
	if (/[\u0000-\u001f\u007f]/.test(token)) {
		throw new TavilyAPIError(
			'tavily: the API key contains a control character',
		);
	}

	const config: OpenAPIConfig = {
		BASE: TAVILY_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${token}`,
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: 'application/json; charset=utf-8',
		query: method === 'GET' ? query : undefined,
	};

	try {
		return await request<T>(config, requestOptions, {
			rateLimitConfig: RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) throw withoutRequestData(error, token);
		if (error instanceof Error) {
			throw new TavilyAPIError(scrub(error.message, token));
		}
		throw new TavilyAPIError('Unknown error');
	}
}

/**
 * Tavily's error body is `{ detail: { error: "..." } }`. The reason ("This
 * request exceeds your plan's set usage limit") is kept; the rest is dropped.
 */
// `unknown` because an error body is whatever JSON (or text) Tavily sent.
export function providerMessage(body: unknown): string | undefined {
	if (typeof body === 'string') return body.trim() || undefined;
	if (!body || typeof body !== 'object') return undefined;
	const { detail, message, error } = body as {
		detail?: unknown;
		message?: unknown;
		error?: unknown;
	};
	if (detail && typeof detail === 'object') {
		const inner = (detail as { error?: unknown }).error;
		if (typeof inner === 'string' && inner.trim()) return inner;
	}
	for (const value of [detail, message, error]) {
		if (typeof value === 'string' && value.trim()) return value;
	}
	return undefined;
}

const EMAIL_PATTERN = /[^\s@'"<>()]+@[^\s@'"<>()]+\.[a-z]{2,}/gi;

// The email pattern backtracks on long text with no `@`, and an error body has
// no size cap, so the text is cut before the pattern runs. Callers keep 300
// characters at most.
const SCAN_LIMIT = 1000;

// Characters that end an email match (EMAIL_PATTERN excludes them).
const TOKEN_BREAK = /[\s'"<>()]/;

/** The key replaced first (over the whole text), then emails, in a bounded slice. */
function scrub(text: string, key: string): string {
	let bounded = text.split(key).join('[redacted]');
	if (bounded.length > SCAN_LIMIT) {
		// The cut can split an email, and a split one no longer matches, so the
		// last, possibly partial, token is dropped.
		bounded = bounded.slice(0, SCAN_LIMIT);
		let end = bounded.length;
		while (end > 0 && !TOKEN_BREAK.test(bounded.charAt(end - 1))) end--;
		bounded = bounded.slice(0, end);
	}
	return bounded.replace(EMAIL_PATTERN, '[email]');
}

/**
 * Core keeps the sent body and headers on `ApiError.request`: the search
 * query and the Bearer key. This rebuilds the error with only the status,
 * Tavily's reason (key and emails scrubbed, length capped) and the rate-limit
 * fields the error handlers read. Managed calls pass this message on to Hub.
 */
function withoutRequestData(error: ApiError, key: string): ApiError {
	const detail = (() => {
		const message = providerMessage(error.body);
		return message ? scrub(message, key).slice(0, 300) : undefined;
	})();
	return new ApiError(
		{
			method: error.request.method,
			url: error.request.url.split('?')[0] ?? '',
		},
		{
			url: error.url.split('?')[0] ?? '',
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: detail ? { detail: { error: detail } } : undefined,
		},
		detail
			? `Tavily HTTP ${error.status}: ${detail}`
			: `Tavily HTTP ${error.status}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

/**
 * The body to send: on Corsair's key (managed_pricing) Tavily is always asked
 * for `usage.credits`, which Hub reads to charge for what the call used.
 * `T` is each endpoint's own validated input type, passed through unchanged;
 * the `Record<string, unknown>` bound only says it is an object, since the
 * four inputs share no other shape.
 */
export function withUsage<T extends Record<string, unknown>>(
	authType: string | undefined,
	input: T,
): T {
	return authType === 'managed_pricing'
		? { ...input, include_usage: true }
		: input;
}

// Matches only core's "no DEK on this account" error
// (core/auth/key-manager.ts: `No DEK found for account ...`). An account that
// was never given a stored key has no DEK, which means "no stored key"; any
// other failure (decryption, database) is real and propagates.
const NO_DEK_ERROR_PATTERN = /no dek found/i;

/** A stored credential, or undefined when the account has none. */
export async function tryGetStoredKey(
	getter: (() => Promise<string | null | undefined>) | undefined,
): Promise<string | undefined> {
	if (!getter) return undefined;
	try {
		const value = await getter();
		return value?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}
