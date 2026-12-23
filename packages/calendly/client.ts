import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export class CalendlyAPIError extends Error {
	constructor(
		message: string,
		// Kept so core can tell a 401 apart and refresh an OAuth token once.
		public readonly status?: number,
		public readonly retryAfter?: number,
		public readonly code?: string,
	) {
		super(message);
		this.name = 'CalendlyAPIError';
	}
}

const CALENDLY_API_BASE = 'https://api.calendly.com';

export async function makeCalendlyRequest<T>(
	endpoint: string,
	apiKey: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		// Record<string, unknown> to accept any JSON-serializable shape; callers are
		// responsible for passing only API-accepted fields (enforced at the endpoint level)
		body?: Record<string, unknown>;
		query?: Record<string, string | number | boolean | undefined>;
	} = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;

	const config: OpenAPIConfig = {
		BASE: CALENDLY_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: undefined,
		HEADERS: {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${apiKey}`,
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: 'application/json; charset=utf-8',
		query: method === 'GET' || method === 'DELETE' ? query : undefined,
	};

	try {
		const response = await request<T>(config, requestOptions);
		return response;
	} catch (error) {
		// Still an ApiError, so the plugin's error handlers (instanceof ApiError)
		// match and core reads its status to refresh an OAuth token after a 401.
		// Rebuilt only to drop the request body: invitees.create sends the
		// invitee's name and email, which must not ride along in an error that
		// callers may log.
		if (error instanceof ApiError) {
			const { body: _sentBody, ...requestWithoutBody } = error.request;
			throw new ApiError(
				requestWithoutBody,
				{
					url: error.url,
					ok: false,
					status: error.status,
					statusText: error.statusText,
					body: error.body,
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
		if (error instanceof Error) {
			throw new CalendlyAPIError(error.message);
		}
		throw new CalendlyAPIError('Unknown error');
	}
}
