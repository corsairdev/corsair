import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { request } from 'corsair/http';

export const MNEMOVERSE_API_BASE = 'https://core.mnemoverse.com/api/v1';

// A batch of 500 writes is embedded before it answers, so reads and writes
// share a generous timeout.
const MNEMOVERSE_TIMEOUT_MS = 60_000;

// One attempt per call: error-handlers.ts decides on retries from the ApiError
// core throws (status, body.retryable, retryAfter). Only Retry-After is read.
// The per-minute X-RateLimit-Reset header comes on every response, a refused
// daily quota included, and reading it would turn a wait until 00:00 UTC into
// a wait of a few seconds.
const MNEMOVERSE_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

export type MnemoverseRequest = {
	method: 'GET' | 'POST';
	path: string;
	// unknown: the endpoint's input schema has already validated the body.
	body?: unknown;
	headers?: Record<string, string>;
};

// unknown: callers parse the body with the endpoint's zod output schema.
export async function makeMnemoverseRequest(
	apiKey: string,
	{ method, path, body, headers }: MnemoverseRequest,
): Promise<unknown> {
	if (!apiKey) throw new AuthMissingError('mnemoverse', 'api_key');

	const config: OpenAPIConfig = {
		BASE: MNEMOVERSE_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: MNEMOVERSE_TIMEOUT_MS,
		HEADERS: { Accept: 'application/json', 'X-Api-Key': apiKey },
	};

	const options: ApiRequestOptions = {
		method,
		url: path,
		body,
		headers,
		mediaType: body === undefined ? undefined : 'application/json',
		requireJsonResponse: true,
	};

	// Core's ApiError goes up unchanged: its status, body and retryAfter are
	// what the error handlers read. The API never echoes the key back, and core
	// already redacts the key header's value from the error message.
	return request<unknown>(config, options, {
		rateLimitConfig: MNEMOVERSE_RATE_LIMIT_CONFIG,
	});
}
