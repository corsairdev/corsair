import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * noCRM answers a 429 with API-RETRY-AFTER and API-LIMIT-RESET. It can mean
 * the daily quota (2,000 requests on a trial) is used up, and the answer does
 * not say which, so a 429 is not retried; the error carries retryAfter.
 */
const NO_RETRY: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'api-retry-after' },
};

const SUBDOMAIN = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

/**
 * Accepts the account subdomain ("acme"), its host ("acme.nocrm.io") or its
 * URL ("https://acme.nocrm.io/leads") and returns the subdomain.
 */
export function normalizeSubdomain(value: string): string {
	const host = value
		.trim()
		.toLowerCase()
		.replace(/^https?:\/\//, '')
		.replace(/\/.*$/, '')
		.replace(/\.nocrm\.io$/, '');
	if (!SUBDOMAIN.test(host)) {
		throw new AuthMissingError(
			'nocrm',
			'api_key',
			'noCRM subdomain must be the account name in https://<subdomain>.nocrm.io',
		);
	}
	return host;
}

export type NocrmHttpCall = {
	method: 'GET' | 'POST' | 'PUT' | 'DELETE';
	/** Concrete path, e.g. /api/v2/leads/42. */
	path: string;
	/** Path template used in errors, e.g. /api/v2/leads/{id}. */
	route: string;
	query?: Record<string, string>;
	body?: Record<string, unknown> | FormData;
};

/**
 * Rebuilds core's ApiError without the request (lead descriptions, emails),
 * the response body or the concrete URL. Status, retryAfter and the message
 * core built (noCRM's `message` and `type`, redacted) stay.
 */
function sanitize(
	error: ApiError,
	subdomain: string,
	call: NocrmHttpCall,
): ApiError {
	const url = `https://${subdomain}.nocrm.io${call.route}`;
	return new ApiError(
		{ method: call.method, url },
		{
			url,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: undefined,
		},
		error.message,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

export async function nocrmRequest(
	apiKey: string,
	subdomain: string,
	call: NocrmHttpCall,
	partnerKey?: string,
): Promise<unknown> {
	if (!apiKey) throw new AuthMissingError('nocrm', 'api_key');
	const config: OpenAPIConfig = {
		BASE: `https://${subdomain}.nocrm.io`,
		VERSION: '2',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			'X-API-KEY': apiKey,
			...(partnerKey ? { 'X-API-PARTNER-KEY': partnerKey } : {}),
		},
	};
	const isForm = call.body instanceof FormData;
	const options: ApiRequestOptions = {
		method: call.method,
		url: call.path,
		...(call.query && Object.keys(call.query).length
			? { query: call.query }
			: {}),
		...(isForm
			? { body: call.body }
			: call.body
				? { body: call.body, mediaType: 'application/json' }
				: {}),
	};
	try {
		return await request<unknown>(config, options, {
			rateLimitConfig: NO_RETRY,
		});
	} catch (error) {
		if (error instanceof ApiError) throw sanitize(error, subdomain, call);
		throw error;
	}
}
