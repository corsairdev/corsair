import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { CloudsmithAuthOptions, CloudsmithStoredKeys } from './auth';
import { resolveCloudsmithTarget } from './auth';

/**
 * Cloudsmith's HTTP API (https://docs.cloudsmith.com/api). Cloudsmith API keys (user or service account) are sent in the X-Api-Key header. The API base and the
 * credential headers come from `resolveCloudsmithTarget` (auth.ts).
 */

export const CLOUDSMITH_DEFAULT_TIMEOUT_MS = 60_000;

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
export type CloudsmithCallContext = {
	key: string;
	options: CloudsmithAuthOptions;
	keys?: CloudsmithStoredKeys;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeCloudsmithPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Cloudsmith path value');
	}
	return encodeURIComponent(value);
}

export type CloudsmithHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type CloudsmithRequest = {
	method: CloudsmithHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** The JSON body. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** The API host this route lives on, where the vendor splits routes across hosts. */
	host?: string;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	timeoutMs?: number;
	/**
	 * Caller strings that aren't values the transport can see: map keys
	 * (metadata keys). Scrubbed from error bodies like the values sent.
	 */
	sensitive?: string[];
};

function configFor(
	base: string,
	authHeaders: Record<string, string>,
	timeoutMs?: number,
) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeCloudsmithPathValue,
		TIMEOUT: Math.ceil(timeoutMs ?? CLOUDSMITH_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			...authHeaders,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Cloudsmith counts requests per fixed window (50,000 per workspace; the
 * reset was about five minutes off when checked live), so a 429 means the
 * window's budget is spent. Core would sleep until the reset with no cap; the
 * 429 goes back at once instead, its ApiError carrying `retryAfter` (ms to the
 * reset) and `rateLimitReset` from the X-RateLimit headers.
 */
export const CLOUDSMITH_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
		remaining: 'x-ratelimit-remaining',
		limit: 'x-ratelimit-limit',
		resetTime: 'x-ratelimit-reset',
	},
};

function mediaTypeFor(options: CloudsmithRequest): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

/**
 * Sends one Cloudsmith call through core's transport, which retries a 429 three
 * times (honouring Retry-After) and raises `ApiError` with the status.
 */
export async function makeCloudsmithRequest(
	ctx: CloudsmithCallContext,
	options: CloudsmithRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('cloudsmith', 'api_key');
	}
	const target = await resolveCloudsmithTarget(ctx, options.host);
	const base = target.base;
	const config = configFor(base, target.headers, options.timeoutMs);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: { ...options.query, ...target.query },
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	try {
		return await request<unknown>(config, requestOptions, {
			rateLimitConfig: CLOUDSMITH_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) {
			throw withoutRequestData(error, ctx.key, base, [
				...(options.sensitive ?? []),
				...target.secrets,
				// Core masks sensitive query values (`key`, `token`) on the error before
				// this sees it, so the values come from the outgoing query.
				...queryStrings(requestOptions.query),
			]);
		}
		throw error;
	}
}

const REDACTED = '[REDACTED]';

/** A run of the characters an email address is made of, `@` included. */
const ADDRESS_RUN = /[A-Za-z0-9._%+@-]+/g;
/** The domain characters after an `@`. */
const DOMAIN = /[A-Za-z0-9.-]+/y;

/**
 * Where an address's domain ends: after the letters that follow its last `.`
 * with two or more letters after it, or 0 when there is no such `.`.
 */
function domainEnd(domain: string): number {
	for (
		let dot = domain.lastIndexOf('.');
		dot > 0;
		dot = domain.lastIndexOf('.', dot - 1)
	) {
		let end = dot + 1;
		while (end < domain.length && /[A-Za-z]/.test(domain.charAt(end))) {
			end += 1;
		}
		if (end - dot > 2) return end;
	}
	return 0;
}

/**
 * Adds each email address in a run of address characters, reading the run
 * once: an address takes the local part since the last one ended, so
 * `alice@example.com+bob@example.org` gives two ranges.
 */
function emailSpans(run: string, offset: number, spans: Span[]): void {
	let start = 0;
	let at = run.indexOf('@');
	while (at !== -1) {
		DOMAIN.lastIndex = at + 1;
		const end = domainEnd(DOMAIN.exec(run)?.[0] ?? '');
		if (at > start && end > 0) {
			spans.push([offset + start, offset + at + 1 + end]);
			start = at + 1 + end;
		} else {
			start = at + 1;
		}
		at = run.indexOf('@', start);
	}
}

/**
 * International (`+1 415 555 0100`), North American (`(415) 555-0100`) and
 * bare-digit (`14155550100`) phone numbers.
 */
const PHONE =
	/\+\d[\d ()\t\u00a0\u2007\u202f.-]{5,18}\d|(?<!\w)\(?\d{3}\)?(?:[ \t\u00a0\u2007\u202f]+|[.-])\d{3}(?:[ \t\u00a0\u2007\u202f]+|[.-])\d{4}(?!\w)|(?<![\w.])\d{10,15}(?!\w|\.\d)/g;
/**
 * Runs of digit groups that start with a trunk 0 (`020 7946 0958`,
 * `(020) 7946 0958`, `06 12 34 56 78`); one run can hold several numbers.
 */
const NATIONAL_PHONE =
	/(?<![\w.+-])(?:\(0\d{1,4}\)|0\d{1,4})(?:(?:[ \t\u00a0\u2007\u202f]+|-)\d{2,8}){1,12}(?![\w-]|\.\d)/g;

/** A digit group, after its gap, that starts with a trunk 0. */
const TRUNK = /^(?:[ \t\u00a0\u2007\u202f]+|-)?\(?0/;

/** One digit group of a national number run, with the gap before it. */
const NATIONAL_PART =
	/(?:[ \t\u00a0\u2007\u202f]+|-)?[^ \t\u00a0\u2007\u202f-]+/g;

/**
 * Splits a run into numbers (a new trunk 0 after 9 digits starts the next one,
 * as does going past 13) and adds each that has 9 to 13 digits, so short
 * codes stay readable and `020 7946 0958 020 7946 0959` gives two ranges.
 */
function nationalSpans(run: string, offset: number, spans: Span[]): void {
	let current = '';
	let currentStart = 0;
	let count = 0;
	const flush = () => {
		if (!current) return;
		const lead = /^(?:[ \t\u00a0\u2007\u202f]+|-)/.exec(current)?.[0] ?? '';
		if (TRUNK.test(current) && count >= 9 && count <= 13) {
			spans.push([
				offset + currentStart + lead.length,
				offset + currentStart + current.length,
			]);
		}
		current = '';
		count = 0;
	};
	// Digits from each part to the end: a trunk group starts a new number only
	// when enough digits follow for one (`020 794609 08` stays one number).
	let left = run.replace(/\D/g, '').length;
	for (const match of run.matchAll(NATIONAL_PART)) {
		const part = match[0];
		const digits = part.replace(/\D/g, '').length;
		if (
			count >= 9 &&
			((TRUNK.test(part) && left >= 9) || count + digits > 13)
		) {
			flush();
		}
		if (!current) currentStart = match.index ?? 0;
		current += part;
		count += digits;
		left -= digits;
	}
	flush();
}

/** A `[start, end)` range of a string to drop. */
type Span = [number, number];

/** Stands in for each dropped character, so later patterns see a break there. */
const HIDDEN = '\ue000';

function hidden(text: string, spans: readonly Span[]): string {
	if (spans.length === 0) return text;
	const chars = text.split('');
	for (const [start, end] of spans) chars.fill(HIDDEN, start, end);
	return chars.join('');
}

/** Where a string's email addresses and phone numbers are. */
function contactSpans(text: string): Span[] {
	const spans: Span[] = [];
	for (const match of text.matchAll(ADDRESS_RUN)) {
		emailSpans(match[0], match.index ?? 0, spans);
	}
	for (const match of hidden(text, spans).matchAll(PHONE)) {
		const start = match.index ?? 0;
		spans.push([start, start + match[0].length]);
	}
	for (const match of hidden(text, spans).matchAll(NATIONAL_PHONE)) {
		nationalSpans(match[0], match.index ?? 0, spans);
	}
	return spans;
}

/** The text with each range replaced; ranges that overlap are replaced as one. */
function redact(text: string, spans: Span[]): string {
	if (spans.length === 0) return text;
	const sorted = [...spans].sort((a, b) => a[0] - b[0] || b[1] - a[1]);
	let out = '';
	let kept = 0;
	let open: Span | undefined;
	for (const [start, end] of sorted) {
		if (open && start < open[1]) {
			open = [open[0], Math.max(open[1], end)];
			continue;
		}
		if (open) {
			out += REDACTED;
			kept = open[1];
		}
		out += text.slice(kept, start);
		open = [start, end];
	}
	if (open) {
		out += REDACTED;
		kept = open[1];
	}
	return out + text.slice(kept);
}

/** A letter or digit next to a short sent value means it is part of a longer word. */
const WORD_CHAR = /[A-Za-z0-9]/;

/**
 * Drops each email address, phone number and sent string from one string.
 * All of them are found in the original text and overlapping ranges go as
 * one, so a sent value inside an address, an address inside a sent value and
 * a number that runs past a sent value's edge all go whole.
 */
function scrubString(text: string, sent: SentString[]): string {
	const spans = contactSpans(text);
	if (sent.length > 0) {
		const dropped = new Uint8Array(text.length);
		for (const [start, end] of spans) dropped.fill(1, start, end);
		// A dropped neighbour counts as a word edge for a short value.
		const edge = (index: number) =>
			index < 0 ||
			index >= text.length ||
			dropped[index] === 1 ||
			!WORD_CHAR.test(text.charAt(index));
		// Longest first, so a short value beside a longer one sees it dropped.
		for (const item of sent) {
			if (!item.text) continue;
			for (
				let at = text.indexOf(item.text);
				at !== -1;
				at = text.indexOf(item.text, at + 1)
			) {
				const end = at + item.text.length;
				if (item.wholeWord && !(edge(at - 1) && edge(end))) continue;
				spans.push([at, end]);
				dropped.fill(1, at, end);
			}
		}
	}
	return redact(text, spans);
}

/** A field named for a contact detail (`phone`, `owner_email`, `mobile`) holds one whatever its type. */
const CONTACT_KEY = /e-?mail|phone|mobile|msisdn|fax|telephone/i;

/** A value under a contact key: strings and numbers are dropped, arrays item by item. */
// `unknown` because the error body is untrusted provider JSON.
function contactValue(
	value: unknown,
	sent: SentString[],
	depth: number,
): unknown {
	if (typeof value === 'string' || typeof value === 'number') return REDACTED;
	if (Array.isArray(value) && depth <= MAX_ERROR_DEPTH) {
		return value.map((item) => contactValue(item, sent, depth + 1));
	}
	return scrubError(value, sent, depth);
}

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Provider requests and responses can include account data and secrets, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Cloudsmith quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Cloudsmith's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key: string | undefined,
	base: string,
	sensitive: readonly string[] = [],
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sensitive
			.filter((text) => text.length >= 2)
			.flatMap((text) => {
				// A provider can quote the request URL, where the value is percent-encoded.
				const encoded = encodedForm(text);
				return encoded !== undefined && encoded !== text
					? [text, encoded]
					: [text];
			})
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	// One pass per string: emails, phone numbers and sent values are all found
	// in the provider's own text, so none of them can hide part of another.
	const body = scrubError(withoutEchoedValues(error.body), sent);
	const message = cloudsmithErrorMessage(
		error.status,
		reasonPhrase(error.status),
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
			statusText: reasonPhrase(error.status),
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
 * A validation entry's location (`loc` or `path`): a string, or a list of
 * names and indexes. Other members (objects, null) are left out, so a
 * malformed body still gives the status error.
 */
// `unknown` because the location is untrusted provider JSON.
function locationOf(value: unknown): string | undefined {
	if (typeof value === 'string') return value.length > 0 ? value : undefined;
	if (!Array.isArray(value)) return undefined;
	const parts = value.filter(
		(part): part is string | number =>
			(typeof part === 'string' && part !== 'body') ||
			(typeof part === 'number' && Number.isFinite(part)),
	);
	return parts.length > 0 ? parts.join('.') : undefined;
}

// `unknown` because error bodies are untrusted provider JSON, narrowed below.
function textOf(value: unknown): string | undefined {
	if (typeof value === 'string' && value.trim().length > 0) return value.trim();
	if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
		// `unknown` because the nested error object's fields are narrowed one by one.
		const inner = value as Record<string, unknown>;
		return (
			textOf(inner.message) ??
			textOf(inner.Message) ??
			textOf(inner.msg) ??
			textOf(inner.detail) ??
			textOf(inner.reason)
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
				const where = locationOf(entry.loc) ?? locationOf(entry.path);
				return text && where ? `${where}: ${text}` : text;
			})
			.filter((part): part is string => typeof part === 'string')
			.slice(0, 5);
		return parts.length > 0 ? parts.join('; ') : undefined;
	}
	return undefined;
}

/**
 * The per-field reasons of a Cloudsmith validation error (`fields`: a list of
 * messages per field, `non_field_errors` for the request as a whole), such as
 * `upstream_url: This upstream URL is not permitted.`
 */
// `unknown` because the error body is untrusted provider JSON.
function cloudsmithFieldReasons(value: unknown): string | undefined {
	if (typeof value !== 'object' || value === null || Array.isArray(value)) {
		return undefined;
	}
	const parts = Object.entries(value)
		.map(([field, reasons]) => {
			const text = Array.isArray(reasons)
				? reasons
						.filter((reason): reason is string => typeof reason === 'string')
						.join(' ')
				: textOf(reasons);
			if (!text) return undefined;
			return field === 'non_field_errors' ? text : `${field}: ${text}`;
		})
		.filter((part): part is string => typeof part === 'string')
		.slice(0, 5);
	return parts.length > 0 ? parts.join('; ') : undefined;
}

/**
 * The reason in a Cloudsmith error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`, followed by the per-field reasons of a validation error. A bare
 * text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function cloudsmithErrorMessage(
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
		textOf(fields.error_description) ??
		textOf(fields.title) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details) ??
		textOf(fields.Message);
	const fieldReasons = cloudsmithFieldReasons(fields.fields);
	if (fieldReasons)
		reason = reason ? `${reason} ${fieldReasons}` : fieldReasons;
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `Cloudsmith ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/**
 * Standard reason phrases. The response's own reason phrase is never kept: a
 * gateway can put request values in it.
 */
const REASON_PHRASES: Record<number, string> = {
	400: 'Bad Request',
	401: 'Unauthorized',
	402: 'Payment Required',
	403: 'Forbidden',
	404: 'Not Found',
	405: 'Method Not Allowed',
	406: 'Not Acceptable',
	408: 'Request Timeout',
	409: 'Conflict',
	410: 'Gone',
	412: 'Precondition Failed',
	413: 'Content Too Large',
	415: 'Unsupported Media Type',
	422: 'Unprocessable Entity',
	423: 'Locked',
	429: 'Too Many Requests',
	500: 'Internal Server Error',
	501: 'Not Implemented',
	502: 'Bad Gateway',
	503: 'Service Unavailable',
	504: 'Gateway Timeout',
};

function reasonPhrase(status: number): string {
	return REASON_PHRASES[status] ?? '';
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

/** Body fields that carry env-file text (`envContents`, a secret file's `contents`). */
const ENV_TEXT_KEY = /^(envContents|contents)$/;

/** The non-empty lines of env-file text and the value after each `KEY=`. */
export function envTextParts(text: string): string[] {
	const parts: string[] = [];
	for (const raw of text.split(/\r?\n/)) {
		const line = raw.trim();
		if (!line || line.startsWith('#')) continue;
		parts.push(line);
		const equals = line.indexOf('=');
		if (equals > 0) {
			const value = line
				.slice(equals + 1)
				.trim()
				.replace(/^(['"])(.*)\1$/, '$2');
			if (value) parts.push(value);
		}
	}
	return parts;
}

/**
 * A sent string as a URL quotes it, or undefined for one with a lone surrogate
 * (encodeURIComponent throws on it; the raw value is still scrubbed).
 */
function encodedForm(value: string): string | undefined {
	try {
		return encodeURIComponent(value);
	} catch {
		return undefined;
	}
}

/**
 * Every string this call sent (JSON body, query values, path values), longest
 * first, so a message that quotes one back loses it while keeping its reason.
 * Any of them can be user data (a name, a note), so length doesn't exempt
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
			// A provider can quote the request URL, where the value is percent-encoded.
			const encoded = encodedForm(value);
			if (
				encoded !== undefined &&
				encoded !== value &&
				value.length >= (secret ? 1 : 2) &&
				!found.has(encoded)
			) {
				found.set(encoded, encoded.length < WHOLE_WORD_BELOW);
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
				// Env-file text (`KEY=value` lines): an error can quote one value
				// back, so each line and each value counts as sent on its own.
				if (ENV_TEXT_KEY.test(key) && typeof inner === 'string') {
					for (const part of envTextParts(inner)) visit(part, depth + 1, true);
				}
			}
		}
	};
	visit(request.body, 0, false);
	visit(request.query, 0, false);
	visit(request.path, 0, true);
	visit(request.headers, 0, true);
	return [...found]
		.map(([text, wholeWord]) => ({ text, wholeWord }))
		.sort((a, b) => b.text.length - a.text.length);
}

/** String query values the call sent (list items too), read before core masks any of them. */
function queryStrings(
	// `unknown` because query values are validated scalars or lists.
	query: Record<string, unknown> | undefined,
): string[] {
	if (!query) return [];
	return Object.values(query).flatMap((value) =>
		Array.isArray(value)
			? value.filter((item): item is string => typeof item === 'string')
			: typeof value === 'string'
				? [value]
				: [],
	);
}

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Drops emails, phone numbers and every string the call sent from an error
 * body, keys included; a field named for a contact detail loses its value.
 * Emails and phone numbers are people's data even when this call did not
 * send them (a member the error names, an owner's phone).
 */
// `unknown` because the error body is untrusted provider JSON.
function scrubError(value: unknown, sent: SentString[], depth = 0): unknown {
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (typeof value === 'string') return scrubString(value, sent);
	if (Array.isArray(value)) {
		return value.map((item) => scrubError(item, sent, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field is scrubbed by its own type.
		const result: Record<string, unknown> = {};
		let renamed = 0;
		// Generated names skip the object's own keys, so no entry is overwritten.
		const taken = new Set(Object.keys(value));
		const fresh = () => {
			let name = `${REDACTED}#${renamed++}`;
			while (taken.has(name) || name in result) {
				name = `${REDACTED}#${renamed++}`;
			}
			return name;
		};
		for (const [key, inner] of Object.entries(value)) {
			// A key can be caller data too (a field error keyed by an email).
			const name = scrubError(key, sent, depth + 1) as string;
			result[name === key ? key : fresh()] = CONTACT_KEY.test(key)
				? contactValue(inner, sent, depth + 1)
				: scrubError(inner, sent, depth + 1);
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
 * `<base>/v1/repos/acme-corp/packages/?…` → `<base>/v1/repos/{owner}/{identifier}/?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://api.cloudsmith.io/v1/repos/acme-corp/packages/?…` → `https://api.cloudsmith.io/v1/repos/acme-corp/packages/?[REDACTED]`. */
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
