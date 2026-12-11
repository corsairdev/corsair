import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { OdooAuthOptions, OdooStoredKeys, OdooTarget } from './auth';
import { requestTarget, targetFor } from './auth';

/**
 * Odoo's JSON-2 API (https://www.odoo.com/documentation/19.0/developer/reference/external_api.html),
 * new in Odoo 19.0: `POST /json/2/<model>/<method>` on the customer's own
 * server, with the API key as `Authorization: bearer <key>` and
 * `X-Odoo-Database` when the server hosts several databases.
 */
/** Error URLs show this host when a call failed before its server was known. */
export const ODOO_UNKNOWN_BASE = 'https://{url}';

export const ODOO_DEFAULT_TIMEOUT_MS = 60_000;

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
export type OdooCallContext = {
	key: string;
	options: OdooAuthOptions;
	keys?: OdooStoredKeys;
	tenantId?: string;
	[requestTarget]?: OdooTarget;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeOdooPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Odoo path value');
	}
	return encodeURIComponent(value);
}

export type OdooRequest = {
	/** Every documented route is a POST. */
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	/** The route with `{model}` where the model is the caller's, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	/** The method's named arguments. */
	// `unknown` because each argument keeps its validated JSON type.
	body: Record<string, unknown>;
	timeoutMs?: number;
	/**
	 * Caller strings the transport can't see as values: map keys (in `vals`
	 * and `context`). Scrubbed from error bodies like the values sent, unless
	 * they are field names.
	 */
	sensitive?: string[];
};

/**
 * The account's Odoo server and database: what the key builder resolved for
 * this call, else the stored values (the `url` and `database` options for the
 * default tenant).
 */
export async function targetOf(ctx: OdooCallContext): Promise<OdooTarget> {
	const target = ctx[requestTarget] ?? (await targetFor(ctx));
	if (!target) {
		throw new AuthMissingError(
			'odoo',
			'api_key',
			'Set the Odoo address (such as https://acme.odoo.com) with the key.',
		);
	}
	return target;
}

function configFor(target: OdooTarget, key: string, timeoutMs?: number) {
	return {
		BASE: target.origin,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeOdooPathValue,
		TIMEOUT: Math.ceil(timeoutMs ?? ODOO_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			Authorization: `bearer ${key}`,
			...(target.database ? { 'X-Odoo-Database': target.database } : {}),
		},
	} satisfies OpenAPIConfig;
}

/**
 * Odoo documents no rate limit for its external API and sends no rate-limit
 * headers. A 429 (from odoo.com's front servers or a proxy) is retried three
 * times by core, honouring `Retry-After` (seconds or an HTTP date), with a
 * backoff of 1, 2 and 4 seconds when the header is missing.
 */
export const ODOO_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

/**
 * Sends one Odoo call through core's transport, which retries a 429 three
 * times (honouring Retry-After) and raises `ApiError` with the status.
 */
export async function makeOdooRequest(
	ctx: OdooCallContext,
	options: OdooRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('odoo', 'api_key');
	}
	const target = await targetOf(ctx);
	const base = target.origin;
	const config = configFor(target, ctx.key, options.timeoutMs);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		body: options.body,
		mediaType: 'application/json',
	};
	try {
		return await request<unknown>(config, requestOptions, {
			rateLimitConfig: ODOO_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) {
			throw withoutRequestData(error, ctx.key, base, options.sensitive);
		}
		throw error;
	}
}

const REDACTED = '[REDACTED]';

/**
 * What an AccessError says instead of Odoo's text. Odoo's record rule message
 * names the API user and the records refused (`ir_rule.py`), which the call
 * never sent, so scrubbing can't remove them.
 */
export const ODOO_ACCESS_DENIED =
	'An access right or record rule refused this for the API user (the user and record names Odoo sends are left out)';

// `unknown` because an error body is untrusted provider JSON, narrowed below.
function withoutAccessDetails(body: unknown): unknown {
	if (typeof body !== 'object' || body === null || Array.isArray(body)) {
		return body;
	}
	// `unknown` because the body's fields are narrowed one by one.
	const fields = body as Record<string, unknown>;
	if (
		typeof fields.name !== 'string' ||
		!/(^|\.)AccessError$/.test(fields.name.trim())
	) {
		return body;
	}
	return { ...fields, message: ODOO_ACCESS_DENIED };
}

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Odoo databases hold customer business records, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Odoo quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Odoo's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = ODOO_UNKNOWN_BASE,
	sensitive: readonly string[] = [],
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		// Map keys in `vals` and `context` are field names, not caller data.
		...sensitive
			.filter((text) => text.length >= 2 && !ODOO_IDENTIFIER.test(text))
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	// The exception type is read before scrubbing: a caller value such as
	// `AccessError` in `context` would otherwise be scrubbed out of `name`.
	const body = scrubSent(
		withoutAccessDetails(withoutEchoedValues(error.body)),
		sent,
	);
	const message = odooErrorMessage(error.status, error.statusText, body);
	return new ApiError(
		{
			...error.request,
			body: error.request.body === undefined ? undefined : REDACTED,
			formData: undefined,
			headers: undefined,
			path: redactedValues(error.request.path),
			query: undefined,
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

/**
 * The reason in an Odoo error body: `message`, prefixed with the exception's
 * short name (`werkzeug.exceptions.Unauthorized` → `Unauthorized`,
 * `odoo.exceptions.MissingError` → `MissingError`). A bare text body counts
 * unless it is an HTML page (a proxy or a login page).
 */
// `unknown` because the body is untrusted provider JSON or text.
export function odooErrorMessage(
	status: number,
	statusText: string,
	body: unknown,
): string {
	const fields =
		typeof body === 'object' && body !== null && !Array.isArray(body)
			? // `unknown` because an error body's fields are narrowed one by one below.
				(body as Record<string, unknown>)
			: {};
	const kind =
		typeof fields.name === 'string'
			? fields.name.trim().split('.').pop()
			: undefined;
	let reason =
		typeof fields.message === 'string' && fields.message.trim().length > 0
			? fields.message.trim()
			: undefined;
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const head = kind ? `Odoo ${status} ${kind}` : `Odoo ${status}`;
	const text = `${head}: ${reason || statusText || 'request failed'}`;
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
 * Every string this call sent (JSON body, path values), longest
 * first, so a message that quotes one back loses it while keeping its reason.
 * Any of them can be user data (a name, an email address), so length doesn't exempt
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
	visit(withoutSchemaNames(request.body), 0, false);
	visit(withoutSchemaNames(request.path), 0, true);
	return [...found]
		.map(([text, wholeWord]) => ({ text, wholeWord }))
		.sort((a, b) => b.text.length - a.text.length);
}

/**
 * Body and path keys that hold Odoo's own names, not the caller's data: field
 * lists, sort order, `fields_get` attributes and the model. Odoo quotes them
 * in its errors (`Invalid field 'emial' on model 'res.partner'`), which is
 * the useful part, so they are not scrubbed.
 */
const SCHEMA_KEYS = new Set(['fields', 'order', 'attributes', 'model']);

/** Prefix domain operators. */
const DOMAIN_PREFIX = /^[&|!]$/;

/** Leaf operators (`=`, `>=`, `=?`, `ilike`, `not in`, `child_of`, `any!`). */
const LEAF_OPERATOR = /^(?:not )?[a-z_!=<>?]+$/;

/**
 * The sent values with Odoo's own names taken out: the keys above, and in a
 * domain the field path and operator of each `[field, operator, value]`
 * leaf, so only the compared values are scrubbed from an error.
 */
// `unknown` because the sent body and path values are any validated JSON.
function withoutSchemaNames(value: unknown): unknown {
	if (typeof value !== 'object' || value === null || Array.isArray(value)) {
		return value;
	}
	if (Object.getPrototypeOf(value) !== Object.prototype) return value;
	// `unknown` because each kept field keeps its validated type.
	const kept: Record<string, unknown> = {};
	for (const [key, inner] of Object.entries(value)) {
		if (SCHEMA_KEYS.has(key)) continue;
		kept[key] =
			key === 'domain' && Array.isArray(inner)
				? inner.flatMap((term) => {
						if (typeof term === 'string' && DOMAIN_PREFIX.test(term)) {
							return [];
						}
						if (
							Array.isArray(term) &&
							term.length === 3 &&
							typeof term[0] === 'string' &&
							typeof term[1] === 'string' &&
							LEAF_OPERATOR.test(term[1])
						) {
							return [term[2]];
						}
						return [term];
					})
				: inner;
	}
	return kept;
}

/** An Odoo field or context key (`partner_id`, `lang`): a name, never caller data. */
const ODOO_IDENTIFIER = /^[a-z_][a-z0-9_]*$/;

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
	// `unknown` because path values are validated scalars.
	values: Record<string, unknown> | undefined,
): Record<string, string> | undefined {
	if (values === undefined) return undefined;
	return Object.fromEntries(Object.keys(values).map((key) => [key, REDACTED]));
}

/**
 * The route the call took, without the caller's model:
 * `<base>/json/2/x_vendor.ledger/read` → `<base>/json/2/{model}/read`.
 * Odoo routes take no query string.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = ODOO_UNKNOWN_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		const mark = url.indexOf('?');
		return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
	}
	return `${base}${route}`;
}

/**
 * Fields left out of an Odoo error body: `arguments` repeats the message and
 * can quote values, `debug` is a server traceback (paths and code lines,
 * sometimes values), and `context` is the request's context (language, time
 * zone, user ids). `name` and `message` stay.
 */
const ECHO_KEYS = new Set([
	'arguments',
	'context',
	'debug',
	'timestamp',
	'value',
	'values',
	'input',
	'received',
	'params',
]);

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
