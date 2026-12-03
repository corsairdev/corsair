import type { ApiRequestOptions, RateLimitConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const CAL_API_BASE = 'https://api.cal.com';

export const CAL_TIMEOUT_MS = 60_000;

/** Cal allows 120 requests a minute per key and names its limits `-default`. */
export const CAL_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
		remaining: 'x-ratelimit-remaining-default',
		limit: 'x-ratelimit-limit-default',
		resetTime: 'x-ratelimit-reset-default',
	},
};

/**
 * Path values are ids, uids and slugs. Core's default encodeURI keeps `/` and
 * `..`, so a value like `../me` would reach a different route than the one
 * whose permission was checked.
 */
export function encodeCalPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Cal path value');
	}
	return encodeURIComponent(value);
}

export async function makeCalRequest(
	key: string,
	options: ApiRequestOptions,
): Promise<unknown> {
	try {
		return await request<unknown>(
			{
				BASE: CAL_API_BASE,
				VERSION: '',
				WITH_CREDENTIALS: false,
				CREDENTIALS: 'omit',
				TOKEN: key,
				TIMEOUT: CAL_TIMEOUT_MS,
				ENCODE_PATH: encodeCalPathValue,
			},
			options,
			{ rateLimitConfig: CAL_RATE_LIMIT_CONFIG },
		);
	} catch (error) {
		if (error instanceof ApiError) throw withoutRequestData(error, key);
		throw error;
	}
}

const REDACTED = '[REDACTED]';
const EMAIL = /[^\s"'<>(),;:=@]+@[^\s"'<>(),;:=@]+\.[^\s"'<>(),;:=@]+/g;
const MAX_DEPTH = 8;

/**
 * Core keeps the sent body on `ApiError.request`, and a Cal body holds
 * attendee names, emails and phone numbers. The error is rebuilt without it,
 * keeping the status and rate-limit fields that retries and token refresh
 * read. Core also writes a bare "Bad Request" for the common statuses, so the
 * message is rebuilt from Cal's own reason, minus anything the call sent.
 */
export function withoutRequestData(error: ApiError, key: string): ApiError {
	const sent = sentStrings(error.request, key);
	const body = scrub(error.body, sent);
	const query = error.url.includes('?') ? `?${REDACTED}` : '';
	return new ApiError(
		{
			method: error.request.method,
			url: error.request.url,
			path: redacted(error.request.path),
			query: redacted(error.request.query),
			mediaType: error.request.mediaType,
		},
		{
			url: `${CAL_API_BASE}${error.request.url}${query}`,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body,
		},
		calErrorMessage(error.status, error.statusText, body),
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

// `unknown` because error bodies are untrusted provider JSON, narrowed below.
function textOf(value: unknown): string | undefined {
	if (typeof value === 'string') return value.trim() || undefined;
	if (Array.isArray(value)) {
		const parts = value.map(textOf).filter((part) => part !== undefined);
		return parts.length ? parts.slice(0, 5).join('; ') : undefined;
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field of the error object is narrowed in turn.
		const fields = value as Record<string, unknown>;
		return (
			textOf(fields.message) ?? textOf(fields.error) ?? textOf(fields.details)
		);
	}
	return undefined;
}

/** `Cal 404: Booking with uid=[REDACTED] was not found in the database`. */
export function calErrorMessage(
	status: number,
	statusText: string,
	// `unknown` because the body is untrusted provider JSON or text.
	body: unknown,
): string {
	const html = typeof body === 'string' && body.trim().startsWith('<');
	// `{ error: { message } }` is Cal's envelope; `error` alone is the status name.
	const envelope =
		typeof body === 'object' && body !== null && 'error' in body
			? typeof body.error === 'object'
				? textOf(body.error)
				: undefined
			: undefined;
	const reason = html ? undefined : (envelope ?? textOf(body));
	const text = `Cal ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 600 ? `${text.slice(0, 597)}...` : text;
}

/** Route words such as `google` or `daily-video`, which a reason has to name. */
const ROUTE_WORD = /^[a-z]+(?:[-_][a-z]+)*$/;

/** Every string the call sent, longest first. */
function sentStrings(sentRequest: ApiRequestOptions, key: string): string[] {
	const found = new Set<string>(key ? [key] : []);
	// `unknown` because a request body is any validated JSON value.
	const visit = (value: unknown, depth: number) => {
		if (depth > 32) return;
		if (typeof value === 'string') {
			if (value.length >= 2) found.add(value);
		} else if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1);
		} else if (
			typeof value === 'object' &&
			value !== null &&
			!(value instanceof FormData)
		) {
			for (const inner of Object.values(value)) visit(inner, depth + 1);
		}
	};
	visit(sentRequest.body, 0);
	visit(sentRequest.query, 0);
	for (const value of Object.values(sentRequest.path ?? {})) {
		if (typeof value !== 'string' || !ROUTE_WORD.test(value)) visit(value, 0);
	}
	return [...found].sort((a, b) => b.length - a.length);
}

// Whole words only, so a short value (`en`) can't take letters out of others.
function scrubText(text: string, sent: readonly string[]): string {
	let result = text;
	for (const item of sent) {
		const escaped = item.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
		result = result.replace(
			new RegExp(`(?<![A-Za-z0-9])${escaped}(?![A-Za-z0-9])`, 'g'),
			REDACTED,
		);
	}
	return result.replace(EMAIL, REDACTED);
}

/** Fields that repeat the request: the path and the values it sent. */
const ECHO_KEYS = new Set(['path', 'value', 'input', 'received', 'target']);

// `unknown` because the error body is untrusted provider JSON.
function scrub(value: unknown, sent: readonly string[], depth = 0): unknown {
	if (depth > MAX_DEPTH) return REDACTED;
	if (typeof value === 'string') return scrubText(value, sent);
	if (Array.isArray(value)) {
		return value.map((item) => scrub(item, sent, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		return Object.fromEntries(
			Object.entries(value)
				.filter(([name]) => !ECHO_KEYS.has(name))
				.map(([name, inner]) => [
					scrubText(name, sent),
					scrub(inner, sent, depth + 1),
				]),
		);
	}
	return value;
}

function redacted(
	// `unknown` because path and query values are validated scalars or lists.
	values: Record<string, unknown> | undefined,
): Record<string, string> | undefined {
	return (
		values &&
		Object.fromEntries(Object.keys(values).map((name) => [name, REDACTED]))
	);
}
