import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Pinterest's HTTP API (https://github.com/pinterest/api-description (v5/openapi.yaml 5.32.0 @ 5c6c1fc9a6db)). Every route takes the connected user's OAuth access token as a Bearer token in
 * the `Authorization` header.
 */
export const PINTEREST_API_BASE = 'https://api.pinterest.com/v5';

export const PINTEREST_DEFAULT_TIMEOUT_MS = 60_000;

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
export type PinterestCallContext = {
	tenantId?: string;
	key: string;
	options: { baseUrl?: string };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodePinterestPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Pinterest path value');
	}
	return encodeURIComponent(value);
}

export type PinterestHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type PinterestRequest = {
	method: PinterestHttpMethod;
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
	 * (metadata keys). Scrubbed from error bodies like the values sent.
	 */
	sensitive?: string[];
};

function configuredBaseUrl(ctx: PinterestCallContext): string | undefined {
	return (ctx.tenantId ?? 'default') === 'default'
		? ctx.options.baseUrl?.trim()
		: undefined;
}

/** The API base: the plugin's `baseUrl` option (Pinterest's ads sandbox, `https://api-sandbox.pinterest.com/v5`), else Pinterest's own. */
export function baseUrlOf(ctx: PinterestCallContext): string {
	const configured = configuredBaseUrl(ctx);
	if (!configured) return PINTEREST_API_BASE;
	const url = new URL(configured);
	if (url.href.includes('?') || url.href.includes('#')) {
		throw new Error('Pinterest baseUrl cannot include a query or fragment');
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'Pinterest baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	return withoutTrailingSlashes(configured);
}

/** `url` without its trailing slashes (a loop: CodeQL flags `/\/+$/` on input as slow). */
function withoutTrailingSlashes(url: string): string {
	let end = url.length;
	while (end > 0 && url[end - 1] === '/') end--;
	return url.slice(0, end);
}

function configFor(base: string, key: string, timeoutMs?: number) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodePinterestPathValue,
		TIMEOUT: Math.ceil(timeoutMs ?? PINTEREST_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Pinterest answers a 429 with `x-ratelimit-reset`, the seconds until the
 * window resets (https://developers.pinterest.com/docs/reference/rate-limits/),
 * read here as the wait. Standard access counts per second and per minute;
 * Trial access counts 1,000 requests a day per app. Core's retry is off
 * because it would wait out any reset with no cap: `makePinterestRequest`
 * retries a 429 itself when the window resets within a minute, and raises a
 * spent daily quota at once.
 */
export const PINTEREST_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'x-ratelimit-reset',
		limit: 'x-ratelimit-limit',
		remaining: 'x-ratelimit-remaining',
	},
};

/** How many times a 429 is retried when its window resets within a minute. */
export const PINTEREST_RATE_LIMIT_RETRIES = 3;

/** The longest wait for a 429; a later reset is a spent daily quota. */
export const PINTEREST_MAX_RATE_LIMIT_WAIT_MS = 60_000;

/**
 * The wait before retry `retry` (0-based) of a failed call, or undefined to
 * raise it: only a 429 is retried, after `x-ratelimit-reset` seconds (1, 2
 * and 4 s when the header is missing), and never when the reset is more than
 * a minute away.
 */
export function pinterestRateLimitWait(
	error: ApiError,
	retry: number,
): number | undefined {
	if (error.status !== 429 || retry >= PINTEREST_RATE_LIMIT_RETRIES) {
		return undefined;
	}
	const wait =
		error.retryAfter ||
		PINTEREST_RATE_LIMIT_CONFIG.initialRetryDelay *
			PINTEREST_RATE_LIMIT_CONFIG.backoffMultiplier ** retry;
	return wait > PINTEREST_MAX_RATE_LIMIT_WAIT_MS ? undefined : wait;
}

function mediaTypeFor(options: PinterestRequest): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

export async function makePinterestRequest(
	ctx: PinterestCallContext,
	options: PinterestRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('pinterest', 'api_key');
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
		mediaType: mediaTypeFor(options),
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	for (let retry = 0; ; retry++) {
		try {
			return await request<unknown>(config, requestOptions, {
				rateLimitConfig: PINTEREST_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			if (!(error instanceof ApiError)) throw error;
			const wait = pinterestRateLimitWait(error, retry);
			if (wait !== undefined) {
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			throw withoutRequestData(
				error,
				ctx.key,
				base,
				options.sensitive,
				options.query,
			);
		}
	}
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * An email address anywhere in a string (the shape core masks in its own
 * messages). A match only starts where a run of address characters starts
 * (addresses joined by `+`, as in `a@x.com+b@y.org`, are one match),
 * so a long run without `@` is scanned once, not once per character.
 */
const EMAIL_ADDRESS =
	/(?<![A-Za-z0-9._%+-])[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}(?:\+[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,})*/g;

/** Strings (and keys) longer than this are replaced whole, before any matching. */
const MAX_MASKED_LENGTH = 4_096;

/**
 * A phone number anywhere in a string: one written with `+` and 8 or more
 * digits (one that runs into more digits, such as an extension or a second
 * number, is masked whole), or a North American `(NNN) NNN-NNNN` /
 * `NNN-NNN-NNNN`. A bare run of digits is left alone, since ids look the same.
 */
const PHONE_NUMBER =
	/(?<![\w+])(?:\+\d[\d\s().-]{6,20}\d|\(\d{3}\)\s?\d{3}[-.\s]\d{4}|\d{3}[-.]\d{3}[-.]\d{4})(?!\w)/g;

function maskText(text: string): string {
	if (text.length > MAX_MASKED_LENGTH) return REDACTED;
	return text
		.replace(EMAIL_ADDRESS, '[email]')
		.replace(PHONE_NUMBER, (found) => {
			if (!found.startsWith('+')) return '[phone]';
			const digits = found.replace(/\D/g, '').length;
			return digits >= 8 ? '[phone]' : found;
		});
}

/**
 * Masks every email address and phone number left in an error body, keys
 * included. A call can send several addresses in one string, and the provider
 * may quote back just one of them, which the scrub of sent values can't match;
 * a contact's details can come back on a call that never sent them.
 */
// `unknown` because error bodies are untrusted provider JSON.
function maskEmails(value: unknown, depth = 0): unknown {
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (typeof value === 'string') return maskText(value);
	if (Array.isArray(value)) {
		return value.map((item) => maskEmails(item, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field is masked by its own type.
		const result: Record<string, unknown> = {};
		// The keys as they came are reserved first, so a renamed key never takes
		// one (a body can carry a literal `[email]#0` too).
		const taken = new Set(Object.keys(value));
		let renamed = 0;
		for (const [key, inner] of Object.entries(value)) {
			const name = maskText(key);
			let target = key;
			if (name !== key) {
				do {
					target = `${name}#${renamed++}`;
				} while (taken.has(target));
				taken.add(target);
			}
			result[target] = maskEmails(inner, depth + 1);
		}
		return result;
	}
	return value;
}

/**
 * Core keeps the sent body on `ApiError.request`. A Pinterest request can contain customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Pinterest quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Pinterest's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = PINTEREST_API_BASE,
	sensitive: readonly string[] = [],
	originalQuery?: Record<string, unknown>,
): ApiError {
	const sent = [
		// The key as configured and with HTTP whitespace trimmed (what the header sends).
		...[key, key?.replace(/^[\t\n\r ]+|[\t\n\r ]+$/g, '')]
			.filter(
				(form, index, all): form is string =>
					form !== undefined && form.length >= 4 && all.indexOf(form) === index,
			)
			.map((form) => ({ text: form, wholeWord: false })),
		...sensitive
			.filter((text) => text.length >= 2)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings({
			...error.request,
			query: originalQuery ?? error.request.query,
		}),
	];
	// Contacts are masked first (below), so a sent value with an email or phone
	// in it comes back with the contact masked: that form is scrubbed too.
	const maskedForms = sent.flatMap((item) => {
		const masked = maskText(item.text);
		return masked !== item.text &&
			masked !== REDACTED &&
			/\w/.test(masked.replace(/\[(?:email|phone)\]/g, ''))
			? [{ ...item, text: masked }]
			: [];
	});
	sent.push(...maskedForms);
	sent.sort((a, b) => b.text.length - a.text.length);
	// Contacts are masked before sent values are scrubbed (scrub_r2): a short
	// sent value can't split a phone first, and an over-long string is
	// replaced before the per-value scan.
	const body = scrubSent(maskEmails(withoutEchoedValues(error.body)), sent);
	// A proxy can put anything in the reason phrase, which becomes the message
	// when the body has no reason.
	const statusText = String(scrubSent(maskText(error.statusText ?? ''), sent));
	const message = pinterestErrorMessage(error.status, statusText, body);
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
			statusText: statusText,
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

/**
 * A validation entry's location (`loc` or `path` segments), or undefined when a
 * segment isn't a string or number.
 */
// `unknown` because the segments come from untrusted provider JSON.
function locationText(parts: unknown[]): string | undefined {
	return parts.every(
		(part) => typeof part === 'string' || typeof part === 'number',
	)
		? parts.join('.')
		: undefined;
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

/**
 * The reason in a Pinterest error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function pinterestErrorMessage(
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
	const text = `Pinterest ${status}: ${reason || statusText || 'request failed'}`;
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
 * Any of them can be user data (a name, a note), so length doesn't exempt
 * one; short ones are matched as whole words, so they can't take out letters
 * or digits inside other words.
 */
/** A field that names an id or ids (`id`, `draft_id`, `payment_ids`, `shopId`). */
const ID_KEY = /(?:^|_)ids?$|[a-z]Ids?$/;

function sentStrings(request: ApiError['request']): SentString[] {
	const found = new Map<string, boolean>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (
		value: unknown,
		depth: number,
		secret: boolean,
		id = false,
	) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			if (value.length >= (secret ? 1 : 2) && !found.has(value)) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			return;
		}
		// A number counts when its field is secret, or names an id (6+ digits:
		// shorter ones are more likely codes and counts).
		if (
			typeof value === 'number' &&
			(secret || (id && Number.isInteger(value) && value >= 100_000))
		) {
			const text = String(value);
			if (!found.has(text)) found.set(text, true);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, secret, id);
			return;
		}
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				visit(
					inner,
					depth + 1,
					secret || SECRET_KEY.test(key),
					ID_KEY.test(key),
				);
			}
		}
	};
	if (
		typeof request.body === 'string' &&
		request.mediaType === 'application/x-www-form-urlencoded'
	) {
		for (const [key, value] of new URLSearchParams(request.body)) {
			const secret = SECRET_KEY.test(key);
			visit(value, 1, secret);
			// A list is sent as one comma-separated value.
			if (value.includes(',')) visit(value.split(','), 1, secret);
		}
	} else {
		visit(request.body, 0, false);
	}
	visit(request.query, 0, false);
	// A list sent in the query goes as one comma-separated value.
	for (const value of Object.values(request.query ?? {})) {
		if (typeof value === 'string' && value.includes(',')) {
			visit(value.split(','), 1, false);
		}
	}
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
	// An id the call sent as text, echoed back as a JSON number ("180512345"
	// sent, 180512345 back). Six digits or more only: a shorter number is more
	// likely a fault code than a value the call sent.
	if (
		typeof value === 'number' &&
		Number.isInteger(value) &&
		value >= 100_000 &&
		sent.some(
			(item) =>
				item.text === String(value) ||
				// Past 2^53 JSON parsing rounds the echo, so compare as numbers.
				(/^\d{16,}$/.test(item.text) && Number(item.text) === value),
		)
	) {
		return REDACTED;
	}
	if (Array.isArray(value)) {
		return value.map((item) => scrubSent(item, sent, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field is scrubbed by its own type.
		const result: Record<string, unknown> = {};
		// The keys as they came are reserved first, so a renamed key never takes
		// one (a body can carry a literal `[REDACTED]#0` too).
		const taken = new Set(Object.keys(value));
		let renamed = 0;
		for (const [key, inner] of Object.entries(value)) {
			// A key can be caller data too (a field error keyed by an email).
			const name = scrubSent(key, sent, depth + 1) as string;
			let target = key;
			if (name !== key) {
				do {
					target = `${REDACTED}#${renamed++}`;
				} while (taken.has(target));
				taken.add(target);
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
 * `<base>/ad_accounts/abc/ab_tests/{ab_test_id}?limit=5` → `<base>/ad_accounts/{ad_account_id}/ab_tests/{ab_test_id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = PINTEREST_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/route?query=…` → `https://…/route?[REDACTED]`. */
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
