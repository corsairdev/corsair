import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { request } from 'corsair/http';

export class OnedriveAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
	) {
		super(message);
		this.name = 'OnedriveAPIError';
	}
}

const ONEDRIVE_API_BASE = 'https://graph.microsoft.com/v1.0';

const ONEDRIVE_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'Retry-After',
	},
};

/**
 * Most a file sent in one request carries (items.updateContent, files.upload): Graph's simple upload. A larger file
 * needs an upload session.
 */
export const UPLOAD_MAX_BYTES = 25 * 1024 * 1024;

export async function makeOnedriveRequest<T>(
	endpoint: string,
	token: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		/** JSON, or a file's own content (text or a Blob) sent as it is with `contentType`. */
		body?: Record<string, unknown> | string | Blob;
		query?: Record<string, string | number | boolean | undefined>;
		/** Return the body as bytes (`BinaryResponse`) instead of decoding it as text. */
		responseType?: 'binary';
		/**
		 * The body's type, for a file's content. Never a JSON type: the request layer JSON-encodes any body sent with
		 * one, which is how a text file used to be saved as {"content":"..."} and an upload as {}.
		 */
		contentType?: string;
		/** Request headers, like If-Match: Graph reads conditions from headers, not the query. */
		headers?: Record<string, string>;
	} = {},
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
		BASE: ONEDRIVE_API_BASE,
		VERSION: '1.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: token,
		HEADERS: {
			'Content-Type': 'application/json',
		},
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

	const response = await request<T>(config, requestOptions, {
		rateLimitConfig: ONEDRIVE_RATE_LIMIT_CONFIG,
	});

	return response;
}
