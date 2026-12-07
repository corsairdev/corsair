import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const SITESPEAKAI_API_BASE = 'https://api.sitespeak.ai/v1';

const READ_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};
const WRITE_RATE_LIMIT_CONFIG: RateLimitConfig = {
	...READ_RATE_LIMIT_CONFIG,
	maxRetries: 0,
};

type SiteSpeakAIRequestOptions = {
	method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
	body?: Record<string, unknown>;
	query?: Record<string, string | number | boolean | undefined>;
	headers?: Record<string, string>;
};

const safePathSegment = (value: string): string => {
	if (
		!value ||
		value === '.' ||
		value === '..' ||
		/[\\/'"\u0000-\u001f]/.test(value)
	) {
		throw new Error('Invalid SiteSpeakAI path parameter');
	}
	return encodeURIComponent(value);
};

export const pathSegment = safePathSegment;

export async function makeSiteSpeakAIRequest<T>(
	endpoint: string,
	apiKey: string,
	{ method, body, query, headers }: SiteSpeakAIRequestOptions,
): Promise<T> {
	if (!apiKey) throw new Error('SiteSpeakAI API key is required');
	const config: OpenAPIConfig = {
		BASE: SITESPEAKAI_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: undefined,
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${apiKey}`,
			...headers,
		},
	};
	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body,
		mediaType: body ? 'application/json' : undefined,
		query,
	};
	try {
		return await request<T>(config, requestOptions, {
			rateLimitConfig:
				method === 'GET' ? READ_RATE_LIMIT_CONFIG : WRITE_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) {
			throw new ApiError(
				{ method, url: endpoint },
				{
					url: error.url.split('?')[0] ?? error.url,
					ok: false,
					status: error.status,
					statusText: error.statusText,
					body: error.body,
				},
				error.message,
				{ retryAfter: error.retryAfter },
			);
		}
		throw error;
	}
}
