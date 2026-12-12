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
	/** Validated JSON body. */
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

export class LovableAPIError extends Error {
	readonly status?: number;
	/** Body `type`, such as `unauthorized` or `payment_required`. */
	readonly code?: string;
	/** Milliseconds from `Retry-After`, when Lovable sent one. */
	readonly retryAfter?: number;
	readonly method?: LovableHttpMethod;
	readonly requestId?: string;
	readonly fieldErrors?: LovableFieldError[];

	constructor(
		message: string,
		options: {
			cause?: Error;
			status?: number;
			code?: string;
			retryAfter?: number;
			method?: LovableHttpMethod;
			requestId?: string;
			fieldErrors?: LovableFieldError[];
		} = {},
	) {
		super(message, options.cause ? { cause: options.cause } : undefined);
		this.name = 'LovableAPIError';
		this.status = options.status;
		this.code = options.code;
		this.retryAfter = options.retryAfter;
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

function describeLovableError(
	status: number | undefined,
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

/** Encodes one path segment so `/` and `..` cannot change the route. */
export function segment(value: string): string {
	return encodeURIComponent(value);
}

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
				code: described.code,
				retryAfter: error.retryAfter,
				method,
				requestId: described.requestId,
				fieldErrors: described.fieldErrors,
			});
		}
		if (error instanceof Error || error instanceof DOMException) {
			const message = redact(error.message, apiKey);
			const cause = new Error(message);
			cause.name = error.name;
			throw new LovableAPIError(message, { cause, method });
		}
		throw new LovableAPIError('Unknown Lovable error', { method });
	}
}
