import type {
	ApiRequestOptions,
	BinaryResponse,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { request } from 'corsair/http';

/** A request the plugin refuses before calling Graph, or a document it cannot edit. */
export class WordAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
	) {
		super(message);
		this.name = 'WordAPIError';
	}
}

export const GRAPH_API_BASE = 'https://graph.microsoft.com/v1.0';
export const MICROSOFT_TOKEN_URL =
	'https://login.microsoftonline.com/common/oauth2/v2.0/token';

const RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

export type GraphRequestOptions = {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
	/** JSON, or a file's bytes (a Blob) sent as they are with `contentType`. */
	body?: Record<string, unknown> | Blob;
	query?: Record<string, string | number | boolean | undefined>;
	responseType?: 'binary';
	/** The body's type for a file. Never a JSON type: the request layer JSON-encodes any body sent with one. */
	contentType?: string;
	headers?: Record<string, string>;
};

export async function makeWordRequest<T>(
	endpoint: string,
	token: string,
	options: GraphRequestOptions = {},
): Promise<T> {
	const {
		method = 'GET',
		body,
		query,
		responseType,
		contentType,
		headers,
	} = options;
	const config: OpenAPIConfig = {
		BASE: GRAPH_API_BASE,
		VERSION: '1.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: token,
		HEADERS: { 'Content-Type': 'application/json' },
		// Downloads, PDF conversion and uploads of a 10 MB document outlast core's 20 s default.
		TIMEOUT: 120_000,
	};
	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: contentType ?? 'application/json; charset=utf-8',
		query,
		responseType,
		...(headers ? { headers } : {}),
	};
	return request<T>(config, requestOptions, {
		rateLimitConfig: RATE_LIMIT_CONFIG,
	});
}

export async function downloadBytes(
	endpoint: string,
	token: string,
	query?: Record<string, string>,
): Promise<BinaryResponse> {
	return makeWordRequest<BinaryResponse>(endpoint, token, {
		method: 'GET',
		responseType: 'binary',
		...(query ? { query } : {}),
	});
}
