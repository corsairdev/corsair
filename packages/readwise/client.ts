import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Readwise's HTTP API (https://readwise.io/api_deets). Every route takes the account's API key in
 * the `Authorization` header as `Token <access token>`.
 */
export const READWISE_API_BASE = 'https://readwise.io/api';

export const READWISE_DEFAULT_TIMEOUT_MS = 60_000;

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
export type ReadwiseCallContext = {
	key: string;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeReadwisePathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Readwise path value');
	}
	return encodeURIComponent(value);
}

export type ReadwiseHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type ReadwiseRequest = {
	method: ReadwiseHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	/** The JSON body. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	/**
	 * Caller strings that aren't values the transport can see (map keys).
	 * Scrubbed from error bodies like the values sent.
	 */
	sensitive?: string[];
};

function configFor(base: string, key: string) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeReadwisePathValue,
		TIMEOUT: READWISE_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Token ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Readwise allows 240 requests a minute per token, and 20 or 50 a minute on
 * some routes (readwise.io/api_deets "Rate Limiting", readwise.io/reader_api);
 * a 429 carries `Retry-After` in seconds, which core waits out, up to three
 * times. Without the header the waits are 10, 20 and 40 seconds: 70 in all,
 * past the end of any one-minute window.
 */
export const READWISE_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 10_000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
		remaining: 'x-ratelimit-remaining',
		limit: 'x-ratelimit-limit',
		resetTime: 'x-ratelimit-reset',
	},
};

function mediaTypeFor(options: ReadwiseRequest): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

/**
 * Sends one Readwise call through core's transport, which retries a 429 three
 * times (honouring Retry-After) and raises `ApiError` with the status.
 */
export async function makeReadwiseRequest(
	ctx: ReadwiseCallContext,
	options: ReadwiseRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('readwise', 'api_key');
	}
	const base = READWISE_API_BASE;
	const config = configFor(base, ctx.key);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	try {
		return await request<unknown>(config, requestOptions, {
			rateLimitConfig: READWISE_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) {
			throw withoutRequestData(error, ctx.key, base, options.sensitive);
		}
		throw error;
	}
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Readwise accounts hold a person's reading, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Readwise quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Readwise's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = READWISE_API_BASE,
	sensitive: readonly string[] = [],
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sensitive
			.filter((text) => text.length >= 2)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(error.body), sent);
	const message = readwiseErrorMessage(error.status, error.statusText, body);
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
 * Django REST framework field errors, which the v2 routes answer a bad body
 * with: `{ "name": ["This field may not be blank."] }`, nested per list item
 * (`{ "highlights": [{}, { "text": [...] }] }`). Each message is read as
 * `field: message` (`highlights[1].text: ...`); the field names are the
 * plugin's own, never caller data.
 */
// `unknown` because an error body is any JSON.
function fieldErrorsOf(
	value: unknown,
	where: string,
	out: string[],
	depth = 0,
): void {
	if (out.length >= 5 || depth > 6) return;
	if (typeof value === 'string') {
		const text = value.trim();
		if (text) out.push(where ? `${where}: ${text}` : text);
		return;
	}
	if (Array.isArray(value)) {
		value.forEach((item, index) => {
			fieldErrorsOf(
				item,
				typeof item === 'string' ? where : `${where}[${index}]`,
				out,
				depth + 1,
			);
		});
		return;
	}
	if (typeof value === 'object' && value !== null) {
		for (const [name, inner] of Object.entries(value)) {
			fieldErrorsOf(inner, where ? `${where}.${name}` : name, out, depth + 1);
		}
	}
}

/**
 * The reason in a Readwise error body: `detail` (`{ "detail": "Not found." }`),
 * `message`, `error` or `errors`, else field errors (see fieldErrorsOf). A bare
 * text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function readwiseErrorMessage(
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
	if (!reason && typeof body === 'object' && body !== null) {
		const found: string[] = [];
		fieldErrorsOf(body, '', found);
		reason = found.length > 0 ? found.join('; ') : undefined;
	}
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `Readwise ${status}: ${reason || statusText || 'request failed'}`;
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
 * Any of them can be user data (a title, a note), so length doesn't exempt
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
			// Readwise may quote a value back trimmed, so both forms are scrubbed.
			for (const text of new Set([value, value.trim()])) {
				if (text.length >= (secret ? 1 : 2) && !found.has(text)) {
					found.set(text, text.length < WHOLE_WORD_BELOW);
				}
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

// The characters around an `@` that can belong to an address.
// Local-part characters (RFC 5322 atext and `.`), less `=` and `'`, so a
// `key=` prefix or an opening quote stays outside the address.
const LOCAL_CHAR = /[A-Za-z0-9._%+!#$&*/?^`{|}~-]/;
const LABEL_CHAR = /[A-Za-z0-9-]/;
/** The longest local part an address can have (RFC 5321). */
const MAX_LOCAL = 64;

/**
 * Replaces email addresses with `[email]`, as core does in the errors it
 * builds: an error reason can name a participant the call never sent. Each
 * `@` is widened to the address characters around it (so `email=a@b.test!`
 * loses the address but keeps `email=` and `!`), and a trailing `.` stays
 * outside. Each `@` looks at a bounded stretch before it, so long text stays
 * linear.
 */
function withoutEmails(text: string): string {
	let at = text.indexOf('@');
	if (at === -1) return text;
	let out = '';
	let copied = 0;
	while (at !== -1) {
		let start = at;
		if (text[at - 1] === '"') {
			// A quoted local part ("sam smith"@acme.test, "sam\"smith"@acme.test):
			// back to its opening quote, skipping escaped ones, looking at most
			// 64 characters back so long text stays linear.
			const floor = Math.max(copied, at - MAX_LOCAL - 2);
			for (let open = at - 2; open >= floor; open -= 1) {
				if (text[open] !== '"') continue;
				let slashes = 0;
				while (
					open - slashes - 1 >= floor &&
					text[open - slashes - 1] === '\\'
				) {
					slashes += 1;
				}
				if (slashes % 2 === 0) {
					start = open;
					break;
				}
			}
		} else {
			while (start > copied) {
				const before = text[start - 1] as string;
				// An apostrophe inside a local part (o'connor@acme.test) belongs to
				// it; one with no local-part character before it is a quote around
				// the address and stays outside.
				const inside =
					before === "'" &&
					start - 2 >= copied &&
					LOCAL_CHAR.test(text[start - 2] as string);
				if (!LOCAL_CHAR.test(before) && !inside) break;
				start -= 1;
			}
		}
		// The domain, label by label: a dot counts only between two labels,
		// so `acme.test...already` and `acme.test.` end at `test`.
		let end = at + 1;
		let labels = 0;
		for (let next = end; ; ) {
			let stop = next;
			while (stop < text.length && LABEL_CHAR.test(text[stop] as string)) {
				stop += 1;
			}
			if (stop === next) break;
			labels += 1;
			end = stop;
			if (text[stop] !== '.' || !LABEL_CHAR.test(text[stop + 1] ?? '')) break;
			next = stop + 1;
		}
		if (start < at && labels >= 2) {
			out += `${text.slice(copied, start)}[email]`;
			copied = end;
		}
		at = text.indexOf('@', Math.max(end, at + 1));
	}
	return out + text.slice(copied);
}

/**
 * Replaces every sent string inside an error body with [REDACTED], and every
 * email address with [email].
 */
// `unknown` because the error body is untrusted provider JSON.
function scrubSent(value: unknown, sent: SentString[], depth = 0): unknown {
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
		return withoutEmails(text);
	}
	if (Array.isArray(value)) {
		return value.map((item) => scrubSent(item, sent, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field is scrubbed by its own type.
		const result: Record<string, unknown> = {};
		let masked = 0;
		for (const [key, inner] of Object.entries(value)) {
			// A key can be caller data too (a field error keyed by an email).
			const name = scrubSent(key, sent, depth + 1) as string;
			result[name === key ? key : `${REDACTED}#${masked++}`] = scrubSent(
				inner,
				sent,
				depth + 1,
			);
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
 * `<base>/v2/auth/?limit=5` → `<base>/v2/auth/?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = READWISE_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/v2/auth/?query=…` → `https://…/v2/auth/?[REDACTED]`. */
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
