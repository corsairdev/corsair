import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { RestliQuery } from './restli';
import { buildRestliQueryString } from './restli';

export class LinkedInAPIError extends Error {
	constructor(
		message: string,
		public readonly status?: number,
		public readonly code?: string,
		// Retry-After from the wrapped ApiError (ms), so the rate-limit
		// error handler can honor LinkedIn's requested backoff.
		public readonly retryAfter?: number,
	) {
		super(message);
		this.name = 'LinkedInAPIError';
	}
}

const LINKEDIN_API_BASE = 'https://api.linkedin.com';

// LinkedIn-Version for the versioned /rest APIs (YYYYMM). LinkedIn supports
// each version for at least a year and rejects calls on a sunset version, so
// bump this when a new version ships. 202611 is supported until 2027-11-16.
export const LINKEDIN_API_VERSION = '202611';

export type LinkedInRequestOptions = {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
	body?: Record<string, unknown>;
	// Serialized by buildRestliQueryString: plain values are percent-encoded,
	// Rest.li expressions (restli(), restliList()) are sent as they are.
	query?: RestliQuery;
	// Extra request headers for one call, e.g. X-RestLi-Method: FINDER.
	headers?: Record<string, string>;
	// Return this response header instead of the body on success. LinkedIn
	// puts the id of a created entity in x-restli-id and sends no body.
	responseHeader?: string;
};

// Well above any real LinkedIn REST path; bounds the string handed to the
// shared URL-template parser so pathological inputs cannot degrade it.
const MAX_ENDPOINT_LENGTH = 2048;
// Rest.li finders put whole objects in the query (targeting criteria, date
// ranges), so the full URL gets a looser bound than the path.
const MAX_URL_LENGTH = 16384;

export async function makeLinkedInRequest<T>(
	endpoint: string,
	accessToken: string,
	options: LinkedInRequestOptions = {},
): Promise<T> {
	if (endpoint.length > MAX_ENDPOINT_LENGTH) {
		throw new LinkedInAPIError(
			`LinkedIn endpoint exceeds ${MAX_ENDPOINT_LENGTH} characters`,
		);
	}
	const { method = 'GET', body, query, headers, responseHeader } = options;

	// The query is built here rather than by core: Rest.li 2.0 values such as
	// timeIntervals=(timeRange:(start:1,end:2),timeGranularityType:DAY) must
	// keep their ( : , characters, which core's serializer would encode.
	const url = `${endpoint}${buildRestliQueryString(query)}`;
	if (url.length > MAX_URL_LENGTH) {
		throw new LinkedInAPIError(
			`LinkedIn request URL exceeds ${MAX_URL_LENGTH} characters`,
		);
	}

	const requestHeaders: Record<string, string> = {
		'Content-Type': 'application/json',
		Authorization: `Bearer ${accessToken}`,
		// Rest.li 2.0 is what the /rest APIs and /v2/people document.
		'X-Restli-Protocol-Version': '2.0.0',
	};
	// Only the versioned /rest APIs take LinkedIn-Version; /v2/userinfo
	// (OpenID Connect) and /v2/people document no version header.
	if (endpoint.startsWith('/rest/')) {
		requestHeaders['LinkedIn-Version'] = LINKEDIN_API_VERSION;
	}

	const config: OpenAPIConfig = {
		BASE: LINKEDIN_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: accessToken,
		HEADERS: requestHeaders,
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: 'application/json; charset=utf-8',
		headers,
		responseHeader,
	};

	try {
		return await request<T>(config, requestOptions);
	} catch (error) {
		if (error instanceof ApiError) {
			throw new LinkedInAPIError(
				error.message,
				error.status,
				undefined,
				error.retryAfter,
			);
		}
		if (error instanceof Error) {
			throw new LinkedInAPIError(error.message);
		}
		throw new LinkedInAPIError('Unknown LinkedIn API error');
	}
}

function isUnauthorizedError(error: unknown): boolean {
	if (error instanceof LinkedInAPIError) {
		return error.status === 401;
	}
	if (error instanceof ApiError) {
		return error.status === 401;
	}
	return false;
}

export type LinkedInRequestContext = {
	key: string;
	_refreshAuth?: () => Promise<string>;
};

/**
 * Wrapper around makeLinkedInRequest that retries once on 401 by force-refreshing
 * the access token. Handles tokens that are rejected by LinkedIn even though the
 * stored expiry has not passed yet (revoked, rotated server-side, clock skew).
 */
export async function makeAuthenticatedLinkedInRequest<T>(
	endpoint: string,
	ctx: LinkedInRequestContext,
	options: LinkedInRequestOptions = {},
): Promise<T> {
	try {
		return await makeLinkedInRequest<T>(endpoint, ctx.key, options);
	} catch (error) {
		if (isUnauthorizedError(error) && ctx._refreshAuth) {
			const freshToken = await ctx._refreshAuth();
			return await makeLinkedInRequest<T>(endpoint, freshToken, options);
		}
		throw error;
	}
}
