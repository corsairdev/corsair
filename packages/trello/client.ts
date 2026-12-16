import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

// Core passes a single string through hooks and 401 retries. A pipe isn't
// valid in a bearer token, so refreshed OAuth tokens can pass through as-is.
export function trelloKey(key: string | null, token: string | null): string {
	if (!key || !token || key.includes('|') || token.includes('|'))
		throw new AuthMissingError('trello', 'api_key');
	return `${key}|${token}`;
}

const TRELLO_API_BASE = 'https://api.trello.com/1';

const TRELLO_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'Retry-After',
	},
};

export async function makeTrelloRequest<T>(
	endpoint: string,
	credential: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		// unknown values allow any JSON-serializable type without committing to specific field types
		body?: Record<string, unknown>;
		query?: Record<string, string | number | boolean | undefined>;
	} = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;

	const [key, token] = credential.split('|');
	const legacyWebhook = token && endpoint === 'webhooks' && method === 'POST';

	const config: OpenAPIConfig = {
		BASE: TRELLO_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: token ? undefined : credential,
		HEADERS: {
			'Content-Type': 'application/json',
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: legacyWebhook
			? `tokens/${encodeURIComponent(token)}/webhooks`
			: endpoint,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: 'application/json; charset=utf-8',
		query: {
			...(method === 'GET' ? query : undefined),
			...(token ? { key, token } : {}),
		},
	};

	try {
		return await request<T>(config, requestOptions, {
			rateLimitConfig: TRELLO_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		// Core redacts query parameters, but this legacy route embeds the token
		// in the path. Keep the HTTP status and retry metadata without that URL.
		if (!legacyWebhook || !(error instanceof ApiError)) throw error;
		throw new ApiError(
			{ method, url: endpoint },
			{
				url: endpoint,
				status: error.status,
				statusText: error.statusText,
				ok: false,
				body: undefined,
			},
			`Trello webhook registration failed (${error.status})`,
			error,
		);
	}
}
