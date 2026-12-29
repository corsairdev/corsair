/**
 * Semrush API v4 client.
 * Official docs: https://developer.semrush.com/api/v4/
 * Authentication: Version 4 API key sent as `Authorization: Apikey <API_KEY>`.
 * Rate limit: 10 requests per second and 10 simultaneous requests per account.
 */
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const SEMRUSH_API_BASE = 'https://api.semrush.com/apis/v4';
export const SEMRUSH_PROJECTS_API_BASE = `${SEMRUSH_API_BASE}/projects/v1`;

export type SemrushHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type SemrushQueryPrimitive = string | number | boolean;
export type SemrushQueryValue =
	| SemrushQueryPrimitive
	| readonly string[]
	| undefined;
export type SemrushQueryParams = Record<string, SemrushQueryValue>;

export class SemrushAPIError extends Error {
	public readonly method?: SemrushHttpMethod;

	constructor(
		message: string,
		options?: { cause?: Error; method?: SemrushHttpMethod },
	) {
		super(message, options?.cause ? { cause: options.cause } : undefined);
		this.name = 'SemrushAPIError';
		this.method = options?.method;
	}
}

export type SemrushRequestOptions = {
	base?: string;
	method?: SemrushHttpMethod;
	// JSON body; some v4 DELETE routes (Position Tracking keywords/competitors/tags,
	// GBP posts) take one too.
	body?: Record<string, unknown>;
	query?: SemrushQueryParams;
};

// corsair/http retries 429 responses on its own. Reads may be replayed safely,
// but writes (POST/PATCH/DELETE) must never be replayed by the transport.
const READ_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

const WRITE_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

function config(apiKey: string, base: string): OpenAPIConfig {
	// TOKEN is intentionally omitted: corsair/http overwrites Authorization with
	// `Bearer <TOKEN>` whenever TOKEN is non-empty, whereas Semrush v4 requires
	// `Authorization: Apikey <API_KEY>`.
	return {
		BASE: base,
		VERSION: '4',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Apikey ${apiKey}`,
		},
	};
}

/**
 * Semrush v4 array query parameters (such as `fields`, `urls`, and
 * `change_types`) are serialized as comma-separated values rather than repeated keys.
 */
export function serializeSemrushQuery(
	query: SemrushQueryParams | undefined,
): Record<string, SemrushQueryPrimitive> | undefined {
	if (!query) return undefined;
	const serialized: Record<string, SemrushQueryPrimitive> = {};
	for (const [key, value] of Object.entries(query)) {
		if (value === undefined) continue;
		if (
			typeof value === 'string' ||
			typeof value === 'number' ||
			typeof value === 'boolean'
		) {
			serialized[key] = value;
			continue;
		}
		if (value.length > 0) {
			serialized[key] = value.join(',');
		}
	}
	return Object.keys(serialized).length > 0 ? serialized : undefined;
}

// Semrush answers a bare "403 Forbidden" when the key is valid but its plan has
// no access to the area (seen live on a trial key: SEO, Projects, Position
// Tracking, Site Audit, Traffic & Market and Enterprise all 403 while Local and
// Map Rank Tracker answer). Say what each area needs.
export const SEMRUSH_FORBIDDEN_HINT =
	'Semrush refused this request for the key. A common cause is a plan without access to this API area: SEO, Projects, Position Tracking and Site Audit need API units (Business plan); Traffic & Market needs the Traffic & Market API add-on; Local needs a Semrush Local subscription; Enterprise needs an Enterprise workspace. If the plan has access, the account may lack permission for this specific project, location or resource.';

// Strip request query/body/URL query-string before rethrowing ApiError so
// caller inputs are never leaked through error snapshots while keeping status,
// provider error body, message, and rate-limit headers intact.
function withoutRequestData(error: ApiError, base: string): ApiError {
	const url = new URL(error.url, base);
	url.search = '';
	const rebuilt = new ApiError(
		{
			...error.request,
			url: error.request.url.split('?')[0] ?? error.request.url,
			body: undefined,
			formData: undefined,
			query: undefined,
		},
		{
			url: url.toString(),
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: error.body,
		},
		error.status === 403
			? `${error.message}. ${SEMRUSH_FORBIDDEN_HINT}`
			: error.message,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
	if (error.stack) rebuilt.stack = error.stack;
	return rebuilt;
}

export async function makeSemrushRequest<T>(
	endpoint: string,
	apiKey: string,
	options: SemrushRequestOptions = {},
): Promise<T> {
	const base = options.base ?? SEMRUSH_PROJECTS_API_BASE;
	const method = options.method ?? 'GET';
	const normalizedKey = apiKey.trim();
	if (!normalizedKey) {
		throw new SemrushAPIError('Semrush API key is required', { method });
	}
	// Reject whitespace/control chars before new Headers() throws an unredacted
	// TypeError that echoes the header value.
	if (/[\s\x00-\x1f\x7f]/.test(normalizedKey)) {
		throw new SemrushAPIError(
			'Semrush API key contains whitespace or control characters',
			{ method },
		);
	}

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body: method === 'GET' ? undefined : options.body,
		// Writes take query parameters too (update_mask, validate_only, project_id).
		query: serializeSemrushQuery(options.query),
		mediaType:
			options.body === undefined
				? undefined
				: 'application/json; charset=utf-8',
	};

	try {
		return await request<T>(config(normalizedKey, base), requestOptions, {
			rateLimitConfig:
				method === 'GET' ? READ_RATE_LIMIT_CONFIG : WRITE_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) throw withoutRequestData(error, base);
		if (error instanceof Error) {
			throw new SemrushAPIError(error.message, {
				cause: error,
				method,
			});
		}
		throw new SemrushAPIError('Unknown Semrush API error', { method });
	}
}
