import { asRecord } from 'corsair/core';
/**
 * Shipday REST API client.
 * Official docs: https://docs.shipday.com/reference/
 * Authentication: Raw API key sent as `Authorization: Basic <API_KEY>`.
 */
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const SHIPDAY_API_BASE = 'https://api.shipday.com';

export type ShipdayHttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

export type ShipdayQueryPrimitive = string | number | boolean;
export type ShipdayQueryParams = Record<
	string,
	ShipdayQueryPrimitive | undefined
>;

export class ShipdayAPIError extends Error {
	public readonly method?: ShipdayHttpMethod;

	constructor(
		message: string,
		options?: { cause?: Error; method?: ShipdayHttpMethod },
	) {
		super(message, options?.cause ? { cause: options.cause } : undefined);
		this.name = 'ShipdayAPIError';
		this.method = options?.method;
	}
}

export type ShipdayRequestOptions = {
	base?: string;
	partner?: boolean;
	method?: ShipdayHttpMethod;
	body?: unknown;
	query?: ShipdayQueryParams;
};

// corsair/http retries 429 responses on its own. Reads may be replayed safely,
// but writes (POST/PUT/DELETE) must never be replayed by the transport.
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

function config(apiKey: string, base: string, partner: boolean): OpenAPIConfig {
	// TOKEN is intentionally omitted: corsair/http overwrites Authorization with
	// `Bearer <TOKEN>` whenever TOKEN is non-empty, whereas Shipday requires
	// `Authorization: Basic <API_KEY>` with the raw unencoded API key.
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			...(partner
				? { 'PARTNER-API-KEY': apiKey }
				: { Authorization: `Basic ${apiKey}` }),
		},
	};
}

export function serializeShipdayQuery(
	query: ShipdayQueryParams | undefined,
): Record<string, ShipdayQueryPrimitive> | undefined {
	if (!query) return undefined;
	const serialized: Record<string, ShipdayQueryPrimitive> = {};
	for (const [key, value] of Object.entries(query)) {
		if (value !== undefined) {
			serialized[key] = value;
		}
	}
	return Object.keys(serialized).length > 0 ? serialized : undefined;
}

// Every fixed path segment Shipday routes use. Any other segment came from
// caller input (order numbers, ids, tracking ids) and is replaced in error URLs
// so customer data never lands in an error.
const STATIC_PATH_SEGMENTS = new Set([
	'assign',
	'availability',
	'cancel',
	'carriers',
	'completedOrders',
	'details',
	'edit',
	'estimate',
	'members',
	'meta',
	'on-demand',
	'order',
	'orders',
	'partner',
	'pickup-orders',
	'progress',
	'query',
	'services',
	'status',
	'unassign',
]);

export function redactShipdayPath(path: string): string {
	return path
		.split('/')
		.map((segment) =>
			segment === '' || STATIC_PATH_SEGMENTS.has(segment) ? segment : ':id',
		)
		.join('/');
}

function safeApiError(error: ApiError, base: string): ApiError {
	const url = new URL(error.url, base);
	url.search = '';
	url.pathname = redactShipdayPath(url.pathname);
	const requestPath = error.request.url.split('?')[0] ?? error.request.url;
	return new ApiError(
		{
			method: error.request.method,
			url: redactShipdayPath(requestPath),
		},
		{
			url: url.toString(),
			ok: false,
			status: error.status,
			statusText: '',
			body: undefined,
		},
		`Shipday request failed (HTTP ${error.status})`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

export async function makeShipdayRequest<T>(
	endpoint: string,
	apiKey: string,
	options: ShipdayRequestOptions = {},
): Promise<T> {
	const base = options.base ?? SHIPDAY_API_BASE;
	const method = options.method ?? 'GET';
	const normalizedKey = apiKey.trim();
	if (!normalizedKey) {
		throw new ShipdayAPIError('Shipday API key is required', { method });
	}
	// Reject whitespace/control chars before new Headers() throws an unredacted
	// TypeError that echoes the header value.
	if (/[\s\x00-\x1f\x7f]/.test(normalizedKey)) {
		throw new ShipdayAPIError(
			'Shipday API key contains whitespace or control characters',
			{ method },
		);
	}

	const hasBody =
		method !== 'GET' && method !== 'DELETE' && options.body !== undefined;

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body: hasBody ? options.body : undefined,
		query: method === 'GET' ? serializeShipdayQuery(options.query) : undefined,
		mediaType: hasBody ? 'application/json; charset=utf-8' : undefined,
	};

	try {
		const response = await request<T>(
			config(normalizedKey, base, options.partner ?? false),
			requestOptions,
			{
				rateLimitConfig:
					method === 'GET' ? READ_RATE_LIMIT_CONFIG : WRITE_RATE_LIMIT_CONFIG,
			},
		);
		const result = asRecord(response);
		const code = result?.errorCode;
		if (
			result?.success === false ||
			(typeof code === 'number' && code !== 0) ||
			(typeof code === 'string' && code !== '' && code !== '0')
		) {
			throw new ApiError(
				requestOptions,
				{
					url: new URL(endpoint, base).toString(),
					ok: false,
					status: 200,
					statusText: '',
					body: undefined,
				},
				'Shipday rejected the request',
			);
		}
		return response;
	} catch (error) {
		if (error instanceof ApiError) throw safeApiError(error, base);
		if (error instanceof Error) {
			throw new ShipdayAPIError('Shipday transport request failed', { method });
		}
		throw new ShipdayAPIError('Unknown Shipday API error', { method });
	}
}
