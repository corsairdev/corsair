import type {
	ApiRequestOptions,
	BinaryResponse,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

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

/**
 * Downloads a file from Graph, reading it as it streams and stopping once it
 * passes `maxBytes`, so a large file or PDF is never held whole in memory
 * first. Graph's redirect to a pre-authenticated link is followed; fetch
 * drops the Authorization header on that cross-origin hop.
 */
export async function downloadCapped(
	endpoint: string,
	token: string,
	maxBytes: number,
	query?: Record<string, string>,
): Promise<BinaryResponse> {
	const url = new URL(`${GRAPH_API_BASE}/${endpoint}`);
	for (const [key, value] of Object.entries(query ?? {}))
		url.searchParams.set(key, value);
	const response = await fetch(url, {
		headers: { Authorization: `Bearer ${token}` },
		redirect: 'follow',
		signal: AbortSignal.timeout(120_000),
	});
	if (!response.ok) {
		const text = await response.text().catch(() => '');
		let body: unknown = text;
		try {
			body = JSON.parse(text);
		} catch {}
		const retryAfter = Number(response.headers.get('retry-after'));
		// The same error core's request() raises, so its 401 renewal and 429 handling still apply.
		throw new ApiError(
			{ method: 'GET', url: endpoint },
			{
				url: url.toString(),
				ok: false,
				status: response.status,
				statusText: response.statusText,
				body,
			},
			`Microsoft Graph answered ${response.status} ${response.statusText}`.trim(),
			Number.isFinite(retryAfter) && retryAfter > 0
				? { retryAfter }
				: undefined,
		);
	}
	const declared = Number(response.headers.get('content-length'));
	const tooLarge = () =>
		new WordAPIError(
			`The file is more than the ${maxBytes} bytes this plugin returns.`,
			'too_large',
		);
	if (Number.isFinite(declared) && declared > maxBytes) {
		await response.body?.cancel();
		throw tooLarge();
	}
	const chunks: Uint8Array[] = [];
	let total = 0;
	const reader = response.body?.getReader();
	while (reader) {
		const { done, value } = await reader.read();
		if (done) break;
		total += value.byteLength;
		if (total > maxBytes) {
			await reader.cancel();
			throw tooLarge();
		}
		chunks.push(value);
	}
	const bytes = new Uint8Array(total);
	let offset = 0;
	for (const chunk of chunks) {
		bytes.set(chunk, offset);
		offset += chunk.byteLength;
	}
	return { bytes, contentType: response.headers.get('content-type') };
}
