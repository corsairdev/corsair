import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export class OnePasswordAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
	) {
		super(message);
		this.name = 'OnePasswordAPIError';
	}
}

function trimTrailingSlash(url: string): string {
	return url.replace(/\/+$/, '');
}

export async function makeOnePasswordRequest<T>(
	connectUrl: string | undefined,
	endpoint: string,
	apiKey: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		// Using `unknown` for body values because the 1Password Connect API accepts
		// heterogeneous field shapes (strings, objects, arrays) that vary by item category.
		body?: Record<string, unknown>;
		query?: Record<string, string | number | boolean | undefined>;
		/** Resolve with the raw bytes ({ bytes, contentType }) instead of JSON. */
		responseType?: 'binary';
	} = {},
): Promise<T> {
	const { method = 'GET', body, query, responseType } = options;

	// Only called with a Connect server URL; without one the plugin uses the
	// service account path (sdk-client.ts) instead.
	if (!connectUrl) {
		throw new OnePasswordAPIError(
			'1Password Connect URL is not configured. Set connectUrl in the plugin options, or connect with a service account token (ops_…).',
		);
	}

	const base = trimTrailingSlash(connectUrl);

	const config: OpenAPIConfig = {
		BASE: base,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: apiKey,
		HEADERS: {
			'Content-Type': 'application/json',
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
		query: method === 'GET' ? query : undefined,
		...(responseType ? { responseType } : {}),
	};

	try {
		return await request<T>(config, requestOptions);
	} catch (error) {
		if (error instanceof ApiError) {
			throw error;
		}
		if (error instanceof Error) {
			throw new OnePasswordAPIError(error.message);
		}
		throw new OnePasswordAPIError('Unknown error');
	}
}
