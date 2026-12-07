import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { z } from 'zod';
import type { PlacekeyQuery } from './endpoints/types';

export const PLACEKEY_API_BASE = 'https://api.placekey.io';

// A 429 is either the short burst limit (5,000 queries per 5 s) or the rolling
// 24-hour lookup quota (10,000 on Free), and the answer does not say which.
// Waiting out a quota could take hours, so 429s are not retried; the error
// carries retryAfter (RateLimit-Reset, in seconds) for the caller.
const NO_RETRY: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'ratelimit-reset' },
};

function config(apiKey: string): OpenAPIConfig {
	return {
		BASE: PLACEKEY_API_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: { Accept: 'application/json', apikey: apiKey },
	};
}

/** The error text Placekey sent: {message} on 401, {title, detail} on 400. */
function detailOf(body: unknown): string {
	if (typeof body === 'string') {
		return body.trimStart().startsWith('<') ? '' : body.trim();
	}
	if (!body || typeof body !== 'object') return '';
	const b = body as Record<string, unknown>;
	const parts = [b.message, b.title, b.detail, b.error].filter(
		(part): part is string => typeof part === 'string' && part.length > 0,
	);
	return [...new Set(parts)].join(': ');
}

/**
 * Rebuilds core's ApiError without the request (its body holds the queried
 * addresses) and with the key removed from the text.
 */
function sanitizeError(error: ApiError, path: string, key: string): ApiError {
	const raw = detailOf(error.body);
	const detail = (key ? raw.split(key).join('[api key]') : raw).slice(0, 300);
	const url = `${PLACEKEY_API_BASE}${path}`;
	return new ApiError(
		{ method: 'POST', url },
		{
			url,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: detail || undefined,
		},
		`Placekey request failed (HTTP ${error.status})${detail ? `: ${detail}` : ''}`,
		{ retryAfter: error.retryAfter },
	);
}

export async function placekeyRequest<Output>(
	apiKey: string | undefined,
	path: '/v1/placekey' | '/v1/placekeys',
	body: Record<string, unknown>,
	output: z.ZodType<Output>,
): Promise<Output> {
	const key = apiKey ?? '';
	const options: ApiRequestOptions = {
		method: 'POST',
		url: path,
		body,
		mediaType: 'application/json',
	};
	let response: unknown;
	try {
		response = await request<unknown>(config(key), options, {
			rateLimitConfig: NO_RETRY,
		});
	} catch (error) {
		if (error instanceof ApiError) throw sanitizeError(error, path, key);
		throw error;
	}
	const parsed = output.safeParse(response);
	if (!parsed.success) {
		const where = parsed.error.issues
			.slice(0, 3)
			.map((issue) => `${issue.path.join('.') || '(root)'}: ${issue.message}`)
			.join('; ');
		throw new Error(`Placekey returned an unexpected response (${where})`);
	}
	return parsed.data;
}

/** Turns the camelCase query into the snake_case body Placekey expects. */
export function toApiQuery(query: PlacekeyQuery): Record<string, unknown> {
	const out: Record<string, unknown> = {};
	const set = (name: string, value: unknown) => {
		if (value !== undefined) out[name] = value;
	};
	set('query_id', query.queryId);
	set('location_name', query.locationName);
	set('street_address', query.streetAddress);
	set('city', query.city);
	set('region', query.region);
	set('postal_code', query.postalCode);
	set('iso_country_code', query.isoCountryCode?.toUpperCase());
	set('latitude', query.latitude);
	set('longitude', query.longitude);
	const m = query.placeMetadata;
	if (m) {
		const meta: Record<string, string> = {};
		if (m.phoneNumber) meta.phone_number = m.phoneNumber;
		if (m.naicsCode) meta.naics_code = m.naicsCode;
		if (m.website) meta.website = m.website;
		if (m.mccCode) meta.mcc_code = m.mccCode;
		if (m.storeId) meta.store_id = m.storeId;
		if (Object.keys(meta).length) out.place_metadata = meta;
	}
	return out;
}

export function withOptions(
	body: Record<string, unknown>,
	fields: readonly string[] | undefined,
) {
	return fields?.length ? { ...body, options: { fields: [...fields] } } : body;
}
