import { STATUS_CODES } from 'node:http';
import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	BinaryResponse,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * AgentPhone's HTTP API (https://docs.agentphone.ai/api-reference). Every route takes the account's API key in
 * the `Authorization` header.
 */
export const AGENTPHONE_API_BASE = 'https://api.agentphone.ai';

export const AGENTPHONE_DEFAULT_TIMEOUT_MS = 60_000;

const NO_DEK_ERROR_PATTERN = /no dek found/i;

/**
 * Reads a stored value. `ctx.keys.get_*()` throws, rather than returning
 * null, when the account has no DEK at all: a valid state for an account that
 * passes the key in plugin options. Anything else thrown is a real failure
 * and propagates.
 */
export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		const value = await getter();
		return value ?? undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

/** What a call needs from the endpoint context. */
export type AgentPhoneCallContext = {
	key: string;
	options: { baseUrl?: string };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeAgentPhonePathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid AgentPhone path value');
	}
	return encodeURIComponent(value);
}

export type AgentPhoneHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type AgentPhoneRequest = {
	method: AgentPhoneHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON body validated against the operation's input schema. */
	body?: unknown;
	timeoutMs?: number;
	/**
	 * One attempt only, even on a 429: a route whose 429 means a daily quota
	 * is spent (R8), where waiting out Retry-After would hold the call for hours.
	 */
	singleAttempt?: boolean;
};

/** The API base: the plugin's `baseUrl` option (a self-hosted server or a proxy), else AgentPhone's own. */
export function baseUrlOf(ctx: AgentPhoneCallContext): string {
	const configured = ctx.options.baseUrl?.trim();
	if (!configured) return AGENTPHONE_API_BASE;
	const url = new URL(configured);
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'AgentPhone baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	return configured.replace(/\/+$/, '');
}

function configFor(base: string, key: string, timeoutMs?: number) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeAgentPhonePathValue,
		TIMEOUT: Math.ceil(timeoutMs ?? AGENTPHONE_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core retries a 429 three times, honouring `Retry-After` (seconds or an
 * HTTP date), with a backoff of 1, 2 and 4 seconds when the header is missing.
 */
export const AGENTPHONE_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
		remaining: 'x-ratelimit-remaining',
		limit: 'x-ratelimit-limit',
		resetTime: 'x-ratelimit-reset',
	},
};

/**
 * Sends one AgentPhone call through core's transport, which retries a 429 three
 * times (honouring Retry-After) and raises `ApiError` with the status.
 */
export async function makeAgentPhoneRequest(
	ctx: AgentPhoneCallContext,
	options: AgentPhoneRequest,
): Promise<BinaryResponse> {
	if (!ctx.key) {
		throw new AuthMissingError('agentphone', 'api_key');
	}
	const base = baseUrlOf(ctx);
	const config = configFor(base, ctx.key, options.timeoutMs);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
		mediaType: options.body === undefined ? undefined : 'application/json',
		responseType: 'binary',
	};
	try {
		return await request<BinaryResponse>(config, requestOptions, {
			rateLimitConfig: options.singleAttempt
				? { ...AGENTPHONE_RATE_LIMIT_CONFIG, maxRetries: 0 }
				: AGENTPHONE_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) {
			throw withoutRequestData(error, base);
		}
		throw error;
	}
}

// AgentPhone errors look like `{ detail, error: { message, code, type, details: [{ field, message, type }] }, request_id }`.
// The prose (`detail`, `message`) can quote what was sent ("Invalid phone number: +1..."), so it is dropped.
// The code, type, field names and request id are identifiers, kept so a caller can tell
// AGENT_NOT_FOUND from CONTACT_CARDS_NOT_SUPPORTED and quote the request id to feedback.submit.
const ERROR_CODE = /^[A-Z][A-Z0-9_]{1,63}$/;
const ERROR_TYPE = /^[a-z][a-z0-9_]{1,63}$/;
const FIELD_PART = /^[A-Za-z_][A-Za-z0-9_]{0,63}$/;
const REQUEST_ID = /^[A-Za-z0-9-]{8,64}$/;

type SafeErrorBody = {
	error: {
		code?: string;
		type?: string;
		details?: { field?: string; type?: string }[];
	};
	request_id?: string;
};

function pick(value: unknown, pattern: RegExp): string | undefined {
	return typeof value === 'string' && pattern.test(value) ? value : undefined;
}

function record(value: unknown): Record<string, unknown> | undefined {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

/** A validation field path cut to its location and top-level field (`body.phoneNumber`): deeper parts can be map keys the caller chose. */
function fieldName(value: unknown): string | undefined {
	if (typeof value !== 'string') return undefined;
	const parts = value.split('.').slice(0, 2);
	return parts.every((part) => FIELD_PART.test(part))
		? parts.join('.')
		: undefined;
}

export function safeErrorBody(body: unknown): SafeErrorBody | undefined {
	const outer = record(body);
	if (!outer) return undefined;
	const inner = record(outer.error);
	const code = pick(inner?.code ?? outer.code, ERROR_CODE);
	const type = pick(inner?.type, ERROR_TYPE);
	const details = Array.isArray(inner?.details)
		? inner.details
				.slice(0, 10)
				.map((detail) => ({
					field: fieldName(record(detail)?.field),
					type: pick(record(detail)?.type, ERROR_TYPE),
				}))
				.filter((detail) => detail.field || detail.type)
		: [];
	const requestId = pick(outer.request_id, REQUEST_ID);
	if (!code && !type && details.length === 0 && !requestId) return undefined;
	return {
		error: {
			...(code ? { code } : {}),
			...(type ? { type } : {}),
			...(details.length ? { details } : {}),
		},
		...(requestId ? { request_id: requestId } : {}),
	};
}

/** Preserve status and retry metadata without forwarding provider text or request data. */
export function withoutRequestData(
	error: ApiError,
	base: string = AGENTPHONE_API_BASE,
): ApiError {
	const { method, url } = error.request;
	const statusText = STATUS_CODES[error.status] ?? 'Request failed';
	const body = safeErrorBody(error.body);
	const code = body?.error.code;
	const fields = body?.error.details
		?.map((detail) => detail.field)
		.filter(Boolean)
		.join(', ');
	return new ApiError(
		{ method, url },
		{
			url: `${new URL(base).origin}${url}`,
			ok: false,
			status: error.status,
			statusText,
			body,
		},
		`AgentPhone ${error.status}: ${statusText}${
			code ? ` (${code}${fields ? `: ${fields}` : ''})` : ''
		}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}
