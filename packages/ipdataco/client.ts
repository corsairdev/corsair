import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export class IpdataCoAPIError extends Error {
	constructor(message: string) {
		super(message);
		this.name = 'IpdataCoAPIError';
	}
}

export const IPDATACO_API_BASE = 'https://api.ipdata.co';
export const IPDATACO_EU_API_BASE = 'https://eu-api.ipdata.co';
export const IPDATA_FREE_API_BASE = 'https://ipdata.free';

export async function makeIpdataCoRequest<T>(
	endpoint: string,
	apiKey: string | undefined,
	options: {
		path?: Record<string, string>;
		query?: Record<string, string | undefined>;
		region?: 'global' | 'eu';
	} = {},
): Promise<T> {
	if (!apiKey) {
		throw new AuthMissingError('ipdataco', 'api_key');
	}

	const config: OpenAPIConfig = {
		BASE: options.region === 'eu' ? IPDATACO_EU_API_BASE : IPDATACO_API_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeURIComponent,
		HEADERS: { Accept: 'application/json' },
	};

	const requestOptions: ApiRequestOptions = {
		method: 'GET',
		url: endpoint,
		path: options.path,
		query: { ...options.query, 'api-key': apiKey },
	};

	try {
		return await request<T>(config, requestOptions, {
			// Provider docs do not specify 429 retry policy. Preserve Retry-After
			// for callers but do not invent automatic retries or quota semantics.
			rateLimitConfig: {
				enabled: true,
				maxRetries: 0,
				initialRetryDelay: 0,
				backoffMultiplier: 1,
				headerNames: { retryAfter: 'retry-after' },
			},
		});
	} catch (error: unknown) {
		// The transport rejection may be any value; only safe status metadata is retained.
		if (error instanceof ApiError) {
			return Promise.reject(
				new ApiError(
					{ method: 'GET', url: endpoint },
					{
						url: IPDATACO_API_BASE,
						ok: false,
						status: error.status,
						statusText: `HTTP ${error.status}`,
						body: {},
					},
					`IPdata.co request failed with HTTP ${error.status}`,
					{
						retryAfter: error.retryAfter,
						rateLimitReset: error.rateLimitReset,
						rateLimitRemaining: error.rateLimitRemaining,
						rateLimitLimit: error.rateLimitLimit,
					},
				),
			);
		}
		throw new IpdataCoAPIError('IPdata.co request failed');
	}
}

export async function makeIpdataFreeRequest<T>(path: string): Promise<T> {
	const config: OpenAPIConfig = {
		BASE: IPDATA_FREE_API_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeURIComponent,
		HEADERS: { Accept: 'application/json' },
	};

	try {
		return await request<T>(
			config,
			{ method: 'GET', url: path },
			{
				rateLimitConfig: {
					enabled: true,
					maxRetries: 0,
					initialRetryDelay: 0,
					backoffMultiplier: 1,
					headerNames: { retryAfter: 'retry-after' },
				},
			},
		);
	} catch (error: unknown) {
		// Provider errors may echo the queried address; retain only safe HTTP metadata.
		if (error instanceof ApiError) {
			return Promise.reject(
				new ApiError(
					{ method: 'GET', url: '/' },
					{
						url: IPDATA_FREE_API_BASE,
						ok: false,
						status: error.status,
						statusText: `HTTP ${error.status}`,
						body: {},
					},
					`IPdata.co free request failed with HTTP ${error.status}`,
					{
						retryAfter: error.retryAfter,
						rateLimitReset: error.rateLimitReset,
						rateLimitRemaining: error.rateLimitRemaining,
						rateLimitLimit: error.rateLimitLimit,
					},
				),
			);
		}
		throw new IpdataCoAPIError('IPdata.co free request failed');
	}
}
