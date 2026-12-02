import type { ApiRequestOptions, RateLimitConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { z } from 'zod';

export const MX_API_BASE = 'https://api.mxtoolbox.com';

// Every MXToolbox 429 is the daily quota ("API limit exceeded"), which resets
// at 00:00 UTC, so a retry can't succeed (PLUGIN_PR_RULES R8).
const NO_QUOTA_RETRIES: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

/**
 * MXToolbox answers errors with a bare JSON string, e.g. "Command is not
 * allowed - arin", and one of them repeats the API key ("The AlertGroup for
 * ApiKey <key> could not be loaded."). Unknown routes get an HTML page.
 * Rebuild core's ApiError with that text (key removed, HTML dropped), keeping
 * status and retryAfter so core's 429 handling still works.
 */
function sanitizeError(
	error: ApiError,
	options: ApiRequestOptions,
	key: string,
): ApiError {
	const path = options.url.split('?')[0] ?? '';
	let detail =
		typeof error.body === 'string' && !error.body.trimStart().startsWith('<')
			? error.body.trim().slice(0, 300)
			: '';
	if (key) detail = detail.split(key).join('[api key]');
	return new ApiError(
		{ method: options.method, url: path },
		{
			url: path,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: detail || undefined,
		},
		`MXToolbox request failed (HTTP ${error.status})${detail ? `: ${detail}` : ''}`,
		{ retryAfter: error.retryAfter },
	);
}

export async function mxRequest<Output>(
	key: string,
	url: string,
	query: Record<string, string | undefined>,
	output: z.ZodType<Output>,
): Promise<Output> {
	const options: ApiRequestOptions = {
		method: 'GET',
		url,
		query: Object.fromEntries(
			Object.entries(query).filter(([, value]) => value !== undefined),
		),
	};
	let response: unknown;
	try {
		response = await request<unknown>(
			{
				BASE: MX_API_BASE,
				VERSION: '1',
				WITH_CREDENTIALS: false,
				CREDENTIALS: 'omit',
				TIMEOUT: 60_000,
				HEADERS: {
					Accept: 'application/json',
					...(key ? { Authorization: key } : {}),
				},
			},
			options,
			{ rateLimitConfig: NO_QUOTA_RETRIES },
		);
	} catch (error) {
		if (error instanceof ApiError) throw sanitizeError(error, options, key);
		throw error;
	}
	const parsed = output.safeParse(response);
	if (!parsed.success) {
		throw new Error(`MXToolbox returned an unexpected response for ${url}`);
	}
	return parsed.data;
}

/** Path segment for an id the caller passes (monitor UIDs). */
export function segment(value: string): string {
	if (!value || value.includes('/') || value === '.' || value === '..') {
		throw new Error('Invalid path segment');
	}
	return encodeURIComponent(value);
}
