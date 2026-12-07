import type { OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const ODDS_API_BASE = 'https://api.the-odds-api.com';

const CONFIG: OpenAPIConfig = {
	BASE: ODDS_API_BASE,
	VERSION: '4',
	WITH_CREDENTIALS: false,
	CREDENTIALS: 'omit',
	HEADERS: { Accept: 'application/json' },
};

/** One path value: a sport key or event id, never a path of its own. */
export function segment(value: string): string {
	if (!value || value.includes('/') || value === '.' || value === '..') {
		throw new Error('Invalid sport key or event id');
	}
	return encodeURIComponent(value);
}

/**
 * One GET through core's transport, which retries a 429 (The Odds API's
 * per-second limit) three times honouring Retry-After and throws `ApiError`
 * with the status. The key is the `apiKey` query value; core redacts
 * `apiKey` from the URL and query it keeps on `ApiError`.
 */
export async function oddsRequest(
	apiKey: string | undefined,
	path: string,
	query: Record<string, string | number | boolean> = {},
): Promise<unknown> {
	try {
		return await request<unknown>(CONFIG, {
			method: 'GET',
			url: path,
			query: { ...query, apiKey: apiKey ?? '' },
		});
	} catch (error) {
		throw error instanceof ApiError ? withReason(error) : error;
	}
}

/**
 * Core's message is the bare status text ("Unauthorized"). The Odds API's
 * body says why (`{ message, error_code }`: OUT_OF_USAGE_CREDITS,
 * HISTORICAL_UNAVAILABLE_ON_FREE_USAGE_PLAN, INVALID_MARKET...), so the
 * error is rebuilt with that reason. Status, rate-limit fields, the
 * (already redacted) request and the body are kept as they were.
 */
export function withReason(error: ApiError): ApiError {
	const body: unknown = error.body;
	const fields =
		body && typeof body === 'object' && !Array.isArray(body)
			? (body as Record<string, unknown>)
			: {};
	const reason = [fields.message, fields.error_code]
		.filter((part): part is string => typeof part === 'string' && !!part)
		.join(' ');
	if (!reason) return error;
	return new ApiError(
		error.request,
		{
			url: error.url,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: error.body,
		},
		`The Odds API ${error.status}: ${reason.slice(0, 300)}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}
