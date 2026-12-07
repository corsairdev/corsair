import { asRecord } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { HydraDbApiError, HydraDbTransportError } from './errors';

export const HYDRADB_BASE_URL = 'https://api.hydradb.com';

// Graph queries can be slow, and corsair/http's 20 second default is too tight.
export const HYDRADB_TIMEOUT_MS = 60_000;

// Every request carries the API version header.
const HYDRADB_API_VERSION = '2';

export type HydraDbQuery = Record<
	string,
	string | number | boolean | undefined
>;

export type HydraDbRequest = {
	method: 'GET' | 'POST' | 'DELETE' | 'PATCH';
	path: string;
	// Passed on every method: HydraDB takes query parameters on non-GET
	// routes too (the database deletes, for example).
	query?: HydraDbQuery;
	// unknown: the body differs per route; each endpoint sends its parsed input.
	body?: unknown;
	// unknown: strings and Blobs; the multipart form for context.ingest.
	formData?: Record<string, string | Blob | Array<string | Blob>>;
	headers?: Record<string, string | undefined>;
	// /connectors routes and PATCH /databases/{database}/metadata-schema
	// answer bare bodies; everything else uses the
	// `{ success, data, error, meta }` envelope.
	bare?: boolean;
	// True on reads that may be replayed after a 5xx or a network error.
	replaySafe?: boolean;
	// Keep the envelope's meta half (request_id and friends) alongside data,
	// for routes that feed meta back into a later request (query.search's
	// request_id goes to feedback.create).
	withMeta?: boolean;
};

/** Encodes one path segment. */
export function segment(value: string): string {
	return encodeURIComponent(value);
}

// Only provider error codes known to the plugin can leave the client. Free-form
// envelope messages may include credentials, webhook signing secrets or context.
const providerErrorCodes = new Set([
	'DATABASE_ALREADY_EXISTS',
	'DATABASE_NOT_FOUND',
	'FILE_NOT_FOUND',
	'FORBIDDEN',
	'INTERNAL',
	'INVALID_INPUT',
	'LIMIT_REACHED',
	'NOT_FOUND',
	'PARSE_ERROR',
	'PROCESSING_FAILED',
	'RATE_LIMITED',
	'SOURCE_PROCESSING',
	'TENANT_INFRA_NOT_READY',
	'UNAUTHORIZED',
	'VALIDATION_ERROR',
]);

// An HTTP response body has no trustworthy type before its fields are checked.
function readEnvelopeCode(body: unknown): string | undefined {
	const code = asRecord(asRecord(body)?.error)?.code;
	return typeof code === 'string' && providerErrorCodes.has(code)
		? code
		: undefined;
}

/**
 * Unwraps an envelope response: `raw.data` on success, a HydraDbApiError on
 * `success: false` even on a 2xx status (HydraDB documents envelope failures
 * inside 200s on some routes). A body without a boolean `success` is a bare
 * body and passes through unchanged.
 */
function shape(
	// unknown: the raw provider body, enveloped or bare; unwrapped below.
	raw: unknown,
	{
		bare,
		method,
		replaySafe,
		withMeta,
	}: {
		bare?: boolean;
		method?: HydraDbRequest['method'];
		replaySafe?: boolean;
		withMeta?: boolean;
	},
	// unknown: bare bodies pass through; envelopes yield data, or data with meta.
): unknown {
	if (bare) return raw;
	const record = asRecord(raw);
	if (!record || typeof record.success !== 'boolean') return raw;
	if (record.success === false) {
		const code = readEnvelopeCode(record);
		// An envelope failure inside a 2xx has no HTTP status; the error is
		// built with 200.
		throw new HydraDbApiError(code ?? 'HydraDB request failed', {
			status: 200,
			code,
			method,
			replaySafe,
		});
	}
	// Keep the envelope halves together when the route needs meta.
	if (withMeta) return { data: record.data, meta: record.meta };
	return record.data;
}

export async function makeHydraDbRequest(
	key: string,
	{
		method,
		path,
		query,
		body,
		formData,
		headers,
		bare,
		replaySafe,
		withMeta,
	}: HydraDbRequest,
	// unknown: the response shape is route-specific; the caller's schema narrows it.
): Promise<unknown> {
	const config: OpenAPIConfig = {
		BASE: HYDRADB_BASE_URL,
		VERSION: HYDRADB_API_VERSION,
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: HYDRADB_TIMEOUT_MS,
		TOKEN: key,
		HEADERS: { Accept: 'application/json', 'API-Version': HYDRADB_API_VERSION },
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: path,
		query,
		body,
		formData,
		headers,
		// undefined on a formData call, so fetch sets the multipart boundary.
		mediaType: body === undefined ? undefined : 'application/json',
	};

	try {
		// unknown: the generic only satisfies request(); shape() does the narrowing.
		return shape(await request<unknown>(config, requestOptions), {
			bare,
			method,
			replaySafe,
			withMeta,
		});
	} catch (error) {
		// error-handlers.ts matches on these shapes, so they come first.
		if (error instanceof HydraDbApiError) throw error;
		if (error instanceof HydraDbTransportError) throw error;
		if (error instanceof ApiError) {
			// Rebuild on the sanitized subclass: same status and millisecond
			// Retry-After, the request stripped to method and URL, and the body
			// shrunk to the envelope error by the constructor.
			const code = readEnvelopeCode(error.body);
			throw new HydraDbApiError(code ?? `HydraDB HTTP ${error.status}`, {
				status: error.status,
				url: error.url,
				code,
				retryAfter: error.retryAfter,
				method,
				replaySafe,
			});
		}
		// DOMException (fetch timeouts) can fail instanceof Error across realms.
		if (error instanceof Error || error instanceof DOMException) {
			throw new HydraDbTransportError(error.message, {
				cause: error,
				method,
				replaySafe,
			});
		}
		throw new HydraDbTransportError('Unknown HydraDB error', {
			method,
			replaySafe,
		});
	}
}
