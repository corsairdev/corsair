import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { YouSearchRequest } from './endpoints/types';

export class YoucomAPIError extends Error {
	public readonly status?: number;
	public readonly retryAfter?: number;

	constructor(
		message: string,
		public readonly code?: string,
		options?: { cause?: Error },
	) {
		super(message, options);
		this.name = 'YoucomAPIError';

		if (options?.cause instanceof ApiError) {
			this.status = options.cause.status;
			this.retryAfter = options.cause.retryAfter;
		}
	}
}

const YOUCOM_API_BASE = 'https://ydc-index.io';

const YOUCOM_NO_TRANSPORT_RETRIES: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: {
		retryAfter: 'retry-after',
		resetTime: 'x-ratelimit-reset',
		remaining: 'x-ratelimit-remaining',
		limit: 'x-ratelimit-limit',
	},
};

function shouldUsePost(input: YouSearchRequest): boolean {
	return (
		(input.include_domains?.length ?? 0) > 0 ||
		(input.exclude_domains?.length ?? 0) > 0 ||
		(input.boost_domains?.length ?? 0) > 0
	);
}

function buildSearchPayload(input: YouSearchRequest): Record<string, unknown> {
	const payload: Record<string, unknown> = {
		query: input.query,
	};

	if (input.count !== undefined) payload.count = input.count;
	if (input.freshness !== undefined) payload.freshness = input.freshness;
	if (input.offset !== undefined) payload.offset = input.offset;
	if (input.country !== undefined) payload.country = input.country;
	if (input.language !== undefined) payload.language = input.language;
	if (input.safesearch !== undefined) payload.safesearch = input.safesearch;
	if (input.livecrawl !== undefined) payload.livecrawl = input.livecrawl;
	if (input.livecrawl_formats !== undefined) {
		payload.livecrawl_formats = input.livecrawl_formats;
	}
	if (input.crawl_timeout !== undefined) {
		payload.crawl_timeout = input.crawl_timeout;
	}
	if (input.include_domains !== undefined) {
		payload.include_domains = input.include_domains;
	}
	if (input.exclude_domains !== undefined) {
		payload.exclude_domains = input.exclude_domains;
	}
	if (input.boost_domains !== undefined) {
		payload.boost_domains = input.boost_domains;
	}

	return payload;
}

function buildGetQuery(
	input: YouSearchRequest,
): Record<string, string | number | string[] | undefined> {
	const query: Record<string, string | number | string[] | undefined> = {
		query: input.query,
	};

	if (input.count !== undefined) query.count = input.count;
	if (input.freshness !== undefined) query.freshness = input.freshness;
	if (input.offset !== undefined) query.offset = input.offset;
	if (input.country !== undefined) query.country = input.country;
	if (input.language !== undefined) query.language = input.language;
	if (input.safesearch !== undefined) query.safesearch = input.safesearch;
	if (input.livecrawl !== undefined) query.livecrawl = input.livecrawl;
	if (input.livecrawl_formats !== undefined) {
		query.livecrawl_formats = input.livecrawl_formats;
	}
	if (input.crawl_timeout !== undefined) {
		query.crawl_timeout = input.crawl_timeout;
	}

	return query;
}

export async function makeYoucomRequest<T>(
	endpoint: string,
	apiKey: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		body?: Record<string, unknown>;
		query?: Record<string, string | number | boolean | string[] | undefined>;
	} = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;
	const token = apiKey.trim();
	if (!token) throw new AuthMissingError('youcom', 'api_key');
	// A control character makes the Headers constructor throw a TypeError that
	// quotes the whole header, key included.
	if (/[\u0000-\u001f\u007f]/.test(token)) {
		throw new YoucomAPIError(
			'youcom: the API key contains a control character',
		);
	}
	const isWrite = method === 'POST' || method === 'PUT' || method === 'PATCH';

	const config: OpenAPIConfig = {
		BASE: YOUCOM_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			...(isWrite ? { 'Content-Type': 'application/json' } : {}),
			'X-API-Key': token,
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body: isWrite ? body : undefined,
		mediaType: isWrite ? 'application/json; charset=utf-8' : undefined,
		query: method === 'GET' ? query : undefined,
	};

	try {
		return await request<T>(config, requestOptions, {
			rateLimitConfig: YOUCOM_NO_TRANSPORT_RETRIES,
		});
	} catch (error) {
		if (error instanceof ApiError) throw withoutRequestData(error, token);
		if (error instanceof Error) {
			throw new YoucomAPIError(scrub(error.message, token));
		}
		throw new YoucomAPIError('Unknown error');
	}
}

/**
 * You.com's reason for a failed call: `message`, `detail` or `error` in the
 * body, or a plain-text body. A 402 (the account can't make paid requests)
 * also carries `limit`, `used`, `period`, `reset_at` and an `upgrade_url`,
 * which are dropped.
 */
// `unknown` because an error body is whatever JSON (or text) You.com sent.
export function providerMessage(body: unknown): string | undefined {
	if (typeof body === 'string') return body.trim() || undefined;
	if (!body || typeof body !== 'object') return undefined;
	const { message, detail, error } = body as {
		message?: unknown;
		detail?: unknown;
		error?: unknown;
	};
	for (const value of [message, detail, error]) {
		if (typeof value === 'string' && value.trim()) return value;
		if (value && typeof value === 'object') {
			const inner = (value as { message?: unknown }).message;
			if (typeof inner === 'string' && inner.trim()) return inner;
		}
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
 * Core keeps the sent headers and query on `ApiError.request`: the
 * `X-API-Key` and the search query. This rebuilds the error with only the
 * status, You.com's reason (key and emails scrubbed, length capped) and the
 * rate-limit fields the error handlers read. Managed calls pass this message
 * on to Hub.
 */
function withoutRequestData(error: ApiError, key: string): ApiError {
	const message = providerMessage(error.body);
	const detail = message ? scrub(message, key).slice(0, 300) : undefined;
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
			body: detail ? { message: detail } : undefined,
		},
		detail
			? `You.com HTTP ${error.status}: ${detail}`
			: `You.com HTTP ${error.status}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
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

export async function makeYoucomSearchRequest<T>(
	apiKey: string,
	input: YouSearchRequest,
): Promise<T> {
	if (shouldUsePost(input)) {
		return makeYoucomRequest<T>('/v1/search', apiKey, {
			method: 'POST',
			body: buildSearchPayload(input),
		});
	}

	return makeYoucomRequest<T>('/v1/search', apiKey, {
		method: 'GET',
		query: buildGetQuery(input),
	});
}
