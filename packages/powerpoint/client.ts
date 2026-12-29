import type {
	ApiRequestOptions,
	BinaryResponse,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/** A request the plugin refuses before calling Graph, or a presentation it cannot edit. */
export class PowerPointAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
	) {
		super(message);
		this.name = 'PowerPointAPIError';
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
	// unknown: a JSON body's values are whatever each Graph call takes; this layer only sends them.
	body?: Record<string, unknown> | Blob;
	query?: Record<string, string | number | boolean | undefined>;
	responseType?: 'binary';
	/** The body's type for a file. Never a JSON type: the request layer JSON-encodes any body sent with one. */
	contentType?: string;
	headers?: Record<string, string>;
};

/**
 * Graph signs in work accounts that have no OneDrive, then refuses every file
 * call in words only an admin would know. Said here as what is wrong and what
 * to do. Short, because Hub shows the first 200 characters.
 */
const NO_ONEDRIVE = [
	{
		status: 400,
		says: /does not have a SPO license/i,
		message:
			'This work account has no OneDrive, so PowerPoint has nowhere to keep files. Ask the Microsoft 365 admin for a OneDrive licence, or connect a personal Microsoft account.',
	},
	{
		status: 404,
		says: /mysite not found/i,
		message:
			'This OneDrive is not set up yet. Open OneDrive in a browser once with this Microsoft account and try again. If it does not open, ask the Microsoft 365 admin for a OneDrive licence.',
	},
] as const;

/** Graph's `{ error: { code, message } }`, as far as the body has one. */
// unknown: whatever Graph, or a proxy in front of it, answered with.
function graphError(body: unknown): { message?: unknown } {
	const error =
		typeof body === 'object' && body !== null && 'error' in body
			? body.error
			: undefined;
	return typeof error === 'object' && error !== null ? error : {};
}

/**
 * Graph's error with a message that says what to do. Its status, code and
 * request id stay, for whoever has to trace it. The message goes in the body
 * too, because core reads the reason people see from there. `cause` has
 * Graph's own words. Neither has the deck that was being saved.
 */
export function reworded(error: ApiError, message: string): ApiError {
	const { body: _deck, ...sent } = error.request;
	// unknown: whatever Graph, or a proxy in front of it, answered with.
	const again = (body: unknown, says: string) =>
		new ApiError(
			sent,
			{
				url: error.url,
				ok: false,
				status: error.status,
				statusText: error.statusText,
				body,
			},
			says,
		);
	const plain = again(
		{ ...error.body, error: { ...graphError(error.body), message } },
		message,
	);
	plain.cause = again(error.body, error.message);
	return plain;
}

/** The same error in plain words when the account has no OneDrive, and unchanged otherwise. */
// unknown: it takes what a catch clause caught, which can be any value, and hands it back.
function explained(error: unknown): unknown {
	if (!(error instanceof ApiError)) return error;
	const { message } = graphError(error.body);
	const known = NO_ONEDRIVE.find(
		({ status, says }) =>
			error.status === status &&
			typeof message === 'string' &&
			says.test(message),
	);
	if (!known) return error;
	return reworded(error, known.message);
}

export async function makePowerPointRequest<T>(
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
		// Downloads, PDF conversion and uploads of a 25 MB deck outlast core's 20 s default.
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
	try {
		return await request<T>(config, requestOptions, {
			rateLimitConfig: RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		throw explained(error);
	}
}

/** Retry-After as milliseconds, the way core reads it: seconds, or an HTTP date. */
export function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value)) {
		const delay = Number(value) * 1000;
		return Number.isSafeInteger(delay) ? delay : undefined;
	}
	// All three HTTP date formats start with a weekday; asctime omits the zone.
	if (!/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)/.test(value)) return undefined;
	const at = Date.parse(value.includes(',') ? value : `${value} GMT`);
	return Number.isFinite(at) ? Math.max(0, at - Date.now()) : undefined;
}

/** Most of an error body kept: Graph's are small JSON, and nothing bounds a bad one. */
const ERROR_BODY_MAX_BYTES = 64 * 1024;
/** Like core's request(): a 429 is retried three times, waiting as Retry-After says. */
const MAX_429_RETRIES = 3;
const MAX_RETRY_WAIT_MS = 30_000;

/** A response body read in chunks, stopping at `maxBytes`. Returns null once it is over. */
async function readUpTo(
	response: Response,
	maxBytes: number,
): Promise<Uint8Array | null> {
	const chunks: Uint8Array[] = [];
	let total = 0;
	const reader = response.body?.getReader();
	while (reader) {
		const { done, value } = await reader.read();
		if (done) break;
		total += value.byteLength;
		if (total > maxBytes) {
			await reader.cancel();
			return null;
		}
		chunks.push(value);
	}
	const bytes = new Uint8Array(total);
	let offset = 0;
	for (const chunk of chunks) {
		bytes.set(chunk, offset);
		offset += chunk.byteLength;
	}
	return bytes;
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
	let response: Response;
	for (let attempt = 0; ; attempt += 1) {
		response = await fetch(url, {
			headers: { Authorization: `Bearer ${token}` },
			redirect: 'follow',
			signal: AbortSignal.timeout(120_000),
		});
		if (response.status !== 429 || attempt >= MAX_429_RETRIES) break;
		// A GET changes nothing, so a refused one is safe to send again.
		const wait =
			retryAfterMs(response.headers.get('retry-after')) ?? 1000 * 2 ** attempt;
		// A longer wait than we hold a call open for: hand the 429 and its
		// Retry-After back instead of retrying before the server is ready.
		if (wait > MAX_RETRY_WAIT_MS) break;
		await response.body?.cancel();
		await new Promise((resolve) => setTimeout(resolve, wait));
	}
	if (!response.ok) {
		const raw = await readUpTo(response, ERROR_BODY_MAX_BYTES).catch(
			() => null,
		);
		const text = raw ? new TextDecoder().decode(raw) : '';
		// unknown: the body is whatever Graph sent, JSON when it parses and text otherwise.
		let body: unknown = text;
		try {
			body = JSON.parse(text);
		} catch {}
		const retryAfter = retryAfterMs(response.headers.get('retry-after'));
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
			retryAfter !== undefined ? { retryAfter } : undefined,
		);
	}
	const tooLarge = () =>
		new PowerPointAPIError(
			`The file is more than the ${maxBytes} bytes this plugin returns.`,
			'too_large',
		);
	const declared = Number(response.headers.get('content-length'));
	if (Number.isFinite(declared) && declared > maxBytes) {
		await response.body?.cancel();
		throw tooLarge();
	}
	const bytes = await readUpTo(response, maxBytes);
	if (!bytes) throw tooLarge();
	return { bytes, contentType: response.headers.get('content-type') };
}
