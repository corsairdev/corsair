import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { MezmoJsonValue } from './endpoints/types';

export const MEZMO_API_BASE = 'https://api.mezmo.com';

type MezmoRequestOptions = {
	method?: ApiRequestOptions['method'];
	path?: Record<string, string>;
	query?: Record<string, MezmoJsonValue>;
	body?: Record<string, MezmoJsonValue>;
	delegateAccountId?: string;
};

// `unknown` because ApiError.body is provider-controlled JSON and must be narrowed before recursion.
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// `unknown` because API error bodies are untrusted and may echo request values; redact their string content before propagation.
function redactErrorValue(value: unknown): unknown {
	if (typeof value === 'string') return '[REDACTED]';
	if (Array.isArray(value)) return value.map(redactErrorValue);
	if (!isRecord(value)) return value;
	const safe: Record<string, unknown> = {};
	for (const key of Object.keys(value)) {
		safe[key] = redactErrorValue(value[key]);
	}
	return safe;
}

function sanitizeApiError(error: ApiError): ApiError {
	const safeRequest = {
		...error.request,
		url: '[REDACTED]',
		path: undefined,
		query: undefined,
		headers: undefined,
		body: error.request.body === undefined ? undefined : '[REDACTED]',
	};
	const safeResponse = {
		url: `${MEZMO_API_BASE}/[REDACTED]`,
		ok: false,
		status: error.status,
		statusText: 'Mezmo API request failed',
		body: redactErrorValue(error.body),
	};
	return new ApiError(
		safeRequest,
		safeResponse,
		`Mezmo API request failed with HTTP ${error.status}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

// Responses remain `unknown` until operation-specific Zod output schemas validate the provider JSON.
export async function makeMezmoRequest(
	endpoint: string,
	apiKey: string | undefined,
	options: MezmoRequestOptions = {},
): Promise<unknown> {
	if (!apiKey) throw new AuthMissingError('mezmo', 'api_key');

	const headers: Record<string, string> = {
		Authorization: `Token ${apiKey}`,
	};
	if (options.delegateAccountId) {
		headers['x-delegate-account-id'] = options.delegateAccountId;
	}

	const config: OpenAPIConfig = {
		BASE: MEZMO_API_BASE,
		VERSION: '3.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: 20_000,
		ENCODE_PATH: encodeURIComponent,
		HEADERS: headers,
	};
	const method = options.method ?? 'GET';
	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		path: options.path,
		query: options.query,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? options.body
				: undefined,
		mediaType: 'application/json; charset=utf-8',
	};

	try {
		// `unknown` because the provider JSON has not been validated against an operation-specific response schema yet.
		const response: unknown = await request<unknown>(config, requestOptions);
		return response;
	} catch (error: unknown) {
		// `unknown` because request rejections have no enforced static type; narrow before propagating.
		if (error instanceof ApiError) throw sanitizeApiError(error);
		if (error instanceof Error) throw error;
		throw new Error('Mezmo request failed with an untyped rejection');
	}
}
