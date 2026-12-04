import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export class RenderAPIError extends Error {
	constructor(
		message: string,
		public readonly status?: number,
		public readonly code?: string,
		public readonly retryAfter?: number,
		// unknown: Render's error body, usually { id, message }.
		public readonly body?: unknown,
	) {
		super(message);
		this.name = 'RenderAPIError';
	}
}

const RENDER_API_BASE = 'https://api.render.com';

// A JSON request body: an object for most writes, an array for replace
// operations. unknown: the fields are provider-defined and each operation's
// schema validates them, so no single stricter type fits every body.
export type RenderJsonBody = Record<string, unknown> | unknown[];

export const isRenderJsonBody = (
	// unknown: adapters hand over schema-validated but untyped input; this
	// guard is what narrows it to a JSON body.
	value: unknown,
): value is RenderJsonBody =>
	Array.isArray(value) || (typeof value === 'object' && value !== null);

const RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

export async function makeRenderRequest<T>(
	endpoint: string,
	apiKey: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		// Validated by the operation's schema before it reaches the transport.
		body?: RenderJsonBody;
		// unknown: filter values are schema-validated per operation; core
		// request() serialises strings, numbers, booleans and arrays.
		query?: Record<string, unknown>;
		headers?: Record<string, string>;
		mediaType?: string;
		// multipart/form-data fields; fetch sets the boundary Content-Type.
		formData?: Record<string, string | Blob>;
	} = {},
): Promise<T> {
	const { method = 'GET', body, query, headers, mediaType, formData } = options;

	const config: OpenAPIConfig = {
		BASE: RENDER_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: apiKey,
		HEADERS: {
			...(formData ? {} : { 'Content-Type': 'application/json' }),
			Authorization: `Bearer ${apiKey}`,
			...headers,
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: formData
			? undefined
			: (mediaType ?? 'application/json; charset=utf-8'),
		formData,
		query: method === 'GET' || method === 'DELETE' ? query : undefined,
	};

	try {
		return await request<T>(config, requestOptions, {
			rateLimitConfig: RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) {
			// Core already puts Render's reason after the status word, redacted;
			// the raw body stays on `body`.
			throw new RenderAPIError(
				error.message,
				error.status,
				undefined,
				error.retryAfter,
				error.body,
			);
		}
		throw error;
	}
}
