import { asRecord } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const SCHEDULEONCE_API_BASE = 'https://api.oncehub.com/v2';

// error-handlers.ts owns retries, so the client makes one attempt and only
// reads Retry-After into the error. OnceHub documents no Retry-After header.
const SCHEDULEONCE_RATE_LIMIT_CONFIG: RateLimitConfig = {
	maxRetries: 0,
	enabled: true,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

function readString(
	record: Record<string, unknown> | null | undefined, // unknown: untyped error body
	key: string,
): string | undefined {
	const value = record?.[key];
	return typeof value === 'string' && value.length > 0 ? value : undefined;
}

/**
 * OnceHub error bodies are `{ type, message, param? }`. The parsed fields land
 * on this error, but neither the ApiError nor its request is kept: the
 * request's headers carry the API key. The cause survives only for transport
 * failures (network reset, DNS, abort), which never have a body.
 */
export class ScheduleonceAPIError extends Error {
	readonly status?: number;
	/** The body's `type`, e.g. `rate_limit_error`. */
	readonly errorType?: string;
	/** The body's `param`, e.g. `id` on a not-found. */
	readonly param?: string;
	/** Milliseconds from a Retry-After header, when OnceHub sent one. */
	readonly retryAfter?: number;
	/** The HTTP method of the failed request, for replay gating. */
	readonly method?: string;
	/** True when no response arrived: network, DNS or abort failure. */
	readonly isTransport: boolean;

	constructor(
		message: string,
		options: {
			cause?: Error;
			status?: number;
			errorType?: string;
			param?: string;
			retryAfter?: number;
			method?: string;
			isTransport?: boolean;
		} = {},
	) {
		super(message, options.cause ? { cause: options.cause } : undefined);
		this.name = 'ScheduleonceAPIError';
		this.status = options.status;
		this.errorType = options.errorType;
		this.param = options.param;
		this.retryAfter = options.retryAfter;
		this.method = options.method;
		this.isTransport = options.isTransport ?? false;
	}
}

// Builds the surfaced message from a status and an error body. A 403 whose
// message says the plan does not support the API gets the Enterprise wording,
// because that is the one fix the caller can act on: upgrade the plan.
function describeOncehubError(
	status: number,
	record: Record<string, unknown>, // unknown: untyped error body
	fallback: string,
): string {
	const message = readString(record, 'message') ?? fallback;
	if (status === 403 && message.includes('plan does not support')) {
		return `The OnceHub API requires an Enterprise plan (${status}): ${message}`;
	}
	const errorType = readString(record, 'type');
	const label = [status, errorType]
		.filter((part) => part !== undefined)
		.join(' ');
	return `Scheduleonce ${label}: ${message}`;
}

/**
 * Turns anything the request layer threw into a ScheduleonceAPIError. ApiError
 * bodies are parsed into fields and their cause dropped (key hygiene);
 * transport failures keep their cause and set isTransport.
 */
export function parseOncehubError(
	error: unknown, // unknown: anything a throw can carry
	method?: string,
): ScheduleonceAPIError {
	if (error instanceof ApiError) {
		const record = asRecord(error.body);
		return new ScheduleonceAPIError(
			describeOncehubError(error.status, record ?? {}, error.message),
			{
				status: error.status,
				errorType: readString(record, 'type'),
				param: readString(record, 'param'),
				retryAfter: error.retryAfter,
				method: method ?? error.request.method,
			},
		);
	}
	// DOMException (fetch timeouts) can fail instanceof Error across realms.
	if (error instanceof Error || error instanceof DOMException) {
		return new ScheduleonceAPIError(error.message, {
			cause: error,
			method,
			isTransport: true,
		});
	}
	return new ScheduleonceAPIError('Scheduleonce request failed', { method });
}

export async function makeScheduleonceRequest<T>(
	endpoint: string,
	apiKey: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		body?: Record<string, unknown>; // unknown: zod input schema validated it
		query?: Record<string, string | number | boolean | undefined>;
	} = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;

	// The key travels raw in the API-Key header. TOKEN cannot carry it: core
	// renders TOKEN as `Authorization: Bearer`, which OnceHub rejects.
	const config: OpenAPIConfig = {
		BASE: SCHEDULEONCE_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: { Accept: 'application/json', 'API-Key': apiKey },
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		query,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: body === undefined ? undefined : 'application/json',
	};

	try {
		return await request<T>(config, requestOptions, {
			rateLimitConfig: SCHEDULEONCE_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		// Rethrow errors the client threw itself untouched, before the ApiError
		// branch; the generic Error catch inside parseOncehubError comes last.
		// ApiError bodies are parsed into fields there, never kept as a cause:
		// ApiError.request.headers carry the API key.
		if (error instanceof ScheduleonceAPIError) throw error;
		throw parseOncehubError(error, method);
	}
}
