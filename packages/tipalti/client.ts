import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { TipaltiEnvironment } from './auth';
import {
	forgetTipaltiToken,
	tipaltiApiBase,
	tipaltiCredentialOf,
} from './auth';

/**
 * Tipalti's REST API in production (https://documentation.tipalti.com/). The
 * sandbox is api-sb.tipalti.com; the account's `environment` picks one, and
 * every route takes a Bearer access token minted in auth.ts.
 */
export const TIPALTI_API_BASE = 'https://api-p.tipalti.com';

export const TIPALTI_DEFAULT_TIMEOUT_MS = 60_000;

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
export type TipaltiCallContext = {
	key: string;
	tenantId?: string;
	options: { baseUrl?: string };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeTipaltiPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Tipalti path value');
	}
	return encodeURIComponent(value);
}

export type TipaltiHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type TipaltiRequest = {
	method: TipaltiHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** The content type of a raw body. */
	mediaType?: string;
	/** Enum values and field names the caller sent: left in error bodies, so the vendor's reason survives (Y49). */
	plain?: string[];
};

/** The API base: the plugin's `baseUrl` option (a proxy), else the host of the account's environment. */
export function baseUrlOf(
	ctx: TipaltiCallContext,
	environment: TipaltiEnvironment = 'production',
): string {
	const configured =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.baseUrl?.trim()
			: undefined;
	if (!configured) return tipaltiApiBase(environment);
	const url = new URL(configured);
	if (url.href.includes('?') || url.href.includes('#')) {
		throw new Error('Tipalti baseUrl cannot include a query or fragment');
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'Tipalti baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	return configured.replace(/\/+$/, '');
}

function configFor(base: string, key: string) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeTipaltiPathValue,
		TIMEOUT: TIPALTI_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core sleeps any `Retry-After` in full, however long (an hourly or daily
 * reset), so it sends each request once (`maxRetries: 0`) and
 * `makeTipaltiRequest` retries a 429 itself: up to three times, after
 * `Retry-After` (seconds) or 1, 2 and 4 seconds, and never when the wait would
 * pass a minute. That 429 reaches the caller at once with its `retryAfter`.
 * Tipalti allows 1,500 calls a minute and sends `Retry-After` in seconds
 * with its 429 (documentation.tipalti.com/reference/rate-limiting).
 */
export const TIPALTI_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
		remaining: 'x-rate-limit-remaining',
		limit: 'x-rate-limit-limit',
		resetTime: 'x-rate-limit-reset',
	},
};

/** How many times a 429 is retried. */
export const TIPALTI_MAX_RETRIES = 3;

/** The longest wait before a retry; a longer `Retry-After` fails at once. */
export const TIPALTI_MAX_RETRY_WAIT_MS = 60_000;

/**
 * The longest one call waits in all its retries together (Y64): a call
 * that blocks for minutes looks hung, so past this the error goes back.
 */
export const TIPALTI_MAX_TOTAL_RETRY_WAIT_MS = 60_000;

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: not a 429, out of retries, a wait past a minute.
 */
export function tipaltiRetryWaitMs(
	error: ApiError,
	attempt: number,
): number | undefined {
	if (error.status !== 429 || attempt > TIPALTI_MAX_RETRIES) return undefined;
	const wait = error.retryAfter ?? 1000 * 2 ** (attempt - 1);
	return wait > TIPALTI_MAX_RETRY_WAIT_MS ? undefined : wait;
}

function mediaTypeFor(options: TipaltiRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

/**
 * Sends one Tipalti call through core's transport; retries a 429 as
 * `tipaltiRetryWaitMs` allows and raises `ApiError` with the status.
 */
export async function makeTipaltiRequest(
	ctx: TipaltiCallContext,
	options: TipaltiRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('tipalti', 'api_key');
	}
	const credential = tipaltiCredentialOf(ctx.key);
	const base = baseUrlOf(ctx, credential.environment);
	const config = configFor(base, credential.accessToken);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
	};
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		try {
			return await request<unknown>(config, requestOptions, {
				rateLimitConfig: TIPALTI_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			const wait =
				error instanceof ApiError
					? tipaltiRetryWaitMs(error, attempt)
					: undefined;
			if (
				wait !== undefined &&
				waited + wait <= TIPALTI_MAX_TOTAL_RETRY_WAIT_MS
			) {
				waited += wait;
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			// Y63: a refused token is minted again on the next call.
			if (error instanceof ApiError && error.status === 401) {
				forgetTipaltiToken(credential.accessToken);
			}
			if (error instanceof ApiError) {
				throw withoutRequestData(
					error,
					credential.accessToken,
					base,
					options.plain,
				);
			}
			throw error;
		}
	}
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Tipalti requests and responses carry private finance data (payees, their contact and payment details, invoices and payments) so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Tipalti quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Tipalti's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = TIPALTI_API_BASE,
	plain: readonly string[] = [],
): ApiError {
	const plainValues = new Set(plain);
	const sent = [
		...(key ? [{ text: key, wholeWord: false, secret: true }] : []),
		...sentStrings(error.request).filter((item) => !plainValues.has(item.text)),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(error.body), sent);
	const message = tipaltiErrorMessage(
		error.status,
		statusDescription(error.status),
		body,
	);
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
			statusText: statusDescription(error.status),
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

const STATUS_TEXT: Record<number, string> = {
	400: 'Bad Request',
	401: 'Unauthorized',
	402: 'Payment Required',
	403: 'Forbidden',
	404: 'Not Found',
	405: 'Method Not Allowed',
	408: 'Request Timeout',
	409: 'Conflict',
	410: 'Gone',
	412: 'Precondition Failed',
	413: 'Payload Too Large',
	415: 'Unsupported Media Type',
	422: 'Unprocessable Entity',
	429: 'Too Many Requests',
	500: 'Internal Server Error',
	502: 'Bad Gateway',
	503: 'Service Unavailable',
	504: 'Gateway Timeout',
};

/** A fixed description of the status: the provider's status line can carry request data. */
export function statusDescription(status: number): string {
	return (
		STATUS_TEXT[status] ?? (status >= 500 ? 'Server Error' : 'Request Failed')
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
				return textOf(entry.msg) ?? textOf(entry.message);
			})
			.filter((part): part is string => typeof part === 'string')
			.slice(0, 5);
		return parts.length > 0 ? parts.join('; ') : undefined;
	}
	return undefined;
}

/**
 * `PAYE-100004: Payee not found (parameter refCode)` for each entry of
 * Tipalti's error list (up to 3), and the first entry's `docUrl` (Y51).
 */
// `unknown` because the body is untrusted provider JSON.
function tipaltiErrorEntries(errors: unknown): string | undefined {
	if (!Array.isArray(errors)) return undefined;
	let docUrl: string | undefined;
	const parts = errors
		.slice(0, 3)
		.map((item) => {
			if (typeof item !== 'object' || item === null) return undefined;
			// `unknown` because each entry's fields are narrowed one by one.
			const entry = item as Record<string, unknown>;
			const code =
				typeof entry.code === 'string' &&
				/^[A-Z]{2,8}-\d{1,8}$/.test(entry.code)
					? entry.code
					: undefined;
			const message = textOf(entry.message);
			const parameter = textOf(entry.parameter);
			if (
				docUrl === undefined &&
				typeof entry.docUrl === 'string' &&
				/^https:\/\/documentation\.tipalti\.com(\/[\w./#-]*)?$/.test(
					entry.docUrl,
				)
			) {
				docUrl = entry.docUrl;
			}
			const text = code && message ? `${code}: ${message}` : (message ?? code);
			return text && parameter ? `${text} (parameter ${parameter})` : text;
		})
		.filter((part): part is string => typeof part === 'string');
	if (parts.length === 0) return undefined;
	return docUrl ? `${parts.join('; ')}; see ${docUrl}` : parts.join('; ');
}

/**
 * The reason in a Tipalti error body: Tipalti's error list (`{ errors: [{
 * code, message, docUrl, parameter }], traceId }`), the 429 body's `Content`, or `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function tipaltiErrorMessage(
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
		tipaltiErrorEntries(fields.errors) ??
		textOf(fields.Content) ??
		textOf(fields.message) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	// Tipalti's request id, for its support team (every documented error body carries it).
	const trace =
		typeof fields.traceId === 'string' &&
		/^[A-Za-z0-9-]{8,64}$/.test(fields.traceId)
			? ` (trace ${fields.traceId})`
			: '';
	const text = `Tipalti ${status}: ${reason || statusText || 'request failed'}${trace}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/**
 * Strings shorter than this are matched as whole words only, down to one
 * character (a last name `Q`), so they can't take out letters or digits
 * inside other words.
 */
const WHOLE_WORD_BELOW = 6;
/** Words that make a key secret or personal wherever they stand in it. */
const SECRET_WORDS = new Set([
	'password',
	'passcode',
	'passphrase',
	'secret',
	'credential',
	'credentials',
	'otp',
	'pin',
	'cvv',
	'cvc',
	'ssn',
	'signature',
	'phone',
	'email',
	'address',
]);

/** `key`, `token`, `code` and `number` are secret only after one of these words. */
const SECRET_PAIRS: Record<string, RegExp> = {
	key: /^(?:api|access|private|secret|signing|security|client|session|dev|app|auth|license)$/,
	token: /^(?:api|access|refresh|bearer|id|auth|session|app|pan|card)$/,
	code: /^(?:otp|mfa|verification|auth|security|sms|access|pin)$/,
	number:
		/^(?:account|routing|card|tax|phone|iban|ssn|passport|license|social)$/,
};

/**
 * Numbers under keys like these (a phone number, a code) are scrubbed at any size. Y78: a key
 * is split into words (`accountNumber`, `account_number`), so `max_tokens`, `pageNumber`,
 * `country_code` and `keyword` stay ordinary keys.
 */
export function isSecretKey(key: string): boolean {
	const words = key
		.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter(Boolean);
	const last = words[words.length - 1] ?? '';
	if (words.length === 1 && /^(?:pass|token|key|code|to|from)$/.test(last)) {
		return true;
	}
	if (words.some((word) => SECRET_WORDS.has(word))) return true;
	const before = words[words.length - 2];
	return before !== undefined && (SECRET_PAIRS[last]?.test(before) ?? false);
}

/** Keys whose values are ids (`id`, `vendorId`, `ids`, `vendor_id`): short ones are scrubbed too. */
const IDENTIFIER_KEY = /(?:^ids?|Ids?|IDs?|_ids?)$/;

/** Y98: keys whose number values identify something (`accountNumber`, `invoiceNo`). */
const NUMBERED_KEY = /(?:Number|number|No|_no)$/;

/**
 * CR-names (CodeRabbit tipalti #3318): keys whose values are a person's or
 * company's name (`name`, `firstName`, `payeeName`); a short one (`Li`) is
 * scrubbed too, as a whole word.
 */
const NAME_KEY = /(?:^n|N|_n)ames?$/;

/** A string to scrub; `secret` ones (the key, credentials) are scrubbed even inside the vendor's own spans (Y117). */
type SentString = { text: string; wholeWord: boolean; secret?: boolean };

/**
 * Every string this call sent (JSON body, query values, path values), longest
 * first, so a message that quotes one back loses it while keeping its reason.
 * Any of them can be user data (a note, a name), so length doesn't exempt
 * one; short ones are matched as whole words, so they can't take out letters
 * or digits inside other words.
 */
function sentStrings(request: ApiError['request']): SentString[] {
	const found = new Map<string, boolean>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (
		value: unknown,
		depth: number,
		secret: boolean,
		sentBody = false,
		identifier = false,
		numbered = false,
		named = false,
	) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			// Y49: under 3 characters only in an id field; elsewhere a value like
			// `US` or `in` would erase the vendor's own words.
			// Y91: an empty value is never collected (it matches everywhere).
			if (
				value.length > 0 &&
				(value.length >= 3 || identifier || secret || named) &&
				!found.has(value)
			) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			return;
		}
		// Y98: a number is scrubbed only when it was sent as an identifier or under
		// a secret-looking key; amounts, quantities and coordinates are the
		// vendor's words too ("between 0 and 1000").
		if (typeof value === 'number' && (secret || identifier || numbered)) {
			const text = String(value);
			if ((text.length >= 3 || identifier || secret) && !found.has(text)) {
				found.set(text, true);
			}
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) {
				visit(item, depth + 1, secret, sentBody, identifier, numbered, named);
			}
			return;
		}
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				visit(
					inner,
					depth + 1,
					secret || isSecretKey(key),
					sentBody,
					identifier || IDENTIFIER_KEY.test(key),
					numbered || NUMBERED_KEY.test(key),
					named || NAME_KEY.test(key),
				);
			}
		}
	};
	visit(request.body, 0, false, true);
	visit(request.query, 0, false);
	// Y81: path values get the same floor as body values; ids by their name.
	visit(request.path, 0, false, false);
	return [...found]
		.map(([text, wholeWord]) => ({ text, wholeWord }))
		.sort((a, b) => b.text.length - a.text.length);
}

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * An email address: a provider's error text can name a person the call never
 * sent. The lookbehind starts a match only at the start of a local part, so a
 * long run of letters with no `@` is scanned once, not from every position.
 */
const EMAIL =
	/(?<![A-Za-z0-9._%+-])[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;

/** Y97: the vendor's domain, whose addresses and hosts stay whole in its messages. */
const VENDOR_DOMAIN = 'tipalti.com';

/**
 * Y117: the local parts of the vendor's role addresses (`support@`), the
 * only addresses at its domain kept in its messages.
 */
const VENDOR_ROLE =
	/^(?:support|help|api|apisupport|developer|developers|devsupport|noreply|no-reply|donotreply|security|privacy|billing|payments|info|partners|integrations)$/i;

/** Y117: labels of the vendor's own hosts (`developer.`, `api-sb.`), kept whole with its domain. */
const VENDOR_LABEL =
	/^(?:www|api|app|apps|docs|developer|developers|documentation|help|support|status|community|sandbox|stage|staging|prod|production|gateway|sso|auth|login|oauth|rest|sandbox-rest|api-p|api-sb|cdn|kb|knowledge)$/i;

/**
 * Where the vendor's own addresses and hosts (`support@tipalti.com`,
 * `developer.tipalti.com`) sit in `text`. Y117: only the vendor's exact
 * span, each edge anchored: the domain must end the host (never
 * `tipalti.com.evil.net`), labels before it count only from VENDOR_LABEL,
 * and a local part only when it is a role (VENDOR_ROLE). Each scan back is
 * bounded, so a long text is still read once.
 */
function vendorRanges(text: string): { start: number; end: number }[] {
	const lower = text.toLowerCase();
	const ranges: { start: number; end: number }[] = [];
	for (
		let at = lower.indexOf(VENDOR_DOMAIN);
		at !== -1;
		at = lower.indexOf(VENDOR_DOMAIN, at + VENDOR_DOMAIN.length)
	) {
		const end = at + VENDOR_DOMAIN.length;
		if (/[A-Za-z0-9_-]/.test(text[end] ?? '')) continue;
		if (text[end] === '.' && /[A-Za-z0-9]/.test(text[end + 1] ?? '')) continue;
		if (at > 0 && /[A-Za-z0-9_-]/.test(text[at - 1] ?? '')) continue;
		let start = at;
		while (text[start - 1] === '.') {
			let label = start - 1;
			while (
				label > 0 &&
				start - 1 - label < 63 &&
				/[A-Za-z0-9-]/.test(text[label - 1] ?? '')
			) {
				label--;
			}
			if (!VENDOR_LABEL.test(text.slice(label, start - 1))) break;
			start = label;
		}
		if (text[start - 1] === '@') {
			let local = start - 1;
			while (
				local > 0 &&
				start - 1 - local < 64 &&
				/[A-Za-z0-9._%+-]/.test(text[local - 1] ?? '')
			) {
				local--;
			}
			if (VENDOR_ROLE.test(text.slice(local, start - 1))) start = local;
		}
		ranges.push({ start, end });
	}
	return ranges;
}

/** Y49/Y117: an address the vendor's text names that is one of its role addresses. */
function isVendorAddress(address: string): boolean {
	const at = address.lastIndexOf('@');
	if (!VENDOR_ROLE.test(address.slice(0, at))) return false;
	const host = address.slice(at + 1).toLowerCase();
	if (host === VENDOR_DOMAIN) return true;
	if (!host.endsWith(`.${VENDOR_DOMAIN}`)) return false;
	return host
		.slice(0, -VENDOR_DOMAIN.length - 1)
		.split('.')
		.every((label) => VENDOR_LABEL.test(label));
}

/**
 * A phone number: `+` and 7 to 15 digits, or ten digits written
 * `(415) 555-0142`, `415-555-0142`, `415 555 0142` or `415.555.0142`. A
 * provider's error text can quote a number the call never sent (a matched
 * contact's phone). Each step takes one digit, so a long run of digits is
 * scanned once.
 */
const PHONE =
	/(?<![\w+])\+\d(?:[ .()-]{0,2}\d){6,14}(?!\d)|(?<![\w.-])(?:\(\d{3}\) ?|\d{3}[ .-])\d{3}[ .-]\d{4}(?![\w])/g;

/**
 * Patterns replaced whether the call sent them or not. When a pattern has a
 * capture group, the text it captured stays (a URL's host and path).
 */
const UNSENT: readonly (readonly [RegExp, string])[] = [
	[EMAIL, '[email]'],
	[PHONE, '[phone]'],
];

/**
 * Marks every sent string and every UNSENT match on the text as it came
 * back, then replaces each run of overlapping marks once, with the label of
 * its outermost mark. A sent value that holds an email still matches in
 * full, and an email that holds a sent value still goes whole.
 */
function scrubText(text: string, sent: SentString[]): string {
	const marks: { start: number; end: number; label: string }[] = [];
	for (const [pattern, label] of UNSENT) {
		for (const match of text.matchAll(pattern)) {
			if (pattern === EMAIL && isVendorAddress(match[0])) continue;
			const at = match.index ?? 0;
			marks.push({
				start: at + (match[1]?.length ?? 0),
				end: at + match[0].length,
				label,
			});
		}
	}
	// Y97/Y117: the vendor's own address or host stays whole, and only that
	// span: the rest of a sent value that overlaps it is still redacted, and a
	// credential is redacted even inside it.
	const vendor = vendorRanges(text);
	const mark = (start: number, end: number, secret: boolean) => {
		let from = start;
		if (!secret) {
			for (const range of vendor) {
				if (range.end <= from || range.start >= end) continue;
				if (range.start > from) {
					marks.push({ start: from, end: range.start, label: REDACTED });
				}
				from = Math.max(from, range.end);
			}
		}
		if (from < end) marks.push({ start: from, end, label: REDACTED });
	};
	for (const item of sent) {
		// Y91: indexOf('') never moves past its start, and an empty whole-word
		// pattern matches at every word boundary.
		if (!item.text) continue;
		if (item.wholeWord) {
			const pattern = new RegExp(
				`(?<![A-Za-z0-9])${escapeRegExp(item.text)}(?![A-Za-z0-9])`,
				'g',
			);
			for (const match of text.matchAll(pattern)) {
				const at = match.index ?? 0;
				mark(at, at + match[0].length, item.secret === true);
			}
			continue;
		}
		for (
			let at = text.indexOf(item.text);
			at !== -1;
			at = text.indexOf(item.text, at + item.text.length)
		) {
			mark(at, at + item.text.length, item.secret === true);
		}
	}
	// Earliest first, and the longest of those, so a run starts on its outermost mark.
	const [first, ...rest] = marks.sort(
		(a, b) => a.start - b.start || b.end - a.end,
	);
	if (!first) return text;
	let result = '';
	let kept = 0;
	let run = { ...first };
	for (const mark of rest) {
		if (mark.start < run.end) {
			run.end = Math.max(run.end, mark.end);
			continue;
		}
		result += text.slice(kept, run.start) + run.label;
		kept = run.end;
		run = { ...mark };
	}
	return result + text.slice(kept, run.start) + run.label + text.slice(run.end);
}

/**
 * Replaces every sent string inside an error body with [REDACTED], and every
 * email address and phone number with [email] / [phone], sent or not.
 */
// `unknown` because the error body is untrusted provider JSON.
function scrubSent(value: unknown, sent: SentString[], depth = 0): unknown {
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (typeof value === 'string') return scrubText(value, sent);
	if (Array.isArray(value)) {
		return value.map((item) => scrubSent(item, sent, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field is scrubbed by its own type.
		const result: Record<string, unknown> = {};
		let renamed = 0;
		for (const [key, inner] of Object.entries(value)) {
			// A key can be caller data too (a field error keyed by an email). A
			// changed key becomes `[REDACTED]#n`, counted per object; a key that
			// already looks like one is renamed too, so none overwrites another.
			const name = scrubSent(key, sent, depth + 1) as string;
			const kept = name === key && !key.startsWith(`${REDACTED}#`);
			result[kept ? key : `${REDACTED}#${renamed++}`] = scrubSent(
				inner,
				sent,
				depth + 1,
			);
		}
		return result;
	}
	// A number the call sent (a phone number, an account id) can come back as a number.
	if (typeof value === 'number') {
		return sent.some((item) => item.text === String(value)) ? REDACTED : value;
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
 * `<base>/api/v1/custom-fields/4821?page_size=5` → `<base>/api/v1/custom-fields/{id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = TIPALTI_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/api/v1/custom-fields?page_size=5` → `https://…/api/v1/custom-fields?[REDACTED]`. */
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
