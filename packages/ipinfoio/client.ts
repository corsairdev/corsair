import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	ApiResult,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const IPINFOIO_API_BASE = 'https://api.ipinfo.io';

const RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	// IPinfo documents 429 for monthly quota exhaustion, so do not retry an
	// exhausted quota. Keep extraction enabled so callers retain Retry-After.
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

export async function makeIpinfoIoRequest<T>(
	endpoint: string,
	apiKey: string | undefined,
	options: {
		method?: 'GET' | 'POST';
		body?: string[];
	} = {},
): Promise<T> {
	const { method = 'GET', body } = options;

	if (!apiKey) {
		throw new AuthMissingError('ipinfoio', 'api_key');
	}

	const config: OpenAPIConfig = {
		BASE: IPINFOIO_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		// corsair/http turns TOKEN into an Authorization: Bearer header. Never
		// put this credential in a query parameter or request URL.
		TOKEN: apiKey,
		HEADERS: {
			Accept: 'application/json, text/plain',
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body: method === 'POST' ? body : undefined,
		mediaType:
			method === 'POST' ? 'application/json; charset=utf-8' : undefined,
	};

	try {
		return await request<T>(config, requestOptions, {
			rateLimitConfig: RATE_LIMIT_CONFIG,
		});
	} catch (error: unknown) {
		// `unknown` because transport failures are untrusted; only ApiError has
		// status and Retry-After metadata that this client can safely preserve.
		if (error instanceof ApiError) {
			const sanitizedRequest: ApiRequestOptions = {
				method,
				url: '/request',
			};
			const sanitizedResponse: ApiResult = {
				url: `${IPINFOIO_API_BASE}/request`,
				ok: false,
				status: error.status,
				statusText: 'IPinfo request failed',
				body: { error: 'Request failed' },
			};
			throw new ApiError(
				sanitizedRequest,
				sanitizedResponse,
				`IPinfo request failed with status ${error.status}`,
				{
					retryAfter: error.retryAfter,
					rateLimitReset: error.rateLimitReset,
					rateLimitRemaining: error.rateLimitRemaining,
					rateLimitLimit: error.rateLimitLimit,
				},
			);
		}

		throw new Error('IPinfo request failed');
	}
}
