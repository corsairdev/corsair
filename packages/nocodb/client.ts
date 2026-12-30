import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { NocoDBJson, NocoDBOperationOutput } from './endpoints/types';
import { NocoDBJsonSchema } from './endpoints/types';

export const NOCODB_API_BASE = 'https://app.nocodb.com';

const NOCODB_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

export type NocoDBAuthHeader = 'xc-token' | 'bearer';

export type NocoDBRequestConfig = {
	fieldOptionNames?: 'current' | 'legacy';
	baseUrl?: string;
	authHeader?: NocoDBAuthHeader;
};

export type NocoDBRequestOptions = {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
	body?: NocoDBOperationOutput | object;
	query?: object;
};

type SafeNocoDBErrorBody = {
	error?: string;
	requestId?: string;
};

export function normalizeNocoDBBaseUrl(baseUrl?: string): string {
	const configured = baseUrl?.trim() || NOCODB_API_BASE;
	let parsed: URL;
	try {
		parsed = new URL(configured);
	} catch {
		throw new Error('NocoDB baseUrl must be an absolute http(s) URL');
	}
	if (
		(parsed.protocol !== 'https:' && parsed.protocol !== 'http:') ||
		parsed.username.length > 0 ||
		parsed.password.length > 0 ||
		parsed.search.length > 0 ||
		parsed.hash.length > 0
	) {
		throw new Error(
			'NocoDB baseUrl must be an http(s) URL without credentials, query, or fragment',
		);
	}
	return parsed.toString().replace(/\/+$/, '');
}

function safeProviderErrorBody(
	// `unknown` because ApiError.body is provider-controlled data until narrowed.
	body: unknown,
): SafeNocoDBErrorBody | undefined {
	if (body === null || typeof body !== 'object' || Array.isArray(body))
		return undefined;
	const safe: SafeNocoDBErrorBody = {};
	if (
		'error' in body &&
		typeof body.error === 'string' &&
		/^[A-Z][A-Z0-9_]{1,79}$/.test(body.error)
	) {
		safe.error = body.error;
	}
	if (
		'requestId' in body &&
		typeof body.requestId === 'string' &&
		body.requestId.length <= 100 &&
		/^[A-Za-z0-9_.:-]+$/.test(body.requestId)
	) {
		safe.requestId = body.requestId;
	}
	return Object.keys(safe).length > 0 ? safe : undefined;
}

function safeApiError(error: ApiError): ApiError {
	const safeRequest: ApiRequestOptions = {
		method: error.request.method,
		url: '/api/v3',
	};
	return new ApiError(
		safeRequest,
		{
			url: '/api/v3',
			ok: false,
			status: error.status,
			statusText: '',
			body: safeProviderErrorBody(error.body),
		},
		`NocoDB API request failed (${error.status})`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

function normalizeQuery(
	endpoint: string,
	query: object | undefined,
): Record<string, string | number | boolean | undefined> | undefined {
	if (!query) return undefined;
	const normalized: Record<string, string | number | boolean | undefined> = {};
	for (const key of Object.keys(query)) {
		const rawValue = Object.getOwnPropertyDescriptor(query, key)?.value;
		if (rawValue === undefined) continue;
		const value: NocoDBJson = NocoDBJsonSchema.parse(rawValue);
		if (
			typeof value === 'string' ||
			typeof value === 'number' ||
			typeof value === 'boolean' ||
			value === null
		) {
			normalized[key] = value === null ? 'null' : value;
			continue;
		}
		if (Array.isArray(value)) {
			const queryKey =
				key === 'include' &&
				/^\/api\/v3\/meta\/workspaces(?:\/[^/]+)?$/.test(endpoint)
					? 'include[]'
					: key;
			const containsScalars = value.every(
				(item) =>
					item === null ||
					typeof item === 'string' ||
					typeof item === 'number' ||
					typeof item === 'boolean',
			);
			const needsJson =
				key === 'fields' &&
				value.some((item) => typeof item === 'string' && item.includes(','));
			normalized[queryKey] =
				containsScalars && !needsJson
					? value.map((item) => String(item)).join(',')
					: JSON.stringify(value);
			continue;
		}
		normalized[key] = JSON.stringify(value);
	}
	return normalized;
}

export async function makeNocoDBRequest<T extends NocoDBOperationOutput>(
	endpoint: string,
	apiKey: string | undefined,
	options: NocoDBRequestOptions & NocoDBRequestConfig = {},
): Promise<T> {
	if (!apiKey) throw new AuthMissingError('nocodb', 'api_key');
	const {
		method = 'GET',
		body,
		query,
		baseUrl,
		authHeader = 'xc-token',
	} = options;
	const headers: Record<string, string> = {
		Accept: 'application/json',
		'Content-Type': 'application/json',
	};
	if (authHeader === 'bearer') {
		headers.Authorization = `Bearer ${apiKey}`;
	} else {
		headers['xc-token'] = apiKey;
	}
	const config: OpenAPIConfig = {
		BASE: normalizeNocoDBBaseUrl(baseUrl),
		VERSION: '3',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: headers,
	};
	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body,
		mediaType: 'application/json; charset=utf-8',
		query: normalizeQuery(endpoint, query),
	};
	// `unknown` because transport and fetch failures can reject with arbitrary values.
	try {
		return await request<T>(config, requestOptions, {
			rateLimitConfig: NOCODB_RATE_LIMIT_CONFIG,
		});
	} catch (error: unknown) {
		if (error instanceof ApiError) throw safeApiError(error);
		throw new Error('NocoDB request failed');
	}
}
