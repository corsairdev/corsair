import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { z } from 'zod';

export class OuraAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
	) {
		super(message);
		this.name = 'OuraAPIError';
	}
}

const credentials = z.object({
	client_id: z.string().min(1),
	client_secret: z.string().min(1),
});
function authHeaders(endpoint: string, key: string): Record<string, string> {
	if (!endpoint.startsWith('webhook/'))
		return { Authorization: `Bearer ${key}` };
	let pair: z.infer<typeof credentials>;
	try {
		pair = credentials.parse(JSON.parse(key));
	} catch {
		throw new Error('Oura app credentials are missing');
	}
	return {
		'x-client-id': pair.client_id,
		'x-client-secret': pair.client_secret,
	};
}

export const ouraTokenUrl = 'https://api.ouraring.com/oauth/token';
const OURA_API_BASE = 'https://api.ouraring.com/v2';

const OURA_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'Retry-After',
	},
};

export async function makeOuraRequest<T>(
	endpoint: string,
	apiKey: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		body?: Record<string, string | null | undefined>;
		query?: Record<string, string | number | boolean | undefined>;
	} = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;

	const config: OpenAPIConfig = {
		BASE: OURA_API_BASE,
		VERSION: '2.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: undefined,
		HEADERS: {
			'User-Agent': 'Corsair (https://corsair.dev)',
			'Content-Type': 'application/json',
			...authHeaders(endpoint, apiKey),
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: 'application/json; charset=utf-8',
		query: method === 'GET' ? query : undefined,
	};

	try {
		return await request<T>(config, requestOptions, {
			rateLimitConfig: OURA_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		// Oura can echo submitted verification tokens or user data in validation errors.
		if (!(error instanceof ApiError)) throw error;
		const route = endpoint.split('/').slice(0, 2).join('/');
		throw new ApiError(
			{ method, url: route },
			{
				url: OURA_API_BASE + '/' + route,
				status: error.status,
				statusText: error.statusText,
				ok: false,
				body: undefined,
			},
			`Oura request failed (HTTP ${error.status})`,
			error,
		);
	}
}
