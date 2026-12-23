import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { request } from 'corsair/http';

export type BrevoQuery = Record<
	string,
	string | number | boolean | number[] | undefined
>;

const BREVO_API_BASE = 'https://api.brevo.com/v3';

export const BREVO_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: {
		retryAfter: 'Retry-After',
	},
};

export async function makeBrevoRequest<T>(
	endpoint: string,
	apiKey: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		body?: unknown;
		query?: BrevoQuery;
		/** Fail on a success that isn't JSON. An empty 204 is still undefined. */
		requireJson?: boolean;
	} = {},
): Promise<T> {
	if (!apiKey.trim()) {
		throw new AuthMissingError('brevo', 'api_key');
	}

	const { method = 'GET', body, query, requireJson } = options;

	const config: OpenAPIConfig = {
		BASE: BREVO_API_BASE,
		VERSION: '3.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: undefined,
		HEADERS: {
			'Content-Type': 'application/json',
			'api-key': apiKey,
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint.startsWith('/') ? endpoint : `/${endpoint}`,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: 'application/json; charset=utf-8',
		query,
		...(requireJson ? { requireJsonResponse: true } : {}),
	};

	return request<T>(config, requestOptions, {
		rateLimitConfig: BREVO_RATE_LIMIT_CONFIG,
	});
}
