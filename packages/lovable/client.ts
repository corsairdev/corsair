import { asRecord } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/** Production API. Paths already include `/v1`. */
export const LOVABLE_API_BASE = 'https://api.lovable.dev';

/**
 * Stable version this plugin sends as `Lovable-Version`. Omitting the header
 * selects the oldest supported version, which moves when that version retires.
 * Spec: https://api.lovable.dev/v1/openapi.yaml?view=rest
 */
export const LOVABLE_API_VERSION = '2026-09-11';

/**
 * The server stops waiting after 60 seconds (`request_timeout`). The default
 * 20 second client timeout would fail those calls first.
 */
export const LOVABLE_TIMEOUT_MS = 60_000;

const NO_DEK_ERROR = /no dek found/i;

/**
 * Lovable's `X-RateLimit-Reset` is the sliding window boundary, an absolute
 * Unix time that can be far ahead of the `Retry-After` seconds on a 429.
 * Core's default header map treats that reset as the retry delay, so this
 * config reads `Retry-After` only. Core still retries the 429. The plugin
 * error handler does not retry it again.
 */
export const LOVABLE_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

export type LovableFieldError = {
	location: string | null;
	message: string;
};

export type LovableHttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';

export type LovableQueryValue =
	| string
	| number
	| boolean
	| Array<string | number | boolean>;

export type LovableQuery = Record<string, LovableQueryValue | undefined>;

export type LovableRequest = {
	method: LovableHttpMethod;
	path: string;
	query?: LovableQuery;
	/**
	 * JSON body, already validated by the operation's zod schema. `unknown`
	 * because each operation sends its own shape and this only serializes it.
	 */
	body?: unknown;
};

/**
 * A stored key read throws, rather than returning null, when the account has
 * no data key. That is normal when the caller passed the key in options.
 */
export async function readStoredKey(
	read: (() => Promise<string | null | undefined>) | undefined,
): Promise<string | undefined> {
	if (!read) return undefined;
	try {
		const value = await read();
		return value ?? undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

/**
 * A failed HTTP call. It is core's `ApiError` (R8: core and the handlers read
 * `status` and `retryAfter` from it, and core's management API matches the
 * `ApiError` name), rebuilt so the request body, the query, and any echo of
 * the key in the response body are dropped. Project names, member searches,
 * and audience targets travel in those fields.
 */
export class LovableAPIError extends ApiError {
	/** Body `type`, such as `unauthorized` or `payment_required`. */
	readonly code?: string;
	readonly method?: LovableHttpMethod;
	readonly requestId?: string;
	readonly fieldErrors?: LovableFieldError[];

	constructor(
		message: string,
		options: {
			status: number;
			statusText?: string;
			/** Request path, without the query. */
			path?: string;
			// unknown: an error body is Lovable's problem JSON, text from a proxy,
			// or nothing; it is only redacted and kept, never read field by field.
			body?: unknown;
			code?: string;
			/** Milliseconds from `Retry-After`, when Lovable sent one. */
			retryAfter?: number;
			method?: LovableHttpMethod;
			requestId?: string;
			fieldErrors?: LovableFieldError[];
		},
	) {
		const url = `${LOVABLE_API_BASE}${options.path ?? ''}`;
		super(
			{ method: options.method ?? 'GET', url },
			{
				url,
				ok: false,
				status: options.status,
				statusText: options.statusText ?? '',
				body: options.body,
			},
			message,
			{ retryAfter: options.retryAfter },
		);
		this.code = options.code;
		this.method = options.method;
		this.requestId = options.requestId;
		this.fieldErrors = options.fieldErrors;
	}

	/** A 402, or a body that says the plan does not include the feature. */
	get isPlanError(): boolean {
		return this.code === 'payment_required' || this.status === 402;
	}

	get isAuthError(): boolean {
		return (
			!this.isPlanError && (this.code === 'unauthorized' || this.status === 401)
		);
	}
}

/**
 * The request never got an HTTP answer: a timeout, a reset, or a DNS failure.
 * The message has the key removed. `method` decides whether a retry is safe.
 */
export class LovableNetworkError extends Error {
	readonly method: LovableHttpMethod;

	constructor(
		message: string,
		options: { cause: Error; method: LovableHttpMethod },
	) {
		super(message, { cause: options.cause });
		this.name = 'LovableNetworkError';
		this.method = options.method;
	}
}

// Record<string, unknown>: error bodies are untrusted JSON, read field by
// field with type checks below.
function readString(
	record: Record<string, unknown> | null,
	key: string,
): string | undefined {
	const value = record?.[key];
	return typeof value === 'string' && value.length > 0 ? value : undefined;
}

function fieldErrorsOf(
	body: Record<string, unknown> | null,
): LovableFieldError[] {
	const errors = body?.errors;
	if (!Array.isArray(errors)) return [];
	const parsed: LovableFieldError[] = [];
	for (const entry of errors) {
		const record = asRecord(entry);
		const message = readString(record, 'message');
		if (!record || !message) continue;
		const location = record.location;
		parsed.push({
			location: typeof location === 'string' ? location : null,
			message,
		});
	}
	return parsed;
}

function redact(text: string, secret: string): string {
	if (secret.length < 8 || !text.includes(secret)) return text;
	return text.split(secret).join('[redacted]');
}

// unknown: the body is whatever Lovable or a proxy sent; JSON values are
// copied with the key removed, anything else is dropped.
function redactBody(body: unknown, secret: string): unknown {
	if (body === undefined || body === null) return body;
	try {
		const text = JSON.stringify(body);
		if (text === undefined) return undefined;
		return JSON.parse(redact(text, secret));
	} catch {
		return undefined;
	}
}

function describeLovableError(
	status: number | undefined,
	// unknown: core's ApiError types the body as `any`; asRecord narrows it.
	body: unknown,
	fallback: string,
	secret: string,
): {
	message: string;
	code?: string;
	requestId?: string;
	fieldErrors?: LovableFieldError[];
} {
	const record = asRecord(body);
	const code = readString(record, 'type');
	const requestId = readString(record, 'request_id');
	const detail = readString(record, 'detail') ?? readString(record, 'title');
	const fieldErrors = fieldErrorsOf(record).map((field) => ({
		location: field.location ? redact(field.location, secret) : null,
		message: redact(field.message, secret),
	}));
	const plan = readString(asRecord(record?.props), 'required_plan');
	const parts = ['Lovable', status, code].filter(
		(part) => part !== undefined && part !== '',
	);
	const summary = `${parts.join(' ')}: ${detail ?? fallback}`;
	const fields = fieldErrors
		.map((field) =>
			field.location ? `${field.location}: ${field.message}` : field.message,
		)
		.join('; ');
	const message = redact(
		[summary, fields, plan ? `required_plan=${plan}` : undefined, requestId]
			.filter((part) => part)
			.join('. '),
		secret,
	);
	return {
		message,
		code,
		requestId,
		fieldErrors: fieldErrors.length > 0 ? fieldErrors : undefined,
	};
}

/**
 * Encodes one path segment so `/` cannot change the route. `.` and `..` stay
 * dots after encoding and a URL parser would collapse them, so they are
 * refused (the input schemas reject them first).
 */
export function segment(value: string): string {
	if (value === '.' || value === '..') {
		throw new Error('A Lovable id cannot be "." or ".."');
	}
	return encodeURIComponent(value);
}

/**
 * Sends one call and returns the parsed JSON. The result is `unknown` on
 * purpose: every caller passes it through its operation's output schema.
 */
export async function makeLovableRequest(
	apiKey: string,
	{ method, path, query, body }: LovableRequest,
): Promise<unknown> {
	const config: OpenAPIConfig = {
		BASE: LOVABLE_API_BASE,
		VERSION: LOVABLE_API_VERSION,
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: LOVABLE_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json',
			'Lovable-API-Key': apiKey,
			'Lovable-Version': LOVABLE_API_VERSION,
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: path,
		query,
		body,
		mediaType: body === undefined ? undefined : 'application/json',
		// A 2xx that is not JSON fails instead of reaching the delete and
		// unpublish shapers as success. An empty 204 is still allowed.
		requireJsonResponse: true,
	};

	try {
		return await request<unknown>(config, requestOptions, {
			rateLimitConfig: LOVABLE_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) {
			const described = describeLovableError(
				error.status,
				error.body,
				error.statusText || 'Request failed',
				apiKey,
			);
			throw new LovableAPIError(described.message, {
				status: error.status,
				statusText: error.statusText,
				path,
				body: redactBody(error.body, apiKey),
				code: described.code,
				retryAfter: error.retryAfter,
				method,
				requestId: described.requestId,
				fieldErrors: described.fieldErrors,
			});
		}
		const original =
			error instanceof Error || error instanceof DOMException
				? error
				: new Error('Unknown Lovable error');
		const message = redact(original.message, apiKey);
		const cause = new Error(message);
		cause.name = original.name;
		throw new LovableNetworkError(message, { cause, method });
	}
}
