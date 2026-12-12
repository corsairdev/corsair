/**
 * Goody API v1 client.
 * Official docs: https://developer.ongoody.com
 * Authentication: Bearer token sent as `Authorization: Bearer <API_KEY>`.
 * Base URLs:
 * - Production: https://api.ongoody.com
 * - Sandbox: https://api.sandbox.ongoody.com
 */
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const GOODY_API_BASE = 'https://api.ongoody.com';
export const GOODY_SANDBOX_API_BASE = 'https://api.sandbox.ongoody.com';

export type GoodyHttpMethod = 'GET' | 'POST';

export type GoodyQueryPrimitive = string | number | boolean;
export type GoodyQueryParams = Record<
	string,
	GoodyQueryPrimitive | null | undefined
>;

export class GoodyAPIError extends Error {
	public readonly method?: GoodyHttpMethod;

	constructor(
		message: string,
		options?: { cause?: Error; method?: GoodyHttpMethod },
	) {
		super(message, options?.cause ? { cause: options.cause } : undefined);
		this.name = 'GoodyAPIError';
		this.method = options?.method;
	}
}

export type GoodyRequestOptions = {
	sandbox?: boolean;
	base?: string;
	method?: GoodyHttpMethod;
	body?: Record<string, unknown>;
	query?: GoodyQueryParams;
};

// corsair/http retries 429 responses on its own. Reads may be replayed safely,
// while POST mutations/actions must never be replayed by the transport.
const READ_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

const WRITE_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

export function resolveGoodyBase(options?: {
	sandbox?: boolean;
	base?: string;
}): string {
	if (options?.base) return options.base;
	return options?.sandbox ? GOODY_SANDBOX_API_BASE : GOODY_API_BASE;
}

function config(apiKey: string, base: string): OpenAPIConfig {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${apiKey}`,
		},
	};
}

export function serializeGoodyQuery(
	query: GoodyQueryParams | undefined,
): Record<string, GoodyQueryPrimitive> | undefined {
	if (!query) return undefined;
	const serialized: Record<string, GoodyQueryPrimitive> = {};
	for (const [key, value] of Object.entries(query)) {
		if (value !== undefined && value !== null) {
			serialized[key] = value;
		}
	}
	return Object.keys(serialized).length > 0 ? serialized : undefined;
}

// Strip request query/body/URL query-string before rethrowing ApiError so
// caller inputs and recipient details are never leaked through error snapshots
// while keeping status, provider error body, message, and rate-limit headers.
function withoutRequestData(error: ApiError, base: string): ApiError {
	const url = new URL(error.url, base);
	url.search = '';
	const rebuilt = new ApiError(
		{
			...error.request,
			url: error.request.url.split('?')[0] ?? error.request.url,
			body: undefined,
			formData: undefined,
			query: undefined,
		},
		{
			url: url.toString(),
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: error.body,
		},
		error.message,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
	if (error.stack) rebuilt.stack = error.stack;
	return rebuilt;
}

export async function makeGoodyRequest<T>(
	endpoint: string,
	apiKey: string,
	options: GoodyRequestOptions = {},
): Promise<T> {
	const base = resolveGoodyBase(options);
	const method = options.method ?? 'GET';
	const normalizedKey = apiKey.trim();
	if (!normalizedKey) {
		throw new GoodyAPIError('Goody API key is required', { method });
	}
	// Reject whitespace/control chars before new Headers() throws an unredacted
	// TypeError that echoes the header value.
	if (/[\s\x00-\x1f\x7f]/.test(normalizedKey)) {
		throw new GoodyAPIError(
			'Goody API key contains whitespace or control characters',
			{ method },
		);
	}

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body: method === 'GET' ? undefined : options.body,
		query: method === 'GET' ? serializeGoodyQuery(options.query) : undefined,
		mediaType:
			method !== 'GET' && options.body !== undefined
				? 'application/json; charset=utf-8'
				: undefined,
	};

	try {
		return await request<T>(config(normalizedKey, base), requestOptions, {
			rateLimitConfig:
				method === 'GET' ? READ_RATE_LIMIT_CONFIG : WRITE_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) throw withoutRequestData(error, base);
		if (error instanceof Error) {
			throw new GoodyAPIError(error.message, {
				cause: error,
				method,
			});
		}
		throw new GoodyAPIError('Unknown Goody API error', { method });
	}
}
