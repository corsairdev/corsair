import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Podio's HTTP API (https://developers.podio.com/doc). Every route takes an
 * access token (from an app authentication or an OAuth sign-in) as
 * `Authorization: OAuth2 <token>` (developers.podio.com/authentication).
 */
export const PODIO_API_BASE = 'https://api.podio.com';

/**
 * The host Podio serves file contents from: a file's `link` is
 * `https://files.podio.com/<file_id>`, and the same access token works there
 * (podio-php `PodioFile::get_raw` sends it with the download).
 */
export const PODIO_FILES_BASE = 'https://files.podio.com';

export const PODIO_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the plugin reads into memory for an upload. */
export const PODIO_UPLOAD_MAX_BYTES = 100 * 1024 * 1024;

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
export type PodioCallContext = {
	key: string;
	options: object;
	/**
	 * Mints a new access token after Podio refused this one (core's
	 * `_refreshAuth`). Set by the keyBuilder for app authentication and OAuth.
	 */
	_refreshAuth?: () => Promise<string>;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodePodioPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Podio path value');
	}
	return encodeURIComponent(value);
}

export type PodioHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type PodioRequest = {
	method: PodioHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value or a multipart form. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** The content type of a raw body. */
	mediaType?: string;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	/** Sends the call to files.podio.com (`files.download`) instead of the API host. */
	files?: boolean;
	/**
	 * Caller strings the transport can't see (file names of a multipart
	 * upload). Scrubbed from error bodies like the values sent.
	 */
	sensitive?: string[];
	/**
	 * Values the input only takes from a documented list (enums) or its
	 * documented defaults: never scrubbed from an error, since Podio's reason
	 * names the value it refused.
	 */
	documented?: ReadonlySet<string>;
};

function configFor(base: string, key: string) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodePodioPathValue,
		TIMEOUT: PODIO_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json',
			Authorization: `OAuth2 ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Podio counts calls per user and API key over a rolling hour (Limit A: 250
 * an hour, Limit B: 1,000) and answers 420 for every call once a limit is
 * reached, with no reset time ("You cannot currently see when your rate limit
 * counter is reset", developers.podio.com/index/limits). Waiting inside a call
 * can't help, so nothing is retried here (`maxRetries: 0`) and the 420 reaches
 * the caller with Podio's message (which may say how long to wait). The rate
 * headers Podio sends with every answer are read into the error.
 */
export const PODIO_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 60_000,
	backoffMultiplier: 1,
	headerNames: {
		remaining: 'x-rate-limit-remaining',
		limit: 'x-rate-limit-limit',
	},
};

/** Podio's status for "rate limit reached" (podio-php `PodioRateLimitError`). */
export const PODIO_RATE_LIMIT_STATUS = 420;

// `unknown` because an error body is untrusted provider JSON.
function fieldsOf(body: unknown): Record<string, unknown> {
	return typeof body === 'object' && body !== null && !Array.isArray(body)
		? // `unknown` because each field is narrowed where it is read.
			(body as Record<string, unknown>)
		: {};
}

/**
 * A 401 that a new token fixes: Podio's `invalid_token` error or an
 * `expired_token` description (podio-php refreshes and replays on exactly
 * these). A 401 means Podio ran nothing, so the replay is safe for any method.
 */
export function isPodioTokenRefusal(error: ApiError): boolean {
	if (error.status !== 401) return false;
	const fields = fieldsOf(error.body);
	const code = typeof fields.error === 'string' ? fields.error : '';
	const description =
		typeof fields.error_description === 'string'
			? fields.error_description
			: '';
	return code === 'invalid_token' || /expired_token/.test(description);
}

function mediaTypeFor(options: PodioRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	if (typeof FormData !== 'undefined' && body instanceof FormData) {
		return undefined;
	}
	return 'application/json';
}

/**
 * Podio's convention for boolean query parameters is `1` and `0`
 * (developers.podio.com/index/api: "boolean parameters to GET operations uses
 * "0" to indicate false and "1" to indicate true"); podio-php sends its query
 * options the same way on every method.
 */
// `unknown` because query values are validated scalars or lists.
export function podioQuery(
	query: Record<string, unknown> | undefined,
): Record<string, unknown> | undefined {
	if (!query) return query;
	return Object.fromEntries(
		Object.entries(query).map(([name, value]) => [
			name,
			typeof value === 'boolean' ? (value ? '1' : '0') : value,
		]),
	);
}

/**
 * Sends one Podio call through core's transport and raises `ApiError` with
 * the status. When Podio refuses the token (`isPodioTokenRefusal`) and the
 * context can mint a new one, the call is sent once more with it; core's
 * bind.ts then skips its own read retry, so there is never a second refresh.
 */
export async function makePodioRequest(
	ctx: PodioCallContext,
	options: PodioRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('podio', 'api_key');
	}
	const base = options.files ? PODIO_FILES_BASE : PODIO_API_BASE;
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: podioQuery(options.query),
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	let key = ctx.key;
	for (let attempt = 1; ; attempt++) {
		try {
			return await request<unknown>(configFor(base, key), requestOptions, {
				rateLimitConfig: PODIO_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			if (
				attempt === 1 &&
				error instanceof ApiError &&
				isPodioTokenRefusal(error) &&
				typeof ctx._refreshAuth === 'function'
			) {
				const fresh = await ctx._refreshAuth();
				if (fresh && fresh !== key) {
					key = fresh;
					continue;
				}
			}
			if (error instanceof ApiError) {
				throw withoutRequestData(
					error,
					key,
					base,
					options.sensitive,
					options.documented,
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
 * Core keeps the sent body on `ApiError.request`. Podio requests and
 * responses carry workspace data (items, tasks, comments, conversations,
 * files and contacts), so the error is rebuilt without it (and without request
 * headers, which carry the token), keeping the status and rate-limit fields
 * the error handlers read. Podio's error body echoes the request back
 * (`request: { url, query_string, method }`, with every path and query value),
 * so that part is dropped, and strings the call sent are scrubbed from the
 * rest, except values the input only takes from a documented list
 * (`documented`), which are not user data.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Podio's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = PODIO_API_BASE,
	sensitive: readonly string[] = [],
	documented: ReadonlySet<string> = new Set(),
): ApiError {
	const route = error.request.url;
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...[
			...sensitive
				.filter(
					(text) => HAS_WORD.test(text) && text.length >= SHORTEST_SCRUBBED,
				)
				.map((text) => ({
					text,
					wholeWord: text.length < WHOLE_WORD_BELOW,
				})),
			...sentStrings(error.request),
		].filter((entry) => !documented.has(entry.text)),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(error.body), sent);
	const message = podioErrorMessage(
		error.status,
		statusDescription(error.status),
		body,
	);
	return new ApiError(
		{
			...error.request,
			url: route,
			body: error.request.body === undefined ? undefined : REDACTED,
			formData: undefined,
			headers: undefined,
			path: redactedValues(error.request.path),
			query: redactedValues(error.request.query),
		},
		{
			url: routeUrl(error.url, route, base),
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
	403: 'Forbidden',
	404: 'Not Found',
	405: 'Method Not Allowed',
	409: 'Conflict',
	410: 'Gone',
	413: 'Payload Too Large',
	415: 'Unsupported Media Type',
	420: 'Rate Limit Reached',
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
	return undefined;
}

/**
 * The fields Podio's `error_parameters` names (`{ "field": "..." }` or a
 * list of names), so a validation error says which input it means. Values
 * are scrubbed before this runs.
 */
// `unknown` because the parameters are untrusted provider JSON.
function parametersOf(value: unknown): string | undefined {
	if (Array.isArray(value)) {
		const names = value.filter(
			(item): item is string => typeof item === 'string' && item.length > 0,
		);
		return names.length > 0 ? names.slice(0, 5).join(', ') : undefined;
	}
	if (typeof value !== 'object' || value === null) return undefined;
	const entries = Object.entries(value)
		.filter(
			([, inner]) => typeof inner === 'string' || typeof inner === 'number',
		)
		.slice(0, 5)
		.map(([name, inner]) => `${name}: ${inner}`);
	return entries.length > 0 ? entries.join(', ') : undefined;
}

/**
 * The reason in a Podio error body (podio-php `PodioError`: `error`,
 * `error_description`, `error_detail`, `error_parameters`,
 * `error_propagate`, `request`): the description, then the detail when it
 * adds something, with Podio's error code in brackets (`not_found`,
 * `invalid_value`, `rate_limit`). A bare text body counts unless it is an
 * HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function podioErrorMessage(
	status: number,
	statusText: string,
	body: unknown,
): string {
	const fields = fieldsOf(body);
	let reason =
		textOf(fields.error_description) ??
		textOf(fields.error_detail) ??
		textOf(fields.message);
	const detail = textOf(fields.error_detail);
	if (reason && detail && detail !== reason && !reason.includes(detail)) {
		reason = `${reason}: ${detail}`;
	}
	const parameters = parametersOf(fields.error_parameters);
	if (reason && parameters && !reason.includes(parameters)) {
		reason = `${reason} (${parameters})`;
	}
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const code = typeof fields.error === 'string' ? fields.error.trim() : '';
	if (/^[a-z_]+$/.test(code)) {
		reason = reason
			? reason.includes(code)
				? reason
				: `${reason} (${code})`
			: code;
	}
	const text = `Podio ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/**
 * Strings shorter than this are matched as whole words only, down to one
 * character, so they can't take out letters or digits inside other words.
 */
const WHOLE_WORD_BELOW = 6;

/**
 * Sent strings shorter than this stay in an error unless they were sent as
 * an id, a secret or in the path: `a`, `is` and `id` are words of Podio's own
 * reason far more often than user data.
 */
const SHORTEST_SCRUBBED = 3;

/** A field name's segments, lower case: `phoneNumber` → phone, number; `app_token` → app, token. */
function segmentsOf(name: string): string[] {
	return name
		.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
		.replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
		.split(/[^A-Za-z0-9]+/)
		.filter(Boolean)
		.map((part) => part.toLowerCase());
}

/**
 * Segments that make a field secret or personal wherever they appear:
 * credentials, and the contact fields Podio describes as a person's
 * (contacts area: mail, phone, address, zip, birthdate, skype).
 */
const SECRET_SEGMENTS: ReadonlySet<string> = new Set([
	'pass',
	'password',
	'passcode',
	'pin',
	'secret',
	'token',
	'credential',
	'credentials',
	'otp',
	'key',
	'code',
	'phone',
	'mail',
	'mails',
	'email',
	'emails',
	'address',
	'zip',
	'birthdate',
	'skype',
]);

/**
 * Field names whose values are scrubbed at any length and as numbers too (an
 * app token, a phone number, a verification code). Matched on whole name
 * segments, so `app_token`, `calendar_code` and `mails` count, and
 * `keyword`, `zipped` and `codec` don't.
 */
export function isPodioSecretField(name: string): boolean {
	return segmentsOf(name).some((part) => SECRET_SEGMENTS.has(part));
}

/** An id field: `id`, `ids` or a name ending in `_id`/`Id`/`_ids`. */
function isIdField(name: string): boolean {
	const last = segmentsOf(name).at(-1);
	return last === 'id' || last === 'ids';
}

type SentString = { text: string; wholeWord: boolean };

/**
 * Every string this call sent (JSON body, query values, path values), longest
 * first, so a message that quotes one back loses it while keeping its reason.
 * Any of them can be user data (a note, a name), so length doesn't exempt
 * one, except values of one or two characters outside ids, secrets and the
 * path. Empty values are never collected (Y91: an empty string matches
 * everywhere and never advances a search).
 */
function sentStrings(request: ApiError['request']): SentString[] {
	const found = new Map<string, boolean>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (
		value: unknown,
		depth: number,
		secret: boolean,
		idField = false,
	) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			const kept = value.length < SHORTEST_SCRUBBED && !idField && !secret;
			if (HAS_WORD.test(value) && !kept && !found.has(value)) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			return;
		}
		// A number is scrubbed only as an identifier or a secret (`item_id`,
		// `phone`); amounts, limits, ratings and coordinates are not, so Podio's
		// reason keeps "must be at most 500" whole (Y98).
		if (typeof value === 'number' && (secret || idField)) {
			const text = String(value);
			if (!found.has(text)) found.set(text, true);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, secret, idField);
			return;
		}
		if (typeof FormData !== 'undefined' && value instanceof FormData) {
			// Text fields and file names; file contents are never read.
			value.forEach((entry, name) => {
				const partSecret = secret || isPodioSecretField(name);
				if (typeof entry === 'string') {
					visit(entry, depth + 1, partSecret, isIdField(name));
				} else if (typeof File !== 'undefined' && entry instanceof File) {
					visit(entry.name, depth + 1, partSecret);
				}
			});
			return;
		}
		if (value instanceof Uint8Array || value instanceof ArrayBuffer) return;
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				visit(
					inner,
					depth + 1,
					secret || isPodioSecretField(key),
					isIdField(key),
				);
			}
		}
	};
	visit(request.body, 0, false);
	visit(request.query, 0, false);
	// Path values by their names, like body fields: an id (`item_id`) or a
	// secret (`token`) at any length, anything else from three characters.
	visit(request.path, 0, false);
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

/**
 * A phone number: `+` and 7 to 15 digits, or ten digits written
 * `(415) 555-0142`, `415-555-0142`, `415 555 0142` or `415.555.0142`. Each
 * step takes one digit, so a long run of digits is scanned once.
 */
const PHONE =
	/(?<![\w+])\+\d(?:[ .()-]{0,2}\d){6,14}(?!\d)|(?<![\w.-])(?:\(\d{3}\) ?|\d{3}[ .-])\d{3}[ .-]\d{4}(?![\w])/g;

/**
 * Patterns replaced whether the call sent them or not. When a pattern has a
 * capture group, the text it captured stays.
 */
const UNSENT: readonly (readonly [RegExp, string])[] = [
	[EMAIL, '[email]'],
	[PHONE, '[phone]'],
];

/**
 * Podio's own help and contact addresses (Y97): links to podio.com,
 * www./help./developers.podio.com and support/help addresses at podio.com or
 * progress.com. A reason that points to them keeps them whole, even when the
 * call sent a matching word (the docs' example sends `podio.com` values).
 * Both edges are anchored (Y117): organization pages (`acme.podio.com`) and
 * longer hosts (`help.podio.com.evil.net`, `notpodio.com`) are not Podio's
 * and are not protected.
 */
/**
 * A sent value with no letter or digit (`' '`, `-`, `""`) is never matched:
 * it appears all over Podio's own reason and would garble it (Y91, Y106).
 */
const HAS_WORD = /[\p{L}\p{N}]/u;

const VENDOR_ADDRESS =
	/(?<![\w.-])(?:https?:\/\/)?(?:www\.|help\.|developers\.)?podio\.com(?![\w-]|\.[\w-])(?:\/[^\s"'<>)]*)?|(?<![\w.%+-])(?:support|help|api|feedback)@(?:podio|progress)\.com(?![\w-]|\.[\w-])/gi;

/**
 * Marks every sent string and every UNSENT match on the text as it came
 * back, then replaces each run of overlapping marks once, with the label of
 * its outermost mark. Marks inside one of Podio's own addresses are dropped.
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
		// An empty string matches at every index and never advances (Y91); a
		// value with no letter or digit would garble Podio's reason (Y106).
		if (!HAS_WORD.test(item.text)) continue;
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
	const vendorAddresses = [...text.matchAll(VENDOR_ADDRESS)].map((match) => ({
		start: match.index ?? 0,
		end: (match.index ?? 0) + match[0].length,
	}));
	// Only Podio's own span stays: a mark that overlaps it keeps the rest of
	// the sent value redacted (Y117), trimmed of the spaces next to the span.
	const kept = marks.flatMap((mark) => {
		let pieces = [mark];
		for (const range of vendorAddresses) {
			pieces = pieces.flatMap((piece) =>
				piece.end <= range.start || piece.start >= range.end
					? [piece]
					: [
							{ ...piece, end: Math.min(piece.end, range.start) },
							{ ...piece, start: Math.max(piece.start, range.end) },
						],
			);
		}
		return pieces.flatMap((piece) => {
			let { start, end } = piece;
			while (start < end && /\s/.test(text[start] ?? '')) start++;
			while (end > start && /\s/.test(text[end - 1] ?? '')) end--;
			return HAS_WORD.test(text.slice(start, end))
				? [{ ...piece, start, end }]
				: [];
		});
	});
	// Earliest first, and the longest of those, so a run starts on its outermost mark.
	const [first, ...rest] = kept.sort(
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
			// A key can be caller data too (a field error keyed by an external
			// id). A changed key becomes `[REDACTED]#n`, counted per object; a key
			// that already looks like one is renamed too, so none overwrites
			// another.
			const name = scrubSent(key, sent, depth + 1) as string;
			const same = name === key && !key.startsWith(`${REDACTED}#`);
			result[same ? key : `${REDACTED}#${renamed++}`] = scrubSent(
				inner,
				sent,
				depth + 1,
			);
		}
		return result;
	}
	// A number the call sent as an id can come back as a number.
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
 * `<base>/item/2148306524?mark_as_viewed=0` → `<base>/item/{item_id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = PODIO_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://api.podio.com/item/1?fields=x` → `https://api.podio.com/item/1?[REDACTED]`. */
export function withoutQuery(url: string): string {
	const mark = url.indexOf('?');
	return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
}

/**
 * Fields an error body uses to echo back what was sent: Podio's `request`
 * (`{ url, query_string, method }`, every path and query value), and the
 * usual validation echoes.
 */
const ECHO_KEYS = new Set([
	'request',
	'value',
	'values',
	'input',
	'received',
	'params',
]);

/** Drops fields an error body uses to echo back what was sent. */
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

/**
 * Fields no answer passes on, wherever they appear (Y44, Y84): an app's
 * `token` ("The app token to use when logging in as an app", Get app), a
 * sign-in credential for that app, and a user's `calendar_code` ("The code to
 * use when getting iCal feeds", Get user status), which opens their calendar
 * feeds without a sign-in. A push channel's `signature` ("The signature for
 * the channel", Get task, Get conversation, Get action) signs a subscription
 * to that object's realtime events, so it goes too, but only beside a
 * `channel` (Y101): other fields called `signature` stay. An integration's
 * `config` (Get integration) holds the source's sign-in: Zendesk's
 * `password`, Campaign Monitor's API `key` (Evernote's `token` goes with the
 * rest), so those two go from any `config` object.
 */
export const PODIO_SECRET_OUTPUT_FIELDS: ReadonlySet<string> = new Set([
	'token',
	'calendar_code',
]);

/** Fields dropped from an integration's `config` (Integrations area). */
const PODIO_CONFIG_SECRET_FIELDS: ReadonlySet<string> = new Set([
	'password',
	'key',
]);

/** A copy of an answer without `PODIO_SECRET_OUTPUT_FIELDS`, at any depth. */
// `unknown` because an answer is any JSON Podio sent.
export function withoutSecretOutputs(
	value: unknown,
	depth = 0,
	inConfig = false,
): unknown {
	if (depth > 64 || typeof value !== 'object' || value === null) return value;
	if (Array.isArray(value)) {
		return value.map((item) => withoutSecretOutputs(item, depth + 1));
	}
	// `unknown` because each field keeps its own type.
	const result: Record<string, unknown> = {};
	const pushChannel = 'channel' in value;
	for (const [key, inner] of Object.entries(value)) {
		if (PODIO_SECRET_OUTPUT_FIELDS.has(key)) continue;
		if (pushChannel && key === 'signature') continue;
		if (inConfig && PODIO_CONFIG_SECRET_FIELDS.has(key)) continue;
		result[key] = withoutSecretOutputs(inner, depth + 1, key === 'config');
	}
	return result;
}
