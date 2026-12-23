import type { ApiRequestOptions } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { z } from 'zod';

type ProviderErrorBody = {
	error?: string;
	retryable?: boolean;
	operation_id?: string;
	fields_unknown?: string[];
	quoted_usd?: string;
	max_cost_usd?: string;
	limit_that_fits?: number;
};

const FIELD_ID = /^[a-z][a-z0-9_]{0,63}$/;
const DECIMAL = /^\d+(?:\.\d+)?$/;
function decimal(value: unknown): string | undefined {
	const text = typeof value === 'number' ? String(value) : value;
	return typeof text === 'string' && DECIMAL.test(text) ? text : undefined;
}

function readErrorBody(body: unknown): ProviderErrorBody {
	if (!body || typeof body !== 'object') return {};
	const detail = (body as { detail?: unknown }).detail;
	if (!detail || typeof detail !== 'object' || Array.isArray(detail)) {
		// FastAPI validation errors put a list under detail.
		return Array.isArray(detail) ? { error: 'validation_error' } : {};
	}
	const value = detail as Record<string, unknown>;
	return {
		error: typeof value.error === 'string' ? value.error : undefined,
		retryable:
			typeof value.retryable === 'boolean' ? value.retryable : undefined,
		operation_id:
			typeof value.operation_id === 'string' ? value.operation_id : undefined,
		// Only names shaped like Mireye field ids; anything else the caller sent
		// by mistake (an email, an address) is not repeated.
		fields_unknown: Array.isArray(value.fields_unknown)
			? value.fields_unknown.filter(
					(f): f is string => typeof f === 'string' && FIELD_ID.test(f),
				)
			: undefined,
		// 402 max_cost_too_low carries the price, so the caller can raise the cap.
		quoted_usd: decimal(value.quoted_usd),
		max_cost_usd: decimal(value.max_cost_usd),
		limit_that_fits:
			typeof value.limit_that_fits === 'number'
				? value.limit_that_fits
				: undefined,
	};
}

/**
 * Rebuilds core's ApiError with Mireye's error code and recovery fields only.
 * Mireye's messages can repeat the request's coordinates or address
 * ("received lat=…, lng=…"), so the message text is dropped. Status and
 * retryAfter are kept so core's 429 handling still works.
 */
function sanitizeError(error: ApiError, options: ApiRequestOptions): ApiError {
	const body = readErrorBody(error.body);
	const code = body.error ? ` ${body.error}` : '';
	return new ApiError(
		{ method: options.method, url: options.url },
		{
			url: options.url,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body,
		},
		`Mireye request failed (HTTP ${error.status}${code})`,
		{ retryAfter: error.retryAfter },
	);
}

export async function requestMireye<Output>(
	key: string,
	options: ApiRequestOptions,
	output: z.ZodType<Output>,
	timeout = 30_000,
): Promise<Output> {
	let response: unknown;
	try {
		response = await request<unknown>(
			{
				BASE: 'https://api.mireye.com',
				VERSION: '1',
				WITH_CREDENTIALS: false,
				CREDENTIALS: 'omit',
				ENCODE_PATH: encodeURIComponent,
				TIMEOUT: timeout,
				HEADERS: {
					Accept: 'application/json',
					...(key ? { 'x-api-key': key } : {}),
				},
			},
			options,
		);
	} catch (error) {
		if (error instanceof ApiError) throw sanitizeError(error, options);
		throw error;
	}
	const parsed = output.safeParse(response);
	if (!parsed.success) {
		throw new Error(
			`Mireye returned an unexpected response for ${options.method} ${options.url}`,
		);
	}
	return parsed.data;
}
