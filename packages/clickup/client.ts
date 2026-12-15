import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export class ClickupAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
		// HTTP status and Retry-After (ms) of a failed direct-fetch call, so core
		// can refresh after a 401 and the 429 handler can wait as asked.
		public readonly status?: number,
		public readonly retryAfter?: number,
	) {
		super(message);
		this.name = 'ClickupAPIError';
	}
}

export const CLICKUP_API_V2_BASE = 'https://api.clickup.com/api/v2';
export const CLICKUP_API_V3_BASE = 'https://api.clickup.com/api/v3';

export type ClickupApiVersion = 'v2' | 'v3';

export type ClickupQueryValue =
	| string
	| number
	| boolean
	| ReadonlyArray<string | number>;

export type ClickupAuthType = 'api_key' | 'oauth_2' | 'managed';

/**
 * The token alone (sent as a personal API token), or an endpoint context,
 * which carries the token and the plugin's auth type.
 */
export type ClickupCredentials =
	| string
	| {
			readonly key: string;
			readonly options?: { readonly authType?: ClickupAuthType };
	  };

/**
 * ClickUp takes a personal API token (`pk_…`) raw in `Authorization`, and an
 * OAuth access token (oauth_2, or managed through Corsair) as a bearer token.
 */
export function clickupAuthorization(credentials: ClickupCredentials): string {
	if (typeof credentials === 'string') return credentials;
	const authType = credentials.options?.authType ?? 'api_key';
	return authType === 'api_key' ? credentials.key : `Bearer ${credentials.key}`;
}

export async function makeClickupRequest<T>(
	endpoint: string,
	credentials: ClickupCredentials,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		version?: ClickupApiVersion;
		// unknown: request JSON varies by ClickUp operation; Zod parses at callers.
		body?: Record<string, unknown>;
		query?: Record<string, ClickupQueryValue | undefined>;
	} = {},
): Promise<T> {
	const { method = 'GET', version = 'v2', body, query } = options;

	const config: OpenAPIConfig = {
		BASE: version === 'v3' ? CLICKUP_API_V3_BASE : CLICKUP_API_V2_BASE,
		VERSION: version === 'v3' ? '3.0.0' : '2.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			'Content-Type': 'application/json',
			Authorization: clickupAuthorization(credentials),
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' ||
			method === 'PUT' ||
			method === 'PATCH' ||
			method === 'DELETE'
				? body
				: undefined,
		mediaType: 'application/json; charset=utf-8',
		query,
	};

	try {
		return await request<T>(config, requestOptions);
	} catch (error) {
		// Preserve ApiError so error-handlers.ts can match 429 status/retryAfter.
		if (error instanceof ApiError) {
			throw error;
		}
		if (error instanceof Error) {
			throw new ClickupAPIError(error.message);
		}
		throw new ClickupAPIError('Unknown error');
	}
}
