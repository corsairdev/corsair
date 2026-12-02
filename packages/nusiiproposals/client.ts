import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const NUSIIPROPOSALS_API_BASE = 'https://app.nusii.com';
export const NUSIIPROPOSALS_API_VERSION = 'v2';

export async function makeNusiiProposalsRequest<T>(
	endpoint: string,
	apiKey: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
		body?: object;
		query?: Record<
			string,
			string | number | boolean | Array<string | number> | undefined
		>;
	} = {},
): Promise<T> {
	if (apiKey.length === 0) {
		throw new AuthMissingError('nusiiproposals', 'api_key');
	}

	const { method = 'GET', body, query } = options;
	const config: OpenAPIConfig = {
		BASE: NUSIIPROPOSALS_API_BASE,
		VERSION: NUSIIPROPOSALS_API_VERSION,
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Authorization: `Token token=${apiKey}`,
			Accept: 'application/vnd.api+json, application/json',
			'Content-Type': 'application/json',
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: `/api/v2${endpoint}`,
		body: method === 'POST' || method === 'PUT' ? body : undefined,
		mediaType: 'application/json',
		query,
	};

	try {
		return await request<T>(config, requestOptions);
	} catch (error: unknown) {
		// Provider error bodies and request bodies can contain client details, so
		// rebuild ApiError with only safe transport facts before it leaves here.
		if (error instanceof ApiError) {
			const safeRequest: ApiRequestOptions = {
				method: error.request.method,
				url: '/api/v2/[redacted]',
			};
			throw new ApiError(
				safeRequest,
				{
					url: `${NUSIIPROPOSALS_API_BASE}/api/v2/[redacted]`,
					ok: false,
					status: error.status,
					statusText: 'Request failed',
					body: undefined,
				},
				`Nusii API request failed with HTTP ${error.status}`,
				{
					retryAfter: error.retryAfter,
					rateLimitReset: error.rateLimitReset,
					rateLimitRemaining: error.rateLimitRemaining,
					rateLimitLimit: error.rateLimitLimit,
				},
			);
		}
		throw new Error('Nusii API request failed');
	}
}
