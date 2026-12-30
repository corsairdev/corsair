import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const MURAL_API_BASE = 'https://app.mural.co/api/public/v1';
export const MURAL_REQUEST_TIMEOUT_MS = 20_000;

type MuralRequestOptions = {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
	body?: object;
	query?: object;
	/** The access-info route is documented without OAuth and must not send a token. */
	anonymous?: boolean;
};

function sanitizeApiError(error: ApiError): ApiError {
	const safeRequest: ApiRequestOptions = {
		method: error.request.method,
		url: '/mural-api/[redacted]',
	};
	return new ApiError(
		safeRequest,
		{
			url: `${MURAL_API_BASE}/[redacted]`,
			ok: false,
			status: error.status,
			statusText: '',
			body: undefined,
		},
		`Mural API request failed (${error.status})`,
		{
			...(error.retryAfter !== undefined
				? { retryAfter: error.retryAfter }
				: {}),
			...(error.rateLimitReset !== undefined
				? { rateLimitReset: error.rateLimitReset }
				: {}),
			...(error.rateLimitRemaining !== undefined
				? { rateLimitRemaining: error.rateLimitRemaining }
				: {}),
			...(error.rateLimitLimit !== undefined
				? { rateLimitLimit: error.rateLimitLimit }
				: {}),
		},
	);
}

export async function makeMuralRequest<T>(
	endpoint: string,
	accessToken: string,
	options: MuralRequestOptions = {},
): Promise<T> {
	const { method = 'GET', body, query, anonymous = false } = options;
	if (!anonymous && accessToken.length === 0) {
		throw new AuthMissingError('mural', 'oauth_2');
	}

	const config: OpenAPIConfig = {
		BASE: MURAL_API_BASE,
		VERSION: 'v1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: MURAL_REQUEST_TIMEOUT_MS,
		TOKEN: anonymous ? undefined : accessToken,
		HEADERS: { Accept: 'application/json' },
	};
	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: 'application/json; charset=utf-8',
		query:
			method === 'GET' || method === 'DELETE'
				? query
					? Object.fromEntries(Object.entries(query))
					: undefined
				: undefined,
	};

	try {
		return await request<T>(config, requestOptions);
	} catch (error: unknown) {
		// unknown because the shared transport may reject with ApiError or a platform error.
		if (error instanceof ApiError) throw sanitizeApiError(error);
		if (error instanceof Error) {
			if (error.name === 'AbortError' || error.name === 'TimeoutError') {
				throw new Error('Mural API request timed out');
			}
			if (/fetch failed|network|econnreset|enotfound/i.test(error.message))
				throw new Error('Mural network request failed');
			throw new Error(
				'Mural API request failed before an HTTP response was received',
			);
		}
		throw new Error(
			'Mural API request failed before an HTTP response was received',
		);
	}
}
