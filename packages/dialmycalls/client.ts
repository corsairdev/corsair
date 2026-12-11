import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const DIALMYCALLS_API_BASE = 'https://api.dialmycalls.com/2.0';

type DialMyCallsRequestOptions = {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
	// Each endpoint sends validated JSON with different nested value types, so the shared body uses unknown values.
	body?: Record<string, unknown>;
	headers?: Record<string, string>;
};

function encodeBasicCredentials(apiKey: string): string {
	const bytes = new TextEncoder().encode(`${apiKey}:`);
	const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join(
		'',
	);
	return btoa(binary);
}

export async function makeDialMyCallsRequest<T>(
	endpoint: string,
	apiKey: string | undefined,
	options: DialMyCallsRequestOptions = {},
): Promise<T> {
	if (apiKey !== undefined && apiKey.length === 0) {
		throw new AuthMissingError('dialmycalls', 'api_key');
	}
	if (!apiKey) {
		throw new AuthMissingError('dialmycalls', 'api_key');
	}

	const config: OpenAPIConfig = {
		BASE: DIALMYCALLS_API_BASE,
		VERSION: '2.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			'Content-Type': 'application/json',
			Authorization: `Basic ${encodeBasicCredentials(apiKey)}`,
		},
	};

	const requestOptions: ApiRequestOptions = {
		method: options.method ?? 'GET',
		url: endpoint,
		body: options.body,
		headers: options.headers,
		mediaType: 'application/json; charset=utf-8',
	};

	try {
		return await request<T>(config, requestOptions);
	} catch (error: unknown) {
		// Rejections from the transport are untyped until narrowed to ApiError.
		// Provider error bodies may echo customer data; retain status and retry metadata but not the body/message.
		if (error instanceof ApiError) {
			const sanitizedRequest: ApiRequestOptions = {
				...error.request,
				body: undefined,
			};
			throw new ApiError(
				sanitizedRequest,
				{
					url: error.url,
					ok: false,
					status: error.status,
					statusText: 'Request failed',
					body: undefined,
				},
				`DialMyCalls API request failed with HTTP ${error.status}`,
				{
					retryAfter: error.retryAfter,
					rateLimitReset: error.rateLimitReset,
					rateLimitRemaining: error.rateLimitRemaining,
					rateLimitLimit: error.rateLimitLimit,
				},
			);
		}
		throw error;
	}
}
