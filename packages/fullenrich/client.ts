import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * FullEnrich's HTTP API (https://docs.fullenrich.com/api/v2/general/introduction). Every route takes the account's API key in
 * the `Authorization` header.
 */
export const FULLENRICH_API_BASE = 'https://app.fullenrich.com/api/v2';

export const FULLENRICH_DEFAULT_TIMEOUT_MS = 60_000;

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
export type FullEnrichCallContext = {
	key: string;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeFullEnrichPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid FullEnrich path value');
	}
	return encodeURIComponent(value);
}

export type FullEnrichHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type FullEnrichRequest = {
	method: FullEnrichHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	timeoutMs?: number;
	/**
	 * A result read (contacts.getEnrichment, contacts.getReverseLookup): a 402
	 * that carries the partial result is returned, not raised.
	 */
	partialResult?: boolean;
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
		ENCODE_PATH: encodeFullEnrichPathValue,
		TIMEOUT: Math.ceil(timeoutMs ?? FULLENRICH_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * FullEnrich allows 60 calls a minute across every route, up to 100 contacts
 * per bulk and 100 enrichments (and 100 reverse lookups) running at once per
 * workspace (docs.fullenrich.com/api/v2/general/ratelimit). It documents no
 * `Retry-After`; core retries a 429 three times, honouring the header if one
 * comes, else after 1, 2 and 4 seconds.
 */
export const FULLENRICH_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

function mediaTypeFor(options: FullEnrichRequest): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

/**
 * Sends one FullEnrich call through core's transport, which retries a 429 three
 * times (honouring Retry-After) and raises `ApiError` with the status.
 */
export async function makeFullEnrichRequest(
	ctx: FullEnrichCallContext,
	options: FullEnrichRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('fullenrich', 'api_key');
	}
	// A header can't carry a space, a line break or a non-ASCII character, and
	// the runtime's error for one quotes the whole value: refuse the key here.
	if (/[^\x21-\x7e]/.test(ctx.key)) {
		throw new Error(
			'FullEnrich api_key has a space, line break or non-ASCII character; copy the key again from Settings > API.',
		);
	}
	const base = FULLENRICH_API_BASE;
	const config = configFor(base, ctx.key, options.timeoutMs);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
	};
	try {
		return await request<unknown>(config, requestOptions, {
			rateLimitConfig: FULLENRICH_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) {
			// Reading a result while the workspace is out of credits answers 402
			// with what was found so far (status CREDITS_INSUFFICIENT). That is
			// the caller's data, returned before anything is scrubbed from it.
			if (
				options.partialResult &&
				error.status === 402 &&
				isPartialResult(error.body)
			) {
				return error.body;
			}
			throw withoutRequestData(error, ctx.key, base, options.sensitive);
		}
		throw error;
	}
}

/** A 402 body that is an enrichment or reverse lookup result. */
// `unknown` because the error body is untrusted provider JSON.
function isPartialResult(body: unknown): boolean {
	if (typeof body !== 'object' || body === null || Array.isArray(body)) {
		return false;
	}
	// `unknown` because each field is checked below.
	const fields = body as Record<string, unknown>;
	return (
		typeof fields.id === 'string' &&
		typeof fields.status === 'string' &&
		Array.isArray(fields.data)
	);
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
 * Core keeps the sent body on `ApiError.request`. FullEnrich requests can include customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case FullEnrich quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides FullEnrich's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = FULLENRICH_API_BASE,
	sensitive: readonly string[] = [],
): ApiError {
	const sent = [
		...(key ? sentKeyForms(key) : []),
		...sensitive
			.filter((text) => text.length >= 2)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(error.request),
	];
	// The copy that drops echoed fields is counted against the same budget, so
	// an oversized body is withheld before it is copied or measured in full.
	const echoed = boundedCopy(error.body);
	// Each sent string is one pass over the error body (a short one builds a
	// regular expression), so a large forwarded body could block the event
	// loop for seconds. Past the budget the provider's text is withheld rather
	// than shown unchecked; the status and retry fields stay.
	let withheld =
		echoed === TOO_LARGE ||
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
		? `FullEnrich ${error.status}: error details withheld (${
				echoed === TOO_LARGE
					? 'the error body is too large to check'
					: 'the request sent more values than an error is checked against'
			})`
		: fullenrichErrorMessage(error.status, statusLabel(error.status), body);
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
			statusText: statusLabel(error.status),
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
		return textOf(inner.message) ?? textOf(inner.msg) ?? textOf(inner.detail);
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
					? locationText(entry.loc.filter((part) => part !== 'body'))
					: typeof entry.path === 'string'
						? entry.path
						: Array.isArray(entry.path)
							? locationText(entry.path)
							: undefined;
				return text && where ? `${where}: ${text}` : text;
			})
			.filter((part): part is string => typeof part === 'string')
			.slice(0, 5);
		return parts.length > 0 ? parts.join('; ') : undefined;
	}
	return undefined;
}

/** A validation entry's location from string and number segments; anything else is [REDACTED]. */
// `unknown` because location segments are untrusted provider JSON.
function locationText(parts: unknown[]): string {
	return parts.every(
		(part) => typeof part === 'string' || typeof part === 'number',
	)
		? parts.join('.')
		: REDACTED;
}

/**
 * The reason in a FullEnrich error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function fullenrichErrorMessage(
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
		textOf(fields.message) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `FullEnrich ${status}: ${reason || statusText || 'request failed'}`;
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
	/pass|secret|token|credential|key$|otp|code$|phone|number|email|address|to$|from$|name$|latitude|longitude|^lat$|^lng$|^lon$/i;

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

/**
 * Scrub budget charged for each pass on top of the text it scans, so a body
 * of many tiny strings is bounded by the pattern runs it causes too.
 */
const PASS_COST = 32;

/** Each sent list's texts, to match a number in an error body exactly. */
const sentTextSets = new WeakMap<SentString[], Set<string>>();

function sentTexts(sent: SentString[]): Set<string> {
	let texts = sentTextSets.get(sent);
	if (!texts) {
		texts = new Set(sent.map((item) => item.text));
		sentTextSets.set(sent, texts);
	}
	return texts;
}

/** Each short sent string's whole-word pattern, built once per sent list. */
const wholeWordPatterns = new WeakMap<SentString, RegExp>();

function wholeWordPattern(item: SentString): RegExp {
	let pattern = wholeWordPatterns.get(item);
	if (!pattern) {
		pattern = new RegExp(
			`(?<![A-Za-z0-9])${escapeRegExp(item.text)}(?![A-Za-z0-9])`,
			'g',
		);
		wholeWordPatterns.set(item, pattern);
	}
	return pattern;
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
		// An empty string can't hold a sent value.
		if (value === '') return value;
		let text = value;
		for (const item of sent) {
			scrubWorkLeft -= text.length + PASS_COST;
			if (scrubWorkLeft < 0) throw new ScrubBudgetSpent();
			text = item.wholeWord
				? text.replace(wholeWordPattern(item), REDACTED)
				: text.split(item.text).join(REDACTED);
		}
		return text;
	}
	// A sent number (a coordinate, a phone number) can come back as a JSON
	// number; only an exact match is replaced.
	if (typeof value === 'number' && sentTexts(sent).has(String(value))) {
		return REDACTED;
	}
	if (Array.isArray(value)) {
		return value.map((item) => scrubSent(item, sent, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field is scrubbed by its own type.
		const result: Record<string, unknown> = {};
		// Counted, not taken from the result: a count of its keys per renamed key
		// is quadratic in the number of keys.
		let renamed = 0;
		for (const [key, inner] of Object.entries(value)) {
			// A key can be caller data too (a field error keyed by an email).
			const name = scrubSent(key, sent, depth + 1) as string;
			let target = key;
			if (name !== key) {
				// Never over an existing field of the same object.
				do {
					target = `${REDACTED}#${renamed++}`;
				} while (Object.hasOwn(value, target) || Object.hasOwn(result, target));
			}
			result[target] = scrubSent(inner, sent, depth + 1);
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
 * `<base>/contact/enrich/bulk?silentFail=…` → `<base>/contact/enrich/bulk?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = FULLENRICH_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/contact/enrich/bulk?silentFail=…` → `https://…/contact/enrich/bulk?[REDACTED]`. */
export function withoutQuery(url: string): string {
	const mark = url.indexOf('?');
	return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
}

/** Fields an error body may use to echo back what was sent. */
const ECHO_KEYS = new Set(['value', 'values', 'input', 'received', 'params']);

/** Drops fields a validation error may use to echo back what was sent. */
// `unknown` because the error body is untrusted provider JSON.
/** The key as given, and as a header sends it (without surrounding whitespace). */
function sentKeyForms(key: string): SentString[] {
	const trimmed = key.replace(/^[\t\n\r ]+|[\t\n\r ]+$/g, '');
	return [key, ...(trimmed && trimmed !== key ? [trimmed] : [])].map(
		(text) => ({ text, wholeWord: false }),
	);
}

function withoutEchoedValues(body: unknown, depth = 0): unknown {
	copyValuesLeft -= 1;
	if (copyValuesLeft < 0) throw new ScrubBudgetSpent();
	if (typeof body === 'string') {
		scrubWorkLeft -= body.length;
		if (scrubWorkLeft < 0) throw new ScrubBudgetSpent();
		return body;
	}
	if (typeof body !== 'object' || body === null) return body;
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (Array.isArray(body)) {
		// `unknown` because each item keeps its own type.
		const copy: unknown[] = [];
		for (const item of body) copy.push(withoutEchoedValues(item, depth + 1));
		return copy;
	}
	// `unknown` because each field keeps its own type.
	const fields = body as Record<string, unknown>;
	// `unknown` because each field keeps its own type.
	const result: Record<string, unknown> = {};
	for (const key in fields) {
		if (!Object.hasOwn(fields, key) || ECHO_KEYS.has(key)) continue;
		scrubWorkLeft -= key.length;
		result[key] = withoutEchoedValues(fields[key], depth + 1);
	}
	return result;
}

/** Most values copied out of one error body; a larger body is withheld. */
const MAX_ERROR_VALUES = 10_000;

/** Values the running copy may still take. */
let copyValuesLeft = 0;

/** Stands for an error body past the copy budget. */
const TOO_LARGE = Symbol('error body too large');

/** The error body without echoed fields, or TOO_LARGE once the copy passes its budget. */
// `unknown` because the error body is untrusted provider JSON.
function boundedCopy(body: unknown): unknown {
	copyValuesLeft = MAX_ERROR_VALUES;
	scrubWorkLeft = MAX_SCRUB_WORK;
	try {
		return withoutEchoedValues(body);
	} catch (copyError) {
		if (!(copyError instanceof ScrubBudgetSpent)) throw copyError;
		return TOO_LARGE;
	}
}

/**
 * A fixed reason phrase per status. The transport's own phrase is provider
 * text the scrub does not cover, so it is not forwarded.
 */
const STATUS_LABELS: Readonly<Record<number, string>> = {
	400: 'Bad Request',
	401: 'Unauthorized',
	402: 'Payment Required',
	403: 'Forbidden',
	404: 'Not Found',
	405: 'Method Not Allowed',
	408: 'Request Timeout',
	409: 'Conflict',
	410: 'Gone',
	413: 'Payload Too Large',
	415: 'Unsupported Media Type',
	422: 'Unprocessable Entity',
	429: 'Too Many Requests',
	500: 'Internal Server Error',
	502: 'Bad Gateway',
	503: 'Service Unavailable',
	504: 'Gateway Timeout',
};

function statusLabel(status: number): string {
	return (
		STATUS_LABELS[status] ?? (status >= 500 ? 'Server Error' : 'Request Failed')
	);
}
