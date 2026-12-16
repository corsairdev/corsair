import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export type NeonMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export class NeonAPIError extends Error {
	constructor(
		message: string,
		public readonly status?: number,
		public readonly code?: string,
		public readonly retryAfter?: number,
	) {
		super(message);
		this.name = 'NeonAPIError';
	}
}

export const NEON_API_BASE = 'https://console.neon.tech/api/v2';

export type NeonRequestOptions = {
	method?: NeonMethod;
	// JSON bodies and query values differ per operation; the caller has
	// validated them against Neon's description already.
	body?: unknown;
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	// multipart fields (the function deployment upload)
	formData?: Record<string, unknown>;
	// `binary` for a storage object download: resolves with its bytes
	responseType?: 'binary';
};

/** Neon's error body: `{ code, message }`. */
function neonErrorDetails(body: unknown): { code?: string; message?: string } {
	if (typeof body !== 'object' || body === null) return {};
	const { code, message } = body as { code?: unknown; message?: unknown };
	return {
		code: typeof code === 'string' ? code : undefined,
		message: typeof message === 'string' ? message : undefined,
	};
}

export async function makeNeonRequest<T>(
	endpoint: string,
	apiKey: string,
	options: NeonRequestOptions = {},
): Promise<T> {
	const {
		method = 'GET',
		body,
		query,
		headers,
		formData,
		responseType,
	} = options;

	const config: OpenAPIConfig = {
		// Always Neon's own API: the key is a bearer token and must not go anywhere else.
		BASE: NEON_API_BASE,
		VERSION: '2.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		// TOKEN is the single source of auth: corsair/http builds the
		// `Authorization: Bearer` header from it on every request
		TOKEN: apiKey,
		HEADERS: {
			Accept: 'application/json',
			...headers,
		},
	};

	const hasBody = !['GET', 'HEAD', 'OPTIONS'].includes(method);
	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		query,
		...(responseType ? { responseType } : {}),
		...(formData
			? // No Content-Type here: fetch writes the multipart boundary.
				{ formData }
			: hasBody && body !== undefined
				? { body, mediaType: 'application/json' }
				: {}),
	};

	try {
		return await request<T>(config, requestOptions);
	} catch (error) {
		if (error instanceof ApiError) {
			// Core's message already carries Neon's reason, redacted; the raw
			// body is not added back to it. Only Neon's error code is read.
			const { code } = neonErrorDetails(error.body);
			throw new NeonAPIError(
				`${error.message} (HTTP ${error.status}${code ? `, ${code}` : ''})`,
				error.status,
				code,
				error.retryAfter,
			);
		}
		throw error;
	}
}
