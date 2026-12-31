import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { request } from 'corsair/http';

export const NETAPI_API_BASE = 'https://netapi.com';

// Parse Retry-After onto ApiError and do not retry here. NetAPI also answers
// 429 when the daily allowance is used up (Retry-After then runs to 00:00 UTC),
// so the plugin's 429 handler returns the error instead of waiting.
const NO_TRANSPORT_RETRIES: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

export type NetapiMethod =
	| 'compromised-check'
	| 'domain-rank'
	| 'lookup-domain'
	| 'lookup-ip';

/**
 * GET https://netapi.com/api-json/?method=<method>&<query>.
 * The token is sent as a Bearer header when one is set. compromised-check and
 * domain-rank answer without one; lookup-domain and lookup-ip need it.
 */
export async function netapiRequest<T>(
	apiKey: string | undefined,
	method: NetapiMethod,
	query: Record<string, string | number | undefined>,
): Promise<T> {
	const headers: Record<string, string> = { Accept: 'application/json' };
	if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
	const config: OpenAPIConfig = {
		BASE: NETAPI_API_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: headers,
	};
	const requestOptions: ApiRequestOptions = {
		method: 'GET',
		url: '/api-json/',
		query: { method, ...query },
	};
	// ApiError is rethrown unchanged so the error handlers can match on status
	// and retryAfter.
	return await request<T>(config, requestOptions, {
		rateLimitConfig: NO_TRANSPORT_RETRIES,
	});
}
