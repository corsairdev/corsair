import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const NOZBETEAMS_API_BASE = 'https://api4.nozbe.com/v1/api';

// Request object values remain unknown because route-specific Zod schemas
// validate them before they reach the shared JSON or multipart transport.
export type NozbeTeamsRequestOptions = {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
	path?: Record<string, string | number>;
	query?: Record<string, string | number | boolean | undefined>;
	body?: Record<string, unknown>;
	formData?: Record<string, unknown>;
};

/**
 * Issues a v1 REST call. The API token is sent in Nozbe's documented
 * `Authorization: apikey <token>` form, not as a Bearer token.
 * Returns unknown because the caller validates provider JSON with its output schema.
 */
export async function makeNozbeTeamsRequest(
	endpoint: string,
	apiKey: string,
	options: NozbeTeamsRequestOptions = {},
): Promise<unknown> {
	const { method = 'GET', path, query, body, formData } = options;
	if (apiKey.length === 0) {
		throw new AuthMissingError('nozbeteams', 'api_key');
	}

	const config: OpenAPIConfig = {
		BASE: NOZBETEAMS_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeURIComponent,
		HEADERS: {
			Authorization: `apikey ${apiKey}`,
			...(formData ? {} : { 'Content-Type': 'application/json' }),
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		path,
		query: method === 'GET' ? query : undefined,
		body: formData ? undefined : method === 'GET' ? undefined : body,
		formData,
		mediaType: formData ? undefined : 'application/json; charset=utf-8',
	};

	try {
		// Provider JSON is untrusted until the operation's output schema parses it.
		return await request<unknown>(config, requestOptions);
	} catch (error) {
		// The caught value is unknown because transports may reject with non-Error values.
		if (error instanceof ApiError) {
			// ApiError.request retains payloads and provider messages can echo PII;
			// preserve status/retry metadata while removing request and response data.
			throw new ApiError(
				{ method, url: '/[redacted]' },
				{
					url: NOZBETEAMS_API_BASE,
					ok: false,
					status: error.status,
					statusText: `HTTP ${error.status}`,
					body: {},
				},
				`Nozbe Teams API request failed with HTTP ${error.status}`,
				{
					retryAfter: error.retryAfter,
					rateLimitReset: error.rateLimitReset,
					rateLimitRemaining: error.rateLimitRemaining,
					rateLimitLimit: error.rateLimitLimit,
				},
			);
		}
		throw new Error('Nozbe Teams API request failed');
	}
}
