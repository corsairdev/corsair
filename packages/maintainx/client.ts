import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const MAINTAINX_API_BASE = 'https://api.getmaintainx.com/v1';
export const MAINTAINX_API_ROOT = 'https://api.getmaintainx.com';

export type MaintainxQueryValue =
	| string
	| number
	| boolean
	| Array<string | number | boolean>
	| undefined;

export type MaintainxRequestOptions = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	authRequired?: boolean;
	baseUrl?: string;
	path?: Record<string, string | number>;
	query?: Record<string, MaintainxQueryValue>;
	headers?: Record<string, string>;
	// `unknown` because route schemas validate varying JSON and binary bodies before transport.
	body?: unknown;
	mediaType?: string;
};

// `unknown` because MaintainX error response bodies are untrusted JSON.
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isManualMeterReadingDailyQuota(
	error: ApiError,
	endpoint: string,
	method: MaintainxRequestOptions['method'],
): boolean {
	if (
		error.status !== 429 ||
		method !== 'POST' ||
		endpoint !== '/meterreadings' ||
		!isRecord(error.body) ||
		typeof error.body.error !== 'string'
	) {
		return false;
	}

	return /^Too Many Requests\. Manual meter readings are limited to 10 every 24h\b/i.test(
		error.body.error,
	);
}

// Transport retries are disabled here; the endpoint error handler owns 429
// retries so it can honor both Retry-After and MaintainX's relative reset value.
export const MAINTAINX_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: {
		retryAfter: 'retry-after',
		resetTime: 'x-rate-limit-reset',
		remaining: 'x-rate-limit-remaining',
		limit: 'x-rate-limit-limit',
	},
};

// `unknown` because each provider response is untrusted until its endpoint schema parses it.
export async function makeMaintainxRequest(
	endpoint: string,
	apiKey: string | undefined,
	options: MaintainxRequestOptions,
): Promise<unknown> {
	if (
		(apiKey === undefined || apiKey.length === 0) &&
		options.authRequired !== false
	) {
		throw new AuthMissingError('maintainx', 'api_key');
	}

	const config: OpenAPIConfig = {
		BASE: options.baseUrl ?? MAINTAINX_API_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: apiKey,
		ENCODE_PATH: encodeURIComponent,
		HEADERS: { Accept: 'application/json' },
	};
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: endpoint,
		...(options.path ? { path: options.path } : {}),
		...(options.query ? { query: options.query } : {}),
		...(options.headers ? { headers: options.headers } : {}),
		...(options.body !== undefined ? { body: options.body } : {}),
		...(options.mediaType ? { mediaType: options.mediaType } : {}),
	};

	try {
		// `unknown` because the provider response remains untrusted until the
		// endpoint-specific output schema validates it.
		return await request<unknown>(config, requestOptions, {
			rateLimitConfig: MAINTAINX_RATE_LIMIT_CONFIG,
		});
	} catch (error: unknown) {
		// `unknown` because a rejected transport promise has no static error type.
		if (error instanceof ApiError) {
			// Provider error bodies and request payloads can contain customer data;
			// retain status and rate-limit fields while removing those details.
			throw new ApiError(
				{ method: options.method, url: endpoint },
				{
					url: `${options.baseUrl ?? MAINTAINX_API_BASE}${endpoint}`,
					ok: false,
					status: error.status,
					statusText: `HTTP ${error.status}`,
					body: isManualMeterReadingDailyQuota(error, endpoint, options.method)
						? { maintainxQuota: 'manual_meter_reading_daily' }
						: {},
				},
				`MaintainX API request failed with status ${error.status}`,
				{
					retryAfter: error.retryAfter,
					rateLimitReset: error.rateLimitReset,
					rateLimitRemaining: error.rateLimitRemaining,
					rateLimitLimit: error.rateLimitLimit,
				},
			);
		}
		throw new Error('MaintainX request failed');
	}
}
