import { createHash } from 'node:crypto';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { z } from 'zod';

export const MAILBLUSTER_API_BASE = 'https://api.mailbluster.com';

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';

function config(apiKey: string): OpenAPIConfig {
	return {
		BASE: MAILBLUSTER_API_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		// MailBluster takes the bare key in Authorization, with no scheme.
		HEADERS: { Accept: 'application/json', Authorization: apiKey },
	};
}

/**
 * MailBluster keys a lead by the MD5 hash of its email. It matches the
 * address as typed, so the hash is taken of the trimmed, lower-cased email
 * (MailBluster stores addresses lower-cased).
 */
export function leadHash(email: string): string {
	return createHash('md5').update(email.trim().toLowerCase()).digest('hex');
}

/**
 * Rebuilds core's ApiError without the request body (lead and customer
 * emails), the response body, or the concrete URL (a lead's URL holds its
 * email hash). The message core built is kept: it is the provider's reason
 * ("Lead not found", "The API key is invalid") with emails and keys redacted.
 */
function sanitize(error: ApiError, method: Method, route: string): ApiError {
	const url = `${MAILBLUSTER_API_BASE}${route}`;
	return new ApiError(
		{ method, url },
		{
			url,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: undefined,
		},
		error.message,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

export type CallOptions = {
	method: Method;
	/** Concrete path, e.g. /api/products/101. */
	path: string;
	/** Path template used in errors, e.g. /api/products/{product_id}. */
	route: string;
	query?: Record<string, string | number | undefined>;
	body?: Record<string, unknown>;
};

export async function mailblusterRequest<Output>(
	apiKey: string | undefined,
	call: CallOptions,
	output: z.ZodType<Output>,
): Promise<Output> {
	const query: Record<string, string | number> = {};
	for (const [name, value] of Object.entries(call.query ?? {})) {
		if (value !== undefined) query[name] = value;
	}
	const options: ApiRequestOptions = {
		method: call.method,
		url: call.path,
		...(Object.keys(query).length ? { query } : {}),
		...(call.body ? { body: call.body, mediaType: 'application/json' } : {}),
	};
	let response: unknown;
	try {
		// Core retries a 429 (10 requests/s, 100/min) after Retry-After; other
		// failures are not retried.
		response = await request<unknown>(config(apiKey ?? ''), options);
	} catch (error) {
		if (error instanceof ApiError)
			throw sanitize(error, call.method, call.route);
		throw error;
	}
	const parsed = output.safeParse(response);
	if (!parsed.success) {
		const where = parsed.error.issues
			.slice(0, 3)
			.map((issue) => `${issue.path.join('.') || '(root)'}: ${issue.message}`)
			.join('; ');
		throw new Error(
			`MailBluster returned an unexpected response to ${call.method} ${call.route} (${where})`,
		);
	}
	return parsed.data;
}

/** Drops undefined values so optional inputs are not sent as null. */
export function compact(
	input: Record<string, unknown>,
): Record<string, unknown> {
	const out: Record<string, unknown> = {};
	for (const [name, value] of Object.entries(input)) {
		if (value !== undefined) out[name] = value;
	}
	return out;
}
