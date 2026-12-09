import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { WufooAuthOptions, WufooStoredKeys } from './auth';
import { requestSubdomain, subdomainFor, wufooOrigin } from './auth';

/**
 * Wufoo's REST API v3 (https://wufoo.github.io/docs/). Each account has its
 * own host, `<subdomain>.wufoo.com`; every route sits under `/api/v3`, ends in
 * `.json` and takes the account's API key as the HTTP Basic user name.
 */
export const WUFOO_API_PATH = '/api/v3';

/** Error URLs show this host when a call failed before its subdomain was known. */
export const WUFOO_UNKNOWN_BASE = `https://{subdomain}.wufoo.com${WUFOO_API_PATH}`;

export const WUFOO_DEFAULT_TIMEOUT_MS = 60_000;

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
export type WufooCallContext = {
	key: string;
	options: WufooAuthOptions;
	keys?: WufooStoredKeys;
	tenantId?: string;
	[requestSubdomain]?: string;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeWufooPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Wufoo path value');
	}
	return encodeURIComponent(value);
}

export type WufooHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type WufooRequest = {
	method: WufooHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A form-encoded body (`application/x-www-form-urlencoded`), the only kind Wufoo takes. */
	body?: string;
	timeoutMs?: number;
	/**
	 * Caller strings that aren't values the transport can see (map keys).
	 * Scrubbed from error bodies like the values sent.
	 */
	sensitive?: string[];
};

/**
 * The account's Wufoo API base: the subdomain the key builder resolved for
 * this call, else the stored subdomain (the `subdomain` option for the default
 * tenant).
 */
export async function baseUrlOf(ctx: WufooCallContext): Promise<string> {
	const subdomain = ctx[requestSubdomain] ?? (await subdomainFor(ctx));
	if (!subdomain) {
		throw new AuthMissingError(
			'wufoo',
			'api_key',
			'Set the Wufoo account subdomain (acme for acme.wufoo.com) with the key.',
		);
	}
	return `${wufooOrigin(subdomain)}${WUFOO_API_PATH}`;
}

/** The Basic password Wufoo's docs use; Wufoo ignores it. */
const WUFOO_BASIC_PASSWORD = 'footastic';

function configFor(base: string, key: string, timeoutMs?: number) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: (value: string) => encodeWufooPathValue(value),
		TIMEOUT: Math.ceil(timeoutMs ?? WUFOO_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			// Wufoo reads the key as the user name and ignores the password; its
			// docs send `footastic`.
			Authorization: `Basic ${Buffer.from(`${key}:${WUFOO_BASIC_PASSWORD}`, 'utf8').toString('base64')}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * No retries. Wufoo's 429 ("Slow Down") says "Try again in a few minutes",
 * and entry submissions are limited to 50 per user in a 5 minute sliding
 * window, so a retry seconds later would fail the same way; the daily limit
 * answers 421, which is never retried. The error carries the status and any
 * Retry-After for the caller.
 */
export const WUFOO_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

/**
 * Sends one Wufoo call through core's transport, which raises `ApiError` with
 * the status (a 429 included: see WUFOO_RATE_LIMIT_CONFIG).
 */
export async function makeWufooRequest(
	ctx: WufooCallContext,
	options: WufooRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('wufoo', 'api_key');
	}
	const base = await baseUrlOf(ctx);
	const config = configFor(base, ctx.key, options.timeoutMs);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
		...(options.body === undefined
			? {}
			: { mediaType: 'application/x-www-form-urlencoded' }),
	};
	try {
		return await request<unknown>(config, requestOptions, {
			rateLimitConfig: WUFOO_RATE_LIMIT_CONFIG,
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
 * Core keeps the sent body on `ApiError.request`. Wufoo entries hold whatever people typed into a form (names, emails, addresses, payments), so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Wufoo quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Wufoo's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = WUFOO_UNKNOWN_BASE,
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
	const message = wufooErrorMessage(error.status, error.statusText, body);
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

/** What each status means on Wufoo ("HTTP Status Codes" in its docs), added to Wufoo's own text. */
const STATUS_HINTS: Readonly<Record<number, string>> = {
	401: 'check the API key and the account subdomain',
	402: 'this needs a paid Wufoo plan',
	421: "the plan's daily API request limit is used up; it frees up over 24 hours",
	429: 'too many requests (entries.submit: 50 per user in 5 minutes); try again in a few minutes',
};

/**
 * Wufoo's error body: `{ Text, HTTPCode }`, sent as text/html, so core hands
 * it over as a string. Anything else gives no fields.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function wufooErrorFields(body: unknown): Record<string, unknown> {
	let value = body;
	if (typeof body === 'string' && body.trim().startsWith('{')) {
		try {
			value = JSON.parse(body);
		} catch {
			return {};
		}
	}
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? // `unknown` because an error body's fields are narrowed one by one below.
			(value as Record<string, unknown>)
		: {};
}

/**
 * The reason in a Wufoo error: `Text` ("Invalid identifier.", "Payment
 * Required."), else a plain text body such as the 401's "You must
 * authenticate to get at the goodies.", plus what the status means. An HTML
 * page is never quoted.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function wufooErrorMessage(
	status: number,
	statusText: string,
	body: unknown,
): string {
	const fields = wufooErrorFields(body);
	let reason =
		typeof fields.Text === 'string' && fields.Text.trim().length > 0
			? fields.Text.trim()
			: undefined;
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<') && !text.startsWith('{')) {
			reason = text;
		}
	}
	const hint = STATUS_HINTS[status];
	const base = reason || statusText || 'request failed';
	const text = `Wufoo ${status}: ${hint ? `${base} (${hint})` : base}`;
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
 * Every string this call sent (form values, query values, path values), longest
 * first, so a message that quotes one back loses it while keeping its reason.
 * Any of them can be user data (a name, an email), so length doesn't exempt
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
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				visit(inner, depth + 1, secret || SECRET_KEY.test(key));
			}
		}
	};
	// A form-encoded body: each value, under its own field name.
	visit(
		typeof request.body === 'string'
			? Object.fromEntries(new URLSearchParams(request.body))
			: request.body,
		0,
		false,
	);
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
 * `<base>/forms/abc/entries.json?pageSize=5` → `<base>/forms/{identifier}/entries.json?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = WUFOO_UNKNOWN_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/forms/abc/entries.json?query=…` → `https://…/forms/abc/entries.json?[REDACTED]`. */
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
