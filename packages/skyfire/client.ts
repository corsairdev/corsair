/**
 * Skyfire REST API v1 client.
 * Official docs: https://docs.skyfire.xyz/reference/api-authentication
 * Authentication: API key sent as custom header `skyfire-api-key: <API_KEY>`.
 * Environments:
 * - Production: https://api.skyfire.xyz
 * - Sandbox: https://api-sandbox.skyfire.xyz
 */
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const SKYFIRE_API_BASE = 'https://api.skyfire.xyz';
export const SKYFIRE_SANDBOX_API_BASE = 'https://api-sandbox.skyfire.xyz';

export type SkyfireHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type SkyfireQueryPrimitive = string | number | boolean;
export type SkyfireQueryValue = SkyfireQueryPrimitive | undefined;
export type SkyfireQueryParams = Record<string, SkyfireQueryValue>;

export class SkyfireAPIError extends Error {
	public readonly method?: SkyfireHttpMethod;

	constructor(
		message: string,
		options?: { cause?: Error; method?: SkyfireHttpMethod },
	) {
		super(message, options?.cause ? { cause: options.cause } : undefined);
		this.name = 'SkyfireAPIError';
		this.method = options?.method;
	}
}

export type SkyfireRequestOptions = {
	method?: SkyfireHttpMethod;
	sandbox?: boolean;
	// unknown because validated JSON payloads vary by endpoint (objects or string arrays).
	body?: unknown;
	query?: SkyfireQueryParams;
};

// corsair/http retries 429 responses on its own. Reads may be replayed safely,
// but writes (POST/PUT/PATCH/DELETE) must never be replayed by the transport.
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

function config(apiKey: string, base: string): OpenAPIConfig {
	// TOKEN is intentionally omitted: corsair/http overwrites Authorization with
	// `Bearer <TOKEN>` whenever TOKEN is non-empty, whereas Skyfire authenticates
	// exclusively via the `skyfire-api-key` header.
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			'skyfire-api-key': apiKey,
		},
	};
}

export function serializeSkyfireQuery(
	query: SkyfireQueryParams | undefined,
): Record<string, SkyfireQueryPrimitive> | undefined {
	if (!query) return undefined;
	const serialized: Record<string, SkyfireQueryPrimitive> = {};
	for (const [key, value] of Object.entries(query)) {
		if (value === undefined) continue;
		serialized[key] = value;
	}
	return Object.keys(serialized).length > 0 ? serialized : undefined;
}

// Strip request headers/query/body/URL query-string before rethrowing ApiError so
// caller inputs (e.g., JWT tokens, card data, personal data, emails) are never
// leaked through error snapshots while preserving status, provider error body,
// message, and rate-limit headers.
// organizationUsers.getByEmail puts the email in the path; keep it out of errors.
function redactEmailSegment(path: string): string {
	return path.replace(/\/users\/email\/[^/?#]+/, '/users/email/[redacted]');
}

function withoutRequestData(error: ApiError, base: string): ApiError {
	const url = new URL(error.url, base);
	url.search = '';
	url.pathname = redactEmailSegment(url.pathname);
	const rebuilt = new ApiError(
		{
			...error.request,
			url: redactEmailSegment(
				error.request.url.split('?')[0] ?? error.request.url,
			),
			headers: undefined,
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

export async function makeSkyfireRequest<T>(
	endpoint: string,
	apiKey: string,
	options: SkyfireRequestOptions = {},
): Promise<T> {
	const base = options.sandbox ? SKYFIRE_SANDBOX_API_BASE : SKYFIRE_API_BASE;
	const method = options.method ?? 'GET';
	if (!apiKey || apiKey.trim().length === 0) {
		throw new SkyfireAPIError('Skyfire API key is required', { method });
	}
	// Reject whitespace/control chars before new Headers() throws an unredacted
	// TypeError that echoes the header value.
	if (/[\s\x00-\x1f\x7f]/.test(apiKey)) {
		throw new SkyfireAPIError(
			'Skyfire API key contains whitespace or control characters',
			{ method },
		);
	}

	const hasBody =
		method !== 'GET' && method !== 'DELETE' && options.body !== undefined;
	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body: hasBody ? options.body : undefined,
		query: method === 'GET' ? serializeSkyfireQuery(options.query) : undefined,
		mediaType: hasBody ? 'application/json; charset=utf-8' : undefined,
	};

	try {
		return await request<T>(config(apiKey, base), requestOptions, {
			rateLimitConfig:
				method === 'GET' ? READ_RATE_LIMIT_CONFIG : WRITE_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) throw withoutRequestData(error, base);
		if (error instanceof Error) {
			throw new SkyfireAPIError(error.message, {
				cause: error,
				method,
			});
		}
		throw new SkyfireAPIError('Unknown Skyfire API error', { method });
	}
}
