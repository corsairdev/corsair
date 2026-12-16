import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * SE Ranking's HTTP API (https://seranking.com/api/data/). Every route takes the account's API key in
 * the `Authorization` header.
 */
export const SERANKING_API_BASE = 'https://api.seranking.com';

export const SERANKING_DEFAULT_TIMEOUT_MS = 60_000;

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
export type SeRankingCallContext = {
	key: string;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeSeRankingPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid SE Ranking path value');
	}
	return encodeURIComponent(value);
}

export type SeRankingHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type SeRankingRequest = {
	method: SeRankingHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	timeoutMs?: number;
	/**
	 * Caller strings that aren't values the transport can see: map keys
	 * (metadata keys), scrubbed from error bodies like the values sent.
	 */
	sensitive?: string[];
};

function configFor(base: string, key: string, timeoutMs?: number) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeSeRankingPathValue,
		TIMEOUT: Math.ceil(timeoutMs ?? SERANKING_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Token ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core retries a 429 three times, honouring a numeric `Retry-After` (core
 * reads seconds only), with a backoff of 1, 2 and 4 seconds when the header is
 * missing. SE Ranking counts calls per key in a rolling one-second window: 10
 * a second on the Data API, 1 a second on a trial key
 * (seranking.com/api/rate-limits). Its docs name no Retry-After header.
 */
export const SERANKING_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

function mediaTypeFor(options: SeRankingRequest): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

/**
 * Sends one SE Ranking call through core's transport, which retries a 429 three
 * times (honouring Retry-After) and raises `ApiError` with the status.
 */
export async function makeSeRankingRequest(
	ctx: SeRankingCallContext,
	options: SeRankingRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('seranking', 'api_key');
	}
	// A header can't carry a space, a line break or a non-ASCII character, and
	// the runtime's error for one quotes the whole value: refuse the key here.
	if (/[^\x21-\x7e]/.test(ctx.key)) {
		throw new Error(
			'SE Ranking api_key has a space, line break or non-ASCII character; copy the key again from the API dashboard.',
		);
	}
	const base = SERANKING_API_BASE;
	const config = configFor(base, ctx.key, options.timeoutMs);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	try {
		return await request<unknown>(config, requestOptions, {
			rateLimitConfig: SERANKING_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) {
			throw withoutRequestData(error, ctx.key, base, options.sensitive);
		}
		throw error;
	}
}

const REDACTED = '[REDACTED]';

/** Most sent strings an error body is checked against... */
const MAX_SCRUB_STRINGS = 2_000;
/** ...and most sent strings times error-body characters. */
const MAX_SCRUB_WORK = 20_000_000;

/**
 * Characters the running scrub may still scan. Replacements can make the text
 * longer than the estimate above, so every pass is counted.
 */
let scrubWorkLeft = 0;

/** The scrub reached MAX_SCRUB_WORK; the provider's text is withheld. */
class ScrubBudgetSpent extends Error {}

/** Characters in an error body's strings and keys, counted up to `cap`. */
// `unknown` because the error body is untrusted provider JSON.
function textLength(value: unknown, cap: number, depth = 0): number {
	if (typeof value === 'string') return value.length;
	if (typeof value !== 'object' || value === null || depth > MAX_ERROR_DEPTH) {
		return 0;
	}
	let total = 0;
	for (const [key, inner] of Object.entries(value)) {
		total += key.length + textLength(inner, cap, depth + 1);
		if (total > cap) break;
	}
	return total;
}

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. SE Ranking requests can include customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case SE Ranking quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides SE Ranking's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = SERANKING_API_BASE,
	sensitive: readonly string[] = [],
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sensitive
			.filter((text) => text.length >= 2)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(error.request),
	];
	const echoed = withoutEchoedValues(error.body);
	// Each sent string is one pass over the error body (a short one builds a
	// regular expression), so a large forwarded body could block the event
	// loop for seconds. Past the budget the provider's text is withheld rather
	// than shown unchecked; the status and retry fields stay.
	let withheld =
		sent.length > MAX_SCRUB_STRINGS ||
		sent.length * textLength(echoed, MAX_SCRUB_WORK) > MAX_SCRUB_WORK;
	// `unknown` because the scrubbed body keeps the provider's JSON shape.
	let body: unknown = REDACTED;
	if (!withheld) {
		scrubWorkLeft = MAX_SCRUB_WORK;
		try {
			body = scrubSent(
				echoed,
				sent.sort((a, b) => b.text.length - a.text.length),
			);
		} catch (scrubError) {
			if (!(scrubError instanceof ScrubBudgetSpent)) throw scrubError;
			body = REDACTED;
			withheld = true;
		}
	}
	const message = withheld
		? `SE Ranking ${error.status}: error details withheld (the request sent more values than an error is checked against)`
		: serankingErrorMessage(error.status, error.statusText, body);
	return new ApiError(
		{
			...error.request,
			body: error.request.body === undefined ? undefined : REDACTED,
			formData: undefined,
			headers: undefined,
			path: redactedValues(error.request.path),
			query: redactedValues(error.request.query),
		},
		{
			url: routeUrl(error.url, error.request.url, base),
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body,
		},
		message,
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
	if (typeof value === 'string' && value.trim().length > 0) return value.trim();
	if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
		// `unknown` because the nested error object's fields are narrowed one by one.
		const inner = value as Record<string, unknown>;
		// SE Ranking's SERP limit error carries only a code (processing_limit_exceeded).
		return (
			textOf(inner.message) ??
			textOf(inner.msg) ??
			textOf(inner.detail) ??
			textOf(inner.code)
		);
	}
	if (Array.isArray(value)) {
		const parts = value
			.map((item) => {
				if (typeof item === 'string') return item;
				if (typeof item !== 'object' || item === null) return undefined;
				// `unknown` because a validation entry's fields are narrowed one by one.
				const entry = item as Record<string, unknown>;
				const text = textOf(entry.msg) ?? textOf(entry.message);
				const where = Array.isArray(entry.loc)
					? entry.loc.filter((part) => part !== 'body').join('.')
					: typeof entry.path === 'string'
						? entry.path
						: Array.isArray(entry.path)
							? entry.path.join('.')
							: undefined;
				return text && where ? `${where}: ${text}` : text;
			})
			.filter((part): part is string => typeof part === 'string')
			.slice(0, 5);
		return parts.length > 0 ? parts.join('; ') : undefined;
	}
	return undefined;
}

/**
 * The reason in a SE Ranking error body: `error_description` (an auth
 * failure), `message`, `error` (a string or an object with a message),
 * `detail` (a string or a list of validation entries) or `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function serankingErrorMessage(
	status: number,
	statusText: string,
	body: unknown,
): string {
	const fields =
		typeof body === 'object' && body !== null && !Array.isArray(body)
			? // `unknown` because an error body's fields are narrowed one by one below.
				(body as Record<string, unknown>)
			: {};
	let reason =
		textOf(fields.error_description) ??
		textOf(fields.message) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `SE Ranking ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/** Strings shorter than this are matched as whole words only... */
const WHOLE_WORD_BELOW = 6;
/**
 * ...and one-character strings are left alone, unless they sit under a key
 * like these (a password, a token, a code, a phone number), where every
 * length counts.
 */
const SECRET_KEY =
	/pass|secret|token|credential|key$|otp|code$|phone|number|email|address|to$|from$/i;

type SentString = { text: string; wholeWord: boolean };

/**
 * Every string this call sent (JSON body, query values, path values), longest
 * first, so a message that quotes one back loses it while keeping its reason.
 * Any of them can be user data (a name, an address), so length doesn't exempt
 * one; short ones are matched as whole words, so they can't take out letters
 * or digits inside other words.
 */
function sentStrings(request: ApiError['request']): SentString[] {
	const found = new Map<string, boolean>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (value: unknown, depth: number, secret: boolean) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			if (value.length >= (secret ? 1 : 2) && !found.has(value)) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			return;
		}
		if (typeof value === 'number' && secret) {
			const text = String(value);
			if (!found.has(text)) found.set(text, true);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, secret);
			return;
		}
		if (value instanceof Uint8Array || value instanceof ArrayBuffer) return;
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				visit(inner, depth + 1, secret || SECRET_KEY.test(key));
			}
		}
	};
	visit(request.body, 0, false);
	visit(request.query, 0, false);
	visit(request.path, 0, true);
	return [...found]
		.map(([text, wholeWord]) => ({ text, wholeWord }))
		.sort((a, b) => b.text.length - a.text.length);
}

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Replaces every sent string inside an error body with [REDACTED]. */
// `unknown` because the error body is untrusted provider JSON.
function scrubSent(value: unknown, sent: SentString[], depth = 0): unknown {
	if (sent.length === 0) return value;
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (typeof value === 'string') {
		let text = value;
		for (const item of sent) {
			scrubWorkLeft -= text.length;
			if (scrubWorkLeft < 0) throw new ScrubBudgetSpent();
			text = item.wholeWord
				? text.replace(
						new RegExp(
							`(?<![A-Za-z0-9])${escapeRegExp(item.text)}(?![A-Za-z0-9])`,
							'g',
						),
						REDACTED,
					)
				: text.split(item.text).join(REDACTED);
		}
		return text;
	}
	if (Array.isArray(value)) {
		return value.map((item) => scrubSent(item, sent, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field is scrubbed by its own type.
		const result: Record<string, unknown> = {};
		for (const [key, inner] of Object.entries(value)) {
			// A key can be caller data too (a field error keyed by an email).
			const name = scrubSent(key, sent, depth + 1) as string;
			result[name === key ? key : `${REDACTED}#${Object.keys(result).length}`] =
				scrubSent(inner, sent, depth + 1);
		}
		return result;
	}
	return value;
}

function redactedValues(
	// `unknown` because path and query values are validated scalars or lists.
	values: Record<string, unknown> | undefined,
): Record<string, string> | undefined {
	if (values === undefined) return undefined;
	return Object.fromEntries(Object.keys(values).map((key) => [key, REDACTED]));
}

/**
 * The route the call took, without the caller's values:
 * `<base>/v1/ai-search/discover-brand?target=…` → `<base>/v1/ai-search/discover-brand?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = SERANKING_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/v1/ai-search/discover-brand?target=…` → `https://…/v1/ai-search/discover-brand?[REDACTED]`. */
export function withoutQuery(url: string): string {
	const mark = url.indexOf('?');
	return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
}

/** Fields an error body may use to echo back what was sent. */
const ECHO_KEYS = new Set(['value', 'values', 'input', 'received', 'params']);

/** Drops fields a validation error may use to echo back what was sent. */
// `unknown` because the error body is untrusted provider JSON.
function withoutEchoedValues(body: unknown, depth = 0): unknown {
	if (typeof body !== 'object' || body === null) return body;
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (Array.isArray(body)) {
		return body.map((item) => withoutEchoedValues(item, depth + 1));
	}
	// `unknown` because each field keeps its own type.
	const result: Record<string, unknown> = {};
	for (const [key, value] of Object.entries(body)) {
		if (ECHO_KEYS.has(key)) continue;
		result[key] = withoutEchoedValues(value, depth + 1);
	}
	return result;
}
