import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { request } from 'corsair/http';

export const IP2LOCATION_API_BASE = 'https://api.ip2location.io';
/** The bulk endpoint lives on its own host. */
export const IP2LOCATION_BULK_BASE = 'https://bulk.ip2location.io';

// A 429 or 401 here can mean the keyless daily allowance or the plan's monthly
// quota is used up, and retrying inside the same window cannot succeed.
const NO_TRANSPORT_RETRIES: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: {
		retryAfter: 'retry-after',
	},
};

function configFor(base: string, apiKey: string): OpenAPIConfig {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		// The key goes in `Authorization: Bearer`, the method the docs recommend,
		// so it stays out of URLs and logs. An empty key sends no header, which
		// is the keyless mode (1,000 lookups a day).
		TOKEN: apiKey || undefined,
		HEADERS: {
			Accept: 'application/json',
		},
	};
}

/** GET https://api.ip2location.io/ . `apiKey` may be empty (keyless). */
export async function makeIp2locationRequest<T>(
	apiKey: string,
	query: Record<string, string | undefined>,
): Promise<T> {
	const requestOptions: ApiRequestOptions = {
		method: 'GET',
		url: '/',
		query: {
			format: 'json',
			...query,
		},
	};

	return await request<T>(
		configFor(IP2LOCATION_API_BASE, apiKey),
		requestOptions,
		{ rateLimitConfig: NO_TRANSPORT_RETRIES },
	);
}

/** POST https://bulk.ip2location.io/ with a JSON array of addresses. A key is required. */
export async function makeIp2locationBulkRequest<T>(
	apiKey: string,
	ips: string[],
): Promise<T> {
	const requestOptions: ApiRequestOptions = {
		method: 'POST',
		url: '/',
		query: { format: 'json' },
		body: ips,
		mediaType: 'application/json',
	};

	return await request<T>(
		configFor(IP2LOCATION_BULK_BASE, apiKey),
		requestOptions,
		{ rateLimitConfig: NO_TRANSPORT_RETRIES },
	);
}
