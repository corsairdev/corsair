import { AuthMissingError } from 'corsair/core';
import type { OpenAPIConfig, RateLimitConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Teamleader Focus API (https://developer.focus.teamleader.eu/docs/general-principles):
 * every method is `POST https://api.focus.teamleader.eu/<resource>.<action>` with a JSON
 * body, authorized with an OAuth access token as `Authorization: Bearer <token>`.
 */
export const TEAMLEADER_API_BASE = 'https://api.focus.teamleader.eu';
export const TEAMLEADER_OAUTH_AUTH_URL =
	'https://focus.teamleader.eu/oauth2/authorize';
export const TEAMLEADER_OAUTH_TOKEN_URL =
	'https://focus.teamleader.eu/oauth2/access_token';

export const TEAMLEADER_DEFAULT_TIMEOUT_MS = 60_000;

const NO_DEK_ERROR_PATTERN = /no dek found/i;

/**
 * Reads a stored value. `ctx.keys.get_*()` throws, rather than returning
 * null, when the account has no DEK at all: a valid state for an account that
 * passes the token in plugin options. Anything else thrown is a real failure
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
export type TeamleaderCallContext = { key: string };

export type TeamleaderRequest = {
	/** The method's route, such as `/contacts.list`. */
	path: string;
	// `unknown` because each field of a body is a validated JSON value.
	body: Record<string, unknown>;
	/**
	 * Caller strings that aren't values the transport can see (map keys such
	 * as custom field ids used as keys). Scrubbed from error bodies like the
	 * values sent.
	 */
	sensitive?: string[];
};

function configFor(key: string) {
	return {
		BASE: TEAMLEADER_API_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: TEAMLEADER_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Teamleader allows 200 calls per minute per integration and account, counted
 * over a sliding minute, and answers 429 over it (General Principles). Its
 * `x-ratelimit-reset` is an ISO time, which core's reset parser (epoch
 * numbers) can't read, so a 429 waits 10, 20 and 40 seconds: 70 seconds in
 * all, past the end of any sliding minute. A `Retry-After`, if sent, wins.
 */
export const TEAMLEADER_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 10_000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
		remaining: 'x-ratelimit-remaining',
		limit: 'x-ratelimit-limit',
	},
};

/**
 * Sends one Teamleader call through core's transport, which retries a 429
 * (see above) and raises `ApiError` with the status.
 */
export async function makeTeamleaderRequest(
	ctx: TeamleaderCallContext,
	options: TeamleaderRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('teamleader', 'oauth_2');
	}
	try {
		return await request<unknown>(
			configFor(ctx.key),
			{
				method: 'POST',
				url: options.path,
				body: options.body,
				mediaType: 'application/json',
			},
			{ rateLimitConfig: TEAMLEADER_RATE_LIMIT_CONFIG },
		);
	} catch (error) {
		if (error instanceof ApiError) {
			throw withoutRequestData(error, ctx.key, options.sensitive);
		}
		throw error;
	}
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Teamleader Focus holds a
 * company's CRM, quotations, invoices, projects and planning, so the error is
 * rebuilt without it (and without request headers, which carry the token),
 * keeping the status and rate-limit fields the error handlers and core's
 * retries read. Strings the call sent are also scrubbed from the error body,
 * in case Teamleader quotes them back.
 *
 * Core also writes a bare status text ("Bad Request") for the common
 * statuses, which hides Teamleader's reason. The message is rebuilt from the
 * error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	sensitive: readonly string[] = [],
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sensitive
			.filter((text) => text.length >= 2)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(error.request.body),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(error.body), sent);
	const message = teamleaderErrorMessage(error.status, error.statusText, body);
	return new ApiError(
		{
			...error.request,
			body: error.request.body === undefined ? undefined : REDACTED,
			formData: undefined,
			headers: undefined,
			path: undefined,
			query: undefined,
		},
		{
			url: routeUrl(error.url, error.request.url),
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
		return textOf(inner.title) ?? textOf(inner.message) ?? textOf(inner.detail);
	}
	if (Array.isArray(value)) {
		const parts = value
			.map((item) => textOf(item))
			.filter((part): part is string => typeof part === 'string')
			.slice(0, 5);
		return parts.length > 0 ? parts.join('; ') : undefined;
	}
	return undefined;
}

/**
 * The reason in a Teamleader error body, `{ "errors": [{ "title": ... }] }`
 * (General Principles), or `message`/`error` from a front server. A bare text
 * body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function teamleaderErrorMessage(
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
		textOf(fields.errors) ?? textOf(fields.message) ?? textOf(fields.error);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `Teamleader ${status}: ${reason || statusText || 'request failed'}`;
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
	/pass|secret|token|credential|key$|otp|code$|phone|number|email|address|iban|bic|vat/i;

type SentString = { text: string; wholeWord: boolean };

/**
 * Every string the JSON body sent, longest first, so a message that quotes
 * one back loses it while keeping its reason. Any of them can be customer data
 * (a name, an email address), so length doesn't exempt one; short ones are
 * matched as whole words, so they can't take out letters or digits inside
 * other words.
 */
// `unknown` because the sent body is any validated JSON.
function sentStrings(body: unknown): SentString[] {
	const found = new Map<string, boolean>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (value: unknown, depth: number, secret: boolean) => {
		// Deep enough for any request body a method takes; still bounded.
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
	visit(body, 0, false);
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

/** The method the call took (`<base>/contacts.list`); Teamleader takes no query string. */
export function routeUrl(url: string, route: string | undefined): string {
	if (typeof route === 'string' && route.startsWith('/')) {
		return `${TEAMLEADER_API_BASE}${route}`;
	}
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
