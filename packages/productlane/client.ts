import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const PRODUCTLANE_API_BASE = 'https://productlane.com/api/v2';
const RATE_LIMIT_CONFIG = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: {
		retryAfter: 'retry-after',
		resetTime: 'x-ratelimit-reset',
		remaining: 'x-ratelimit-remaining',
		limit: 'x-ratelimit-limit',
	},
};

export type ProductlaneRequestOptions = {
	method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	// `unknown` because JSON bodies vary per operation; their strict input schemas narrow them before transport.
	body?: Record<string, unknown>;
	query?: Record<string, string | number | boolean | undefined>;
};

// `unknown` because the provider response is untrusted JSON until a Zod response schema validates it.
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}
// `unknown` because the provider error envelope is untrusted JSON until narrowed by isRecord.
function readErrorField(
	body: unknown,
	field: 'code' | 'request_id',
): string | undefined {
	if (!isRecord(body) || !isRecord(body.error)) return undefined;
	const value = body.error[field];
	return typeof value === 'string' ? value : undefined;
}

// `unknown` because request() returns provider JSON that only the per-operation output schema can validate.
export async function makeProductlaneRequest(
	endpoint: string,
	apiKey: string,
	options: ProductlaneRequestOptions = {},
): Promise<unknown> {
	if (apiKey.trim().length === 0)
		throw new AuthMissingError('productlane', 'api_key');
	const method = options.method ?? 'GET';
	const config: OpenAPIConfig = {
		BASE: PRODUCTLANE_API_BASE,
		VERSION: '2.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			'Content-Type': 'application/json',
			Authorization: `Bearer ${apiKey}`,
			'User-Agent': 'corsair-productlane/0.1.0',
		},
	};
	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		...(method === 'POST' || method === 'PUT' || method === 'PATCH'
			? { body: options.body }
			: {}),
		mediaType: 'application/json; charset=utf-8',
		query: options.query,
	};
	try {
		// `unknown` because the shared transport cannot know which endpoint-specific output schema will validate this JSON.
		return await request<unknown>(config, requestOptions, {
			rateLimitConfig: RATE_LIMIT_CONFIG,
		});
		// `unknown` because thrown values have no static type; only core ApiError carries provider status and retry metadata.
	} catch (error: unknown) {
		if (error instanceof ApiError) {
			// `unknown` because ApiError.body is provider-controlled JSON.
			const body: unknown = error.body;
			const code = readErrorField(body, 'code') ?? 'request_failed';
			const requestId = readErrorField(body, 'request_id');
			const message = `Productlane ${code} (HTTP ${error.status})${requestId ? `, request_id ${requestId}` : ''}`;
			throw new ApiError(
				{
					...error.request,
					url: '/api/v2/[resource]',
					path: undefined,
					body: undefined,
					query: undefined,
					formData: undefined,
				},
				{
					url: `${PRODUCTLANE_API_BASE}/[resource]`,
					ok: false,
					status: error.status,
					statusText: error.statusText,
					body: undefined,
				},
				message,
				error.retryAfter !== undefined ||
					error.rateLimitReset !== undefined ||
					error.rateLimitRemaining !== undefined ||
					error.rateLimitLimit !== undefined
					? {
							retryAfter: error.retryAfter,
							rateLimitReset: error.rateLimitReset,
							rateLimitRemaining: error.rateLimitRemaining,
							rateLimitLimit: error.rateLimitLimit,
						}
					: undefined,
			);
		}
		if (error instanceof Error) throw error;
		throw new Error('Productlane request failed with a non-Error rejection');
	}
}
