import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/** Thrown for a failure that isn't an HTTP error (a network error, say). */
export class PerplexityAiAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
		public readonly status?: number,
		public readonly retryAfter?: string | null,
	) {
		super(message);
		this.name = 'PerplexityAiAPIError';
	}
}

// API Base URL for Perplexity AI
const PERPLEXITYAI_API_BASE = 'https://api.perplexity.ai';

/** Core's own limit is 20 seconds, which a slow search or a busy page can pass. */
export const DEFAULT_TIMEOUT_MS = 60_000;
/** For a written answer or a file. */
export const LONG_TIMEOUT_MS = 300_000;

/**
 * The transport's own 429 loop is off. Core treats every 429 as retryable
 * before it reads a plugin predicate, so it would also retry a spent balance.
 * The plugin's error handlers own the retry instead (error-handlers.ts).
 */
const RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

/** An endpoint's context: its key or token, and with a sign-in the way to renew it. */
export type PerplexityAiCaller = {
	key: string;
	_refreshAuth?: () => Promise<string>;
};

/** POST or GET with a JSON body and answer: chat.completions' way in. */
export async function makePerplexityAiRequest<T>(
	endpoint: string,
	caller: string | PerplexityAiCaller,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		body?: Record<string, unknown>;
		query?: Record<string, string | number | boolean | undefined>;
	} = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;
	return sendPerplexityAiRequest<T>(
		typeof caller === 'string' ? { key: caller } : caller,
		{
			method,
			url: endpoint,
			body:
				method === 'POST' || method === 'PUT' || method === 'PATCH'
					? body
					: undefined,
			mediaType: 'application/json; charset=utf-8',
			query: method === 'GET' ? query : undefined,
		},
		{ timeoutMs: LONG_TIMEOUT_MS },
	);
}

type SendOptions = {
	/** Other credentials the call carries, which no error may repeat. */
	secrets?: readonly string[];
	timeoutMs?: number;
};

/**
 * One call with the caller's key. With a sign-in, a call that isn't a GET goes
 * out once more with a renewed token when Perplexity refuses the first:
 * it checks the token before anything runs, so nothing is billed twice. Core
 * does the same for the GETs.
 */
export async function sendPerplexityAiRequest<T>(
	caller: PerplexityAiCaller,
	options: ApiRequestOptions,
	send: SendOptions = {},
): Promise<T> {
	try {
		return await sendOnce<T>(caller.key, options, send);
	} catch (error) {
		const refused = error instanceof ApiError && error.status === 401;
		if (!refused || options.method === 'GET' || !caller._refreshAuth)
			throw error;
		return sendOnce<T>(await caller._refreshAuth(), options, send);
	}
}

async function sendOnce<T>(
	apiKey: string,
	options: ApiRequestOptions,
	{ secrets = [], timeoutMs = DEFAULT_TIMEOUT_MS }: SendOptions,
): Promise<T> {
	const token = apiKey.trim();
	if (!token) throw new AuthMissingError('perplexityai', 'api_key');
	// A control character makes the Headers constructor throw a TypeError that
	// quotes the whole header, key included.
	if (/[\u0000-\u001f\u007f]/.test(token)) {
		throw new PerplexityAiAPIError(
			'perplexityai: the API key contains a control character',
		);
	}

	const config: OpenAPIConfig = {
		BASE: PERPLEXITYAI_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: timeoutMs,
		HEADERS: {
			// A file goes out as multipart, and fetch writes that Content-Type.
			...(options.formData ? {} : { 'Content-Type': 'application/json' }),
			Authorization: `Bearer ${token}`,
			'X-Pplx-Integration': 'corsair',
		},
	};
	const hidden = [token, ...secrets];
	try {
		return await request<T>(config, options, {
			rateLimitConfig: RATE_LIMIT_CONFIG,
		});
	} catch (error: unknown) {
		if (error instanceof ApiError) throw withoutRequestData(error, hidden);
		if (error instanceof Error) {
			throw new PerplexityAiAPIError(scrub(error.message, hidden));
		}
		throw new PerplexityAiAPIError('Unknown error');
	}
}

type ProviderError = {
	message?: string;
	type?: string;
	code?: string;
	/** Set on a rebuilt error whose full reason reported a spent quota. */
	spent_quota?: boolean;
};

/**
 * Perplexity's error body is OpenAI-style, `{ error: { message, type, code } }`,
 * or `{ detail }` for a validation failure.
 */
// `unknown` because an error body is whatever JSON (or text) Perplexity sent.
export function providerError(body: unknown): ProviderError {
	if (typeof body === 'string') return { message: body.trim() || undefined };
	if (!body || typeof body !== 'object') return {};
	const { error, detail, message } = body as {
		error?: unknown;
		detail?: unknown;
		message?: unknown;
	};
	const text = (value: unknown) =>
		typeof value === 'string' && value.trim() ? value : undefined;
	if (error && typeof error === 'object') {
		const e = error as Record<string, unknown>;
		return {
			...(e.spent_quota === true ? { spent_quota: true } : {}),
			message: text(e.message),
			type: text(e.type),
			code:
				text(e.code) ??
				(typeof e.code === 'number' ? String(e.code) : undefined),
		};
	}
	if (Array.isArray(detail)) {
		const first = detail[0] as { msg?: unknown } | undefined;
		return { message: text(first?.msg) };
	}
	return { message: text(error) ?? text(detail) ?? text(message) };
}

const QUOTA_PATTERN =
	/insufficient_quota|quota|credit|balance|billing|payment/i;

/** A failure that reports a spent balance or quota, which retrying can't clear. */
export function isSpentQuota(error: Error): boolean {
	if (!(error instanceof ApiError)) return false;
	if (error.status === 402) return true;
	if (error.status !== 429) return false;
	return reportsSpentQuota(providerError(error.body));
}

function reportsSpentQuota({
	message,
	type,
	code,
	spent_quota,
}: ProviderError): boolean {
	return (
		spent_quota === true ||
		QUOTA_PATTERN.test([message, type, code].filter(Boolean).join(' '))
	);
}

const EMAIL_PATTERN = /[^\s@'"<>()]+@[^\s@'"<>()]+\.[a-z]{2,}/gi;

// The email pattern backtracks on long text with no `@`, and an error body has
// no size cap, so the text is cut before the pattern runs. Callers keep 300
// characters at most.
const SCAN_LIMIT = 1000;

// Characters that end an email match (EMAIL_PATTERN excludes them).
const TOKEN_BREAK = /[\s'"<>()]/;

/** The credentials replaced first (over the whole text), then emails, in a bounded slice. */
function scrub(text: string, hidden: readonly string[]): string {
	// The longest first: a short one can be part of it.
	let bounded = [...hidden]
		.sort((a, b) => b.length - a.length)
		.reduce((left, value) => left.split(value).join('[redacted]'), text);
	if (bounded.length > SCAN_LIMIT) {
		// The cut can split an email, and a split one no longer matches, so the
		// last, possibly partial, token is dropped.
		bounded = bounded.slice(0, SCAN_LIMIT);
		let end = bounded.length;
		while (end > 0 && !TOKEN_BREAK.test(bounded.charAt(end - 1))) end--;
		bounded = bounded.slice(0, end);
	}
	return bounded.replace(EMAIL_PATTERN, '[email]');
}

/**
 * Core keeps the sent body and headers on `ApiError.request`: the prompt and
 * the Bearer key. This rebuilds the error with only the status, Perplexity's
 * reason (key and emails scrubbed, length capped) and the rate-limit fields
 * the error handlers read. Managed calls pass this message on to Hub.
 */
function withoutRequestData(
	error: ApiError,
	hidden: readonly string[],
): ApiError {
	const parsed = providerError(error.body);
	// Read from the full reason before it is shortened, so a quota notice past
	// the cut still stops the retry.
	const spentQuota = reportsSpentQuota(parsed);
	const clean = (field?: string) =>
		field ? scrub(field, hidden).slice(0, 300) : undefined;
	// Perplexity answers 401 when the credits are gone. Passed on as a 401, core
	// would renew the sign-in and people would be told to sign in again, so it
	// goes on as the 402 it means.
	const status =
		error.status === 401 && parsed.type === 'insufficient_quota'
			? 402
			: error.status;
	const message = clean(parsed.message);
	const type = clean(parsed.type);
	const code = clean(parsed.code);
	const reason = [message, code ?? type].filter(Boolean).join(' ');
	return new ApiError(
		{
			method: error.request.method,
			url: error.request.url.split('?')[0] ?? '',
		},
		{
			url: error.url.split('?')[0] ?? '',
			ok: false,
			status,
			statusText: clean(error.statusText) ?? '',
			body:
				spentQuota || message || type || code
					? {
							error: {
								...(spentQuota ? { spent_quota: true } : {}),
								...(message ? { message } : {}),
								...(type ? { type } : {}),
								...(code ? { code } : {}),
							},
						}
					: undefined,
		},
		reason
			? `Perplexity HTTP ${status}: ${reason}`
			: `Perplexity HTTP ${status}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

/**
 * For a sign-in on a route that takes only a key: a 403 in place of the "add
 * credits" Perplexity answers, which sends people to pay for nothing.
 */
export function needsApiKey(error: ApiError, group: string): ApiError {
	const message = `Perplexity runs ${group} operations only with an API key, not with a sign-in. Connect Perplexity with an API key to use them. Adding credits doesn't help.`;
	return new ApiError(
		{ method: error.request.method, url: error.request.url },
		{
			url: error.url,
			ok: false,
			status: 403,
			statusText: 'Forbidden',
			body: { error: { message, type: 'api_key_required' } },
		},
		`Perplexity HTTP 403: ${message}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

// Matches only core's "no DEK on this account" error
// (core/auth/key-manager.ts: `No DEK found for account ...`). An account that
// was never given a stored key has no DEK, which means "no stored key"; any
// other failure (decryption, database) is real and propagates.
export const NO_DEK_ERROR_PATTERN = /no dek found/i;

/** A stored credential, or undefined when the account has none. */
export async function tryGetStoredKey(
	getter: (() => Promise<string | null | undefined>) | undefined,
): Promise<string | undefined> {
	if (!getter) return undefined;
	try {
		const value = await getter();
		return value?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}
