import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import type { CheckoutComCallContext } from './target';
import {
	CHECKOUT_COM_API_BASE,
	checkoutComRetryAfterMs,
	checkoutComTarget,
	checkoutComVendorReason,
} from './target';

export const CHECKOUT_COM_DEFAULT_TIMEOUT_MS = 60_000;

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

/**
 * Path values are ids and names. Encoded one segment at a time, so a value
 * like `../keys` can't reach a different route than the one whose permission
 * was checked.
 */
export function encodeCheckoutComPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Checkout.com path value');
	}
	return encodeURIComponent(value);
}

export type CheckoutComHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type CheckoutComRequest = {
	/** The operation id, for error messages. */
	id: string;
	method: CheckoutComHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	/** A JSON value. */
	// `unknown` because a JSON body is any validated value.
	body?: unknown;
	/** Enum values and field names the caller sent: left in error bodies, so the vendor's reason survives (Y49). */
	plain?: readonly string[];
	/** A replay can't double-act, so a 502/503/504 is retried (Y61, Y67). */
	retrySafe?: boolean;
	/** The success is a file: read as bytes. */
	file?: boolean;
	/** The Accept header for a file route. */
	accept?: string;
	/** Which of the vendor's hosts serves this route (`bases` in target.ts); the main one when unset. */
	host?: string;
	/** Request headers the caller set through documented header parameters (`Idempotency-Key`). */
	headers?: Record<string, string>;
};

/** A 2xx answer: the body (undefined when empty, text when not JSON) and the headers. */
export type CheckoutComAnswer = {
	status: number;
	// `unknown` because the body is untrusted provider JSON until the output schema parses it.
	body: unknown;
	headers: Headers;
	/** The raw bytes of a file answer. */
	bytes?: Uint8Array;
	/** The status arrived but the body broke off while it was read. */
	unreadable?: boolean;
};

/** The URL of a call: path values encoded per segment, lists as repeated keys. */
export function checkoutComRequestUrl(
	base: string,
	request: CheckoutComRequest,
): string {
	const path = request.path.replace(/\{([^}]+)\}/g, (match, name: string) => {
		const value = request.pathParameters?.[name];
		return value === undefined ? match : encodeCheckoutComPathValue(value);
	});
	const parts: string[] = [];
	// `unknown` because query values are validated scalars or lists.
	const add = (key: string, value: unknown) => {
		if (value === undefined || value === null) return;
		if (Array.isArray(value)) {
			for (const item of value) add(key, item);
			return;
		}
		parts.push(
			`${encodeURIComponent(key)}=${encodeURIComponent(typeof value === 'object' ? JSON.stringify(value) : String(value))}`,
		);
	};
	for (const [key, value] of Object.entries(request.query ?? {})) {
		add(key, value);
	}
	return `${base}/${path.replace(/^\/+/, '')}${parts.length > 0 ? `?${parts.join('&')}` : ''}`;
}

/** How many times a call is retried. */
export const CHECKOUT_COM_MAX_RETRIES = 3;

/** The longest total wait across every retry of one call (Y64); a longer wait fails at once (X59). */
export const CHECKOUT_COM_MAX_RETRY_WAIT_MS = 60_000;

/** Server errors that mean "try again" (overloaded, gateway timeout). */
const TRANSIENT_STATUS = new Set([502, 503, 504]);

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: a 429 (unless the route's quota is long), or a 502/503/504 on a
 * route a replay can't double-act on; never past three retries or once the
 * waits would add up to more than a minute. Core sleeps any wait in full,
 * however long, so the error handlers send nothing back to core's retry
 * (`maxRetries: 0`) and the client retries here instead.
 */
export function checkoutComRetryWaitMs(
	error: ApiError,
	attempt: number,
	request: Pick<CheckoutComRequest, 'retrySafe'>,
	waitedMs = 0,
): number | undefined {
	if (attempt > CHECKOUT_COM_MAX_RETRIES) return undefined;
	const rateLimited = error.status === 429;
	if (
		!rateLimited &&
		!(request.retrySafe && TRANSIENT_STATUS.has(error.status))
	) {
		return undefined;
	}
	const wait = error.retryAfter ?? 1000 * 2 ** (attempt - 1);
	return waitedMs + wait > CHECKOUT_COM_MAX_RETRY_WAIT_MS ? undefined : wait;
}

/**
 * `Retry-After` as seconds or an HTTP date (RFC 9110); a number of a billion
 * or more is a Unix time (some vendors send the reset time there, Y72).
 */
export function retryAfterHeaderMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value.trim())) {
		const number = Number(value);
		return number >= 1e9
			? Math.max(0, number * 1000 - Date.now())
			: number * 1000;
	}
	const date = Date.parse(value);
	return Number.isNaN(date) ? undefined : Math.max(0, date - Date.now());
}

/**
 * Sends one Checkout.com call: the account's base URL and credentials from
 * target.ts, a JSON body, the documented timeout. A 429 is retried as
 * `checkoutComRetryWaitMs` allows; any other failure is raised as an `ApiError`
 * with the status, the vendor's reason and no request data.
 */
export async function makeCheckoutComRequest(
	ctx: CheckoutComCallContext,
	request: CheckoutComRequest,
): Promise<CheckoutComAnswer> {
	const target = await checkoutComTarget(ctx);
	const base = (request.host && target.bases[request.host]) || target.base;
	const url = checkoutComRequestUrl(base, request);
	const headers: Record<string, string> = {
		Accept: (request.file ? request.accept : undefined) ?? 'application/json',
		...request.headers,
		// The account's credentials come last, so no input can replace them.
		...target.headers,
	};
	if (request.body !== undefined) headers['Content-Type'] = 'application/json';
	const requestOptions: ApiRequestOptions = {
		method: request.method,
		url: request.path,
		path: request.pathParameters,
		query: request.query,
		body: request.body,
		mediaType: request.body === undefined ? undefined : 'application/json',
	};
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method: request.method,
				headers,
				body:
					request.body === undefined ? undefined : JSON.stringify(request.body),
				signal: AbortSignal.timeout(CHECKOUT_COM_DEFAULT_TIMEOUT_MS),
			});
		} catch (error) {
			// fetch's own errors (a timeout, a refused connection, a header Node
			// rejects) can quote the request headers: rebuilt with no cause and
			// the credentials scrubbed (R8).
			throw requestFailure(request, error, target.secrets);
		}
		if (response.ok && request.file) {
			const bytes = new Uint8Array(await response.arrayBuffer());
			if (bytes.byteLength === 0) {
				throw new Error(
					`Checkout.com ${request.id} answered with an empty file`,
				);
			}
			return {
				status: response.status,
				body: undefined,
				headers: response.headers,
				bytes,
			};
		}
		let text = '';
		try {
			text = await response.text();
		} catch {
			// The answer's status arrived but its body broke off. A 2xx write has
			// landed all the same, so it is reported with its status (Y90); a read
			// fails, since nothing was read.
			if (response.ok) {
				return {
					status: response.status,
					body: undefined,
					headers: response.headers,
					unreadable: true,
				};
			}
		}
		// `unknown` because the body is untrusted provider JSON or text.
		let body: unknown;
		if (text.trim().length > 0) {
			try {
				body = JSON.parse(text);
			} catch {
				body = text;
			}
		}
		if (response.ok) {
			return { status: response.status, body, headers: response.headers };
		}
		const retryAfter =
			checkoutComRetryAfterMs(response.headers) ??
			retryAfterHeaderMs(response.headers.get('retry-after'));
		const error = new ApiError(
			requestOptions,
			{
				url,
				ok: false,
				status: response.status,
				statusText: response.statusText,
				body,
			},
			statusDescription(response.status),
			retryAfter === undefined ? undefined : { retryAfter },
		);
		const wait = checkoutComRetryWaitMs(error, attempt, request, waited);
		if (wait !== undefined) {
			waited += wait;
			await new Promise((done) => setTimeout(done, wait));
			continue;
		}
		throw withoutRequestData(error, target.secrets, base, request.plain);
	}
}

const REDACTED = '[REDACTED]';

/**
 * A call that got no answer: a timeout, a connection that failed, or a
 * request fetch refused to send. The message names the operation and says
 * whether a write may still have happened; the credentials are replaced and
 * the original error is not kept, since its text can quote request headers.
 */
// `unknown` because anything can be thrown by fetch.
function requestFailure(
	request: CheckoutComRequest,
	error: unknown,
	secrets: readonly string[],
): Error {
	const name =
		error instanceof Error || error instanceof DOMException ? error.name : '';
	const unsure = request.retrySafe
		? ''
		: '; the write may still have reached Checkout.com, so check before repeating it';
	if (name === 'TimeoutError' || name === 'AbortError') {
		return new Error(
			`Checkout.com ${request.id} got no answer in time${unsure}`,
		);
	}
	let detail = error instanceof Error ? error.message : String(error);
	// fetch can quote a credential trimmed at a line break, so each piece goes too.
	const pieces = secrets.flatMap((secret) => [
		secret,
		...secret.split(/[\r\n]+/),
	]);
	for (const piece of pieces.sort((a, b) => b.length - a.length)) {
		if (piece.trim().length >= 4) detail = detail.split(piece).join(REDACTED);
	}
	return new Error(
		`Checkout.com ${request.id} could not be sent: ${detail.slice(0, 200)}${unsure}`,
	);
}

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Checkout.com requests and answers can carry customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Checkout.com quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Checkout.com's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	secrets: readonly string[] = [],
	base: string = CHECKOUT_COM_API_BASE,
	plain: readonly string[] = [],
): ApiError {
	const plainValues = new Set([...plain, ...CHECKOUT_COM_PLAIN_VALUES]);
	const sent = [
		...secrets
			.filter((secret) => secret.length > 0)
			.map((text) => ({ text, wholeWord: false })),
		// A value sent in a credential field stays scrubbed even when it reads
		// like an enum value or an alias.
		...sentStrings(error.request).filter(
			(item) => item.secret || !plainValues.has(item.text),
		),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(error.body), sent);
	const message = checkoutComErrorMessage(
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

/** A part of a validation entry's location: a field name or a list index. */
// `unknown` because the location list is untrusted provider JSON.

/** A part of a validation entry's location: a field name or a list index. */
// `unknown` because the location list is untrusted provider JSON.
function isPathPart(part: unknown): part is string | number {
	return typeof part === 'string' || typeof part === 'number';
}

// `unknown` because error bodies are untrusted provider JSON, narrowed below.
export function textOf(value: unknown): string | undefined {
	if (typeof value === 'string' && value.trim().length > 0) return value.trim();
	if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
		// `unknown` because the nested error object's fields are narrowed one by one.
		const inner = value as Record<string, unknown>;
		return (
			textOf(inner.message) ??
			textOf(inner.msg) ??
			textOf(inner.detail) ??
			textOf(inner.description)
		);
	}
	if (Array.isArray(value)) {
		const parts = value
			.map((item) => {
				if (typeof item === 'string') return item;
				if (typeof item !== 'object' || item === null) return undefined;
				// `unknown` because a validation entry's fields are narrowed one by one.
				const entry = item as Record<string, unknown>;
				const text =
					textOf(entry.message) ?? textOf(entry.msg) ?? textOf(entry.detail);
				const where =
					typeof entry.field === 'string'
						? entry.field
						: Array.isArray(entry.loc)
							? entry.loc
									.filter(isPathPart)
									.filter((part) => part !== 'body')
									.join('.')
							: typeof entry.path === 'string'
								? entry.path
								: Array.isArray(entry.path)
									? entry.path.filter(isPathPart).join('.')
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
 * An OAuth-style error body (`{ error, error_description }`, RFC 6749 5.2):
 * the description, with the code when it is one (Y30).
 */
// `unknown` because an error body's fields are narrowed one by one.
function oauthReason(fields: Record<string, unknown>): string | undefined {
	const description = textOf(fields.error_description);
	if (!description) return undefined;
	const code =
		typeof fields.error === 'string' && /^[a-z_]{1,64}$/.test(fields.error)
			? fields.error
			: undefined;
	return code ? `${description} (${code})` : description;
}

/**
 * The reason in a Checkout.com error body: the vendor's documented shape first
 * (target.ts), then the common ones (`message`, an OAuth `error_description`,
 * `error`, `detail`, `errors[]`). A bare text body counts unless it is an
 * HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function checkoutComErrorMessage(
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
		checkoutComVendorReason(body) ??
		textOf(fields.message) ??
		oauthReason(fields) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `Checkout.com ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/**
 * Strings shorter than this are matched as whole words only, down to one
 * character (a last name `Q`), so they can't take out letters or digits
 * inside other words.
 */
const WHOLE_WORD_BELOW = 6;
/**
 * Numbers under keys like these (a phone number, a one-time code, a key) are
 * scrubbed at any size. Matched on whole name segments, so `phone_number`
 * and `apiKey` count while `page_number`, `max_tokens` or `keyword` don't
 * (Y78).
 */
function isSecretKey(key: string): boolean {
	const segments = key
		.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter(Boolean);
	const joined = segments.join('_');
	return (
		segments.some((segment) =>
			/^(password|passcode|passwd|secret|credential|otp|pin|phone|mobile|email|ssn)$/.test(
				segment,
			),
		) ||
		/(^|_)(api|access|refresh|secret|private|signing|session)_(key|token)$/.test(
			joined,
		) ||
		/^(key|token)$/.test(joined)
	);
}

/** Values that are never the caller's data (an alias such as `me`). */
const CHECKOUT_COM_PLAIN_VALUES: readonly string[] = [];

/**
 * Fields whose values are public or amounts, never a secret or a person's
 * data (a ticker symbol, a quantity or price sent as a string): left in the
 * vendor's reason (Y49, Y98).
 */
const CHECKOUT_COM_PLAIN_KEYS: ReadonlySet<string> = new Set([]);

/** Fields whose values are a person's own records (health readings): always scrubbed, numbers too. */
const CHECKOUT_COM_SENSITIVE_KEYS: ReadonlySet<string> = new Set([
	'account_number',
	'birth_date',
	'date_of_birth',
	'dob',
	'document_number',
	'iban',
	'identification',
	'national_id_number',
	'routing_number',
	'tax_id',
	'tax_number',
]);

/**
 * Checkout.com's own support addresses and domains. Marked off before the scrub,
 * so a caller who sent the vendor's domain doesn't turn "write to support@…"
 * into "[REDACTED]" (Y97).
 */
const CHECKOUT_COM_PROTECTED_TEXT: readonly string[] = [];

/** Where the protected text sits in a message; a mark wholly inside one is dropped. */
function protectedRanges(text: string): { start: number; end: number }[] {
	const lower = text.toLowerCase();
	const ranges: { start: number; end: number }[] = [];
	for (const item of CHECKOUT_COM_PROTECTED_TEXT) {
		const needle = item.toLowerCase();
		if (!needle) continue;
		for (
			let at = lower.indexOf(needle);
			at !== -1;
			at = lower.indexOf(needle, at + needle.length)
		) {
			ranges.push({ start: at, end: at + needle.length });
		}
	}
	return ranges;
}

/** A value that is only a date or a date-time. */
const DATE_VALUE =
	/^\d{4}-\d{2}-\d{2}([T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?)?$/i;

/** Sent strings shorter than this are not scrubbed unless they are credentials or identifiers (Y49). */
const SHORT_VALUE_FLOOR = 3;

/** An id, a name or a contact field: its short values are the caller's data, not common words. */
function isIdentifierKey(key: string): boolean {
	return /(^|_)(id|ids|uuid|name|email|phone|username|login)$|[a-z0-9](Id|Ids|Name|Email|Phone)$/.test(
		key,
	);
}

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
	const secretTexts = new Set<string>();
	// `unknown` because the sent values are any validated JSON.
	// Dates in the path or query (a day, a range) are left in; a date in the body
	// can be a person's own record (a sleep start), so it is scrubbed.
	let inBody = false;
	const visit = (
		value: unknown,
		depth: number,
		secret: boolean,
		identifier = false,
	) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			// A date or time the call names (a range, a day) is not a secret, and
			// the vendor's reason quotes it ("Invalid date range ...").
			if (!secret && !inBody && DATE_VALUE.test(value)) return;
			// Never an empty string (Y91). Under 3 characters only for a credential
			// or an identifier: a short word ("is", "US") is too common to scrub (Y49).
			const floor = secret || identifier ? 1 : SHORT_VALUE_FLOOR;
			if (value.length >= floor && !found.has(value)) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			if (secret && value.length > 0) secretTexts.add(value);
			return;
		}
		// A number is scrubbed only under a credential or identifier key (a phone
		// number, an account id): ages, budgets, limits and counts are not
		// customer secrets, and the vendor's reason quotes them (Y49).
		if (typeof value === 'number' && (secret || identifier)) {
			const text = String(value);
			if (!found.has(text)) found.set(text, true);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, secret, identifier);
			return;
		}
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				if (CHECKOUT_COM_PLAIN_KEYS.has(key)) continue;
				// A field holding a person's own measurements (a health reading) is
				// scrubbed like a credential, numbers included.
				visit(
					inner,
					depth + 1,
					secret || isSecretKey(key) || CHECKOUT_COM_SENSITIVE_KEYS.has(key),
					isIdentifierKey(key),
				);
			}
		}
	};
	inBody = true;
	visit(request.body, 0, false);
	inBody = false;
	visit(request.query, 0, false);
	// Path values are ids: scrubbed at any length, but not credentials, so an
	// alias such as `me` can still be left in.
	for (const inner of Object.values(request.path ?? {}))
		visit(inner, 1, false, true);
	return [...found]
		.map(([text, wholeWord]) => ({
			text,
			wholeWord,
			secret: secretTexts.has(text),
		}))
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
			const at = match.index ?? 0;
			marks.push({
				start: at + (match[1]?.length ?? 0),
				end: at + match[0].length,
				label,
			});
		}
	}
	for (const item of sent) {
		// An empty string would match at every index forever (Y91).
		if (!item.text) continue;
		if (item.wholeWord) {
			const pattern = new RegExp(
				`(?<![A-Za-z0-9])${escapeRegExp(item.text)}(?![A-Za-z0-9])`,
				'g',
			);
			for (const match of text.matchAll(pattern)) {
				const at = match.index ?? 0;
				marks.push({ start: at, end: at + match[0].length, label: REDACTED });
			}
			continue;
		}
		for (
			let at = text.indexOf(item.text);
			at !== -1;
			at = text.indexOf(item.text, at + item.text.length)
		) {
			marks.push({ start: at, end: at + item.text.length, label: REDACTED });
		}
	}
	// The vendor's own support text stays, unless a mark reaches past it (Y97).
	const guarded = protectedRanges(text);
	const scrubbed = guarded.length
		? marks.filter(
				(mark) =>
					!guarded.some(
						(range) => mark.start >= range.start && mark.end <= range.end,
					),
			)
		: marks;
	// Earliest first, and the longest of those, so a run starts on its outermost mark.
	const [first, ...rest] = scrubbed.sort(
		(a, b) => a.start - b.start || b.end - a.end,
	);
	if (!first) return text;
	let result = '';
	let done = 0;
	let run = { ...first };
	for (const mark of rest) {
		if (mark.start < run.end) {
			run.end = Math.max(run.end, mark.end);
			continue;
		}
		result += text.slice(done, run.start) + run.label;
		done = run.end;
		run = { ...mark };
	}
	return result + text.slice(done, run.start) + run.label + text.slice(run.end);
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
 * `<base>/v1/companies/4821/admins?page_size=5` → `<base>/v1/companies/{company_id}/admins?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = CHECKOUT_COM_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/v1/benefits?page_size=5` → `https://…/v1/benefits?[REDACTED]`. */
export function withoutQuery(url: string): string {
	const mark = url.indexOf('?');
	return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
}

/**
 * Fields an error body may use to echo back what was sent (a FastAPI validation
 * entry's `input` and `ctx`); `loc`, `msg` and `type` stay.
 */
const ECHO_KEYS = new Set([
	'value',
	'values',
	'input',
	'ctx',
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
