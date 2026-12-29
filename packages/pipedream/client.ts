import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { PipedreamEnvironment } from './auth';
import {
	credentialSecrets,
	forgetPipedreamToken,
	pipedreamAccessToken,
	pipedreamCredential,
} from './auth';

/**
 * Pipedream's Connect REST API (https://pipedream.com/docs/connect/api-reference/),
 * cloud only. Every route takes a Bearer token minted from the workspace's
 * OAuth client ID and secret (auth.ts) and names the project environment in
 * `x-pd-environment`.
 */
export const PIPEDREAM_API_BASE = 'https://api.pipedream.com';

export const PIPEDREAM_DEFAULT_TIMEOUT_MS = 60_000;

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
 * What a call needs from the endpoint context: the key builder's credential
 * (auth.ts).
 */
export type PipedreamCallContext = {
	key: string;
	tenantId?: string;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodePipedreamPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Pipedream path value');
	}
	return encodeURIComponent(value);
}

export type PipedreamHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type PipedreamRequest = {
	method: PipedreamHttpMethod;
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
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	/**
	 * Caller strings that aren't values the transport can see: map keys
	 * (metadata keys). Scrubbed from error bodies like the
	 * values sent.
	 */
	sensitive?: string[];
	/**
	 * Strings the call sent from a closed list (enum values): the error scrub
	 * keeps them, so the provider's reason still names them.
	 */
	kept?: string[];
};

function configFor(
	base: string,
	key: string,
	environment: PipedreamEnvironment,
) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodePipedreamPathValue,
		TIMEOUT: PIPEDREAM_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
			// The project environment every Connect route acts in (Pipedream's SDK
			// sends it on every call).
			'x-pd-environment': environment,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core sleeps any `Retry-After` in full, however long (an hourly or daily
 * reset), so it sends each request once (`maxRetries: 0`) and
 * `makePipedreamRequest` retries a 429 itself: up to three times, after
 * `Retry-After` (seconds) or 1, 2 and 4 seconds, and never when the wait would
 * pass a minute. That 429 reaches the caller at once with its `retryAfter`.
 */
export const PIPEDREAM_RATE_LIMIT_CONFIG: RateLimitConfig = {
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

/** How many times a 429 is retried. */
export const PIPEDREAM_MAX_RETRIES = 3;

/**
 * The longest wait before a retry, and for all of a call's retries together;
 * past it the 429 reaches the caller at once.
 */
export const PIPEDREAM_MAX_RETRY_WAIT_MS = 60_000;

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: not a 429, out of retries, a wait past a minute (alone or with
 * the waits before it).
 */
export function pipedreamRetryWaitMs(
	error: ApiError,
	attempt: number,
	waited = 0,
): number | undefined {
	if (error.status !== 429 || attempt > PIPEDREAM_MAX_RETRIES) return undefined;
	const wait = error.retryAfter ?? 1000 * 2 ** (attempt - 1);
	// All the waits of one call together stay within the cap too.
	return waited + wait > PIPEDREAM_MAX_RETRY_WAIT_MS ? undefined : wait;
}

function mediaTypeFor(options: PipedreamRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

/**
 * Sends one Pipedream call through core's transport; retries a 429 as
 * `pipedreamRetryWaitMs` allows and raises `ApiError` with the status.
 */
export async function makePipedreamRequest(
	ctx: PipedreamCallContext,
	options: PipedreamRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('pipedream', 'api_key');
	}
	const credential = pipedreamCredential(ctx.key);
	const base = PIPEDREAM_API_BASE;
	// The client secret, its ID and each token minted for them are scrubbed
	// from errors like the values sent.
	const sensitive = [
		...credentialSecrets(credential),
		...(options.sensitive ?? []),
	];
	let minted = false;
	const bearer = async () => {
		const access = await pipedreamAccessToken(credential);
		minted = access.minted;
		sensitive.push(access.token);
		return access.token;
	};
	let config = configFor(base, await bearer(), credential.environment);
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
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		try {
			return await request<unknown>(config, requestOptions, {
				rateLimitConfig: PIPEDREAM_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			// Pipedream answers an expired or revoked token with 401: a cached
			// token is dropped and the call goes once more with a new one. A token
			// minted for this call is not retried.
			if (error instanceof ApiError && error.status === 401 && !minted) {
				forgetPipedreamToken(credential);
				config = configFor(base, await bearer(), credential.environment);
				continue;
			}
			const wait =
				error instanceof ApiError
					? pipedreamRetryWaitMs(error, attempt, waited)
					: undefined;
			if (wait !== undefined) {
				waited += wait;
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			if (error instanceof ApiError) {
				throw withoutRequestData(error, ctx.key, base, sensitive, options.kept);
			}
			throw error;
		}
	}
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Pipedream requests and responses carry private data (end users' ids and connected app accounts, trigger events, and app data sent through actions and the proxy) so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Pipedream quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Pipedream's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = PIPEDREAM_API_BASE,
	sensitive: readonly string[] = [],
	kept: readonly string[] = [],
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sensitive
			.filter((text) => text.length >= 1)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(error.request).filter(
			(sent) => sent.text === key || !kept.includes(sent.text),
		),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(error.body), sent);
	const message = pipedreamErrorMessage(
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
function isPathPart(part: unknown): part is string | number {
	return typeof part === 'string' || typeof part === 'number';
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
				const said =
					textOf(entry.msg) ??
					textOf(entry.message) ??
					textOf(entry.detail) ??
					textOf(entry.title);
				// The entry's machine code (`code`, `reason`, or `error` beside a
				// message) says which rule failed; it stays next to the text.
				const code = [entry.code, entry.reason, entry.error]
					.find(
						(value): value is string =>
							typeof value === 'string' && value.trim().length > 0,
					)
					?.trim();
				const text = said && code && code !== said ? `${said} (${code})` : said;
				const where = Array.isArray(entry.loc)
					? entry.loc
							.filter(isPathPart)
							.filter((part) => part !== 'body')
							.join('.')
					: typeof entry.path === 'string'
						? entry.path
						: Array.isArray(entry.path)
							? entry.path.filter(isPathPart).join('.')
							: typeof entry.field === 'string' && entry.field.length > 0
								? entry.field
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
 * The reason in a Pipedream error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function pipedreamErrorMessage(
	status: number,
	statusText: string,
	body: unknown,
): string {
	const fields =
		typeof body === 'object' && body !== null && !Array.isArray(body)
			? // `unknown` because an error body's fields are narrowed one by one below.
				(body as Record<string, unknown>)
			: {};
	// An OAuth-style body ({error, error_description}) names its reason in the
	// description; the error code alone (`invalid_token`) says too little.
	const described = textOf(fields.error_description);
	let reason =
		(described && typeof fields.error === 'string'
			? `${fields.error}: ${described}`
			: undefined) ??
		textOf(fields.message) ??
		textOf(fields.error) ??
		described ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.nested_errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const code = [
		fields.code,
		fields.reason,
		fields.error_code,
		fields.type,
	].find(
		(value): value is string =>
			typeof value === 'string' && /^[A-Za-z0-9_.-]+$/.test(value),
	);
	if (reason && code && !reason.includes(code)) reason = `${reason} (${code})`;
	const text = `Pipedream ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/**
 * Credentials shorter than this are matched as whole words only, so they
 * can't take out letters or digits inside other words. Sent values are
 * always matched as whole words (secrets anywhere), and under 3 characters
 * only under a secret field.
 */
const WHOLE_WORD_BELOW = 6;
/**
 * Whether a field holds a secret or contact value, read by whole name
 * segments (`api_key`, `accessToken`, `otp_code`, `phone_number`), never
 * inside ordinary names (`max_tokens`, `page_number`, `country_code`,
 * `keyword`). Numbers sent under such a field are scrubbed.
 */
function isSecretKey(key: string): boolean {
	const parts = key
		.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter((part) => part.length > 0);
	const has = (...words: string[]) =>
		words.some((word) => parts.includes(word));
	if (
		has(
			'pass',
			'password',
			'passcode',
			'cfmap',
			'ctok',
			'passphrase',
			'secret',
			'token',
			'credential',
			'credentials',
			'otp',
			'pin',
			'ssn',
			'phone',
			'email',
			'signature',
		)
	)
		return true;
	// `api_key`, `privateKey`; a bare `key` is a lookup key.
	if (parts.length > 1 && parts[parts.length - 1] === 'key') return true;
	if (has('code') && has('otp', 'verification', 'auth', 'mfa', 'recovery'))
		return true;
	if (has('number') && has('phone', 'card', 'account', 'tax', 'passport'))
		return true;
	return parts.length === 1 && (parts[0] === 'to' || parts[0] === 'from');
}

/**
 * Fields whose sent value is a setting from Pipedream's own vocabulary (a region,
 * a size, a version): the error scrub keeps them, so the vendor's reason can
 * still name the value it refused (Y49, Y81).
 */
const KEPT_FIELDS: ReadonlySet<string> = new Set([
	'app',
	'app_id',
	'app_slug',
	'auth_type',
	'category_name',
	'platform_version',
	'scope',
	'version',
]);

/**
 * Field names that hold an identifier (`account_id`, `accountId`, `phone`):
 * a number sent under one is scrubbed at five digits or more; any other
 * number (a count, an amount, a coordinate) stays in the message (Y98).
 */
const IDENTIFIER_KEY =
	/(?:^|_)(?:id|ids|no|num|number|account|phone|zip|ssn|ein|tin)$|[a-z](?:Id|Ids|No|Num|Number)$/;

/**
 * The error body's own field names, which the message is read from. They are
 * never caller data, so a sent value that matches one (a free-form key `user`
 * inside `user_message`) leaves them in place; their values are still scrubbed.
 */
const ENVELOPE_KEYS: ReadonlySet<string> = new Set([
	'status',
	'user_message',
	'developer_message',
	'data',
	'code',
	'reason',
	'error_code',
	'type',
	'error',
	'error_description',
	'message',
	'detail',
	'errors',
	'nested_errors',
	'details',
	'field',
	'title',
	'is_success',
]);

type SentString = { text: string; wholeWord: boolean };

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
	const visit = (value: unknown, depth: number, secret: boolean) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			// A value under 3 characters (`US`, `is`) is a common word: it is
			// scrubbed only under a secret field (Y49, Y81).
			if (
				HAS_WORD.test(value) &&
				(value.length >= 3 || secret) &&
				!found.has(value)
			) {
				// Whole words at every length, so `default` or `neo4j` never takes
				// letters out of other words; a secret goes wherever it appears.
				found.set(value, !secret);
			}
			return;
		}
		// A number is scrubbed under a secret field, or at five digits or more
		// (an account or card number). A count, size or limit (`threads: 0`)
		// stays, so the reason ("greater than or equal to 1") reads whole.
		if (typeof value === 'number' && (secret || Math.abs(value) >= 10_000)) {
			const text = String(value);
			if (!found.has(text)) found.set(text, true);
			return;
		}
		// A multipart upload: every field and each file's name was sent.
		if (typeof FormData !== 'undefined' && value instanceof FormData) {
			for (const [name, part] of value.entries()) {
				visit(
					typeof part === 'string' ? part : part.name,
					depth + 1,
					secret || isSecretKey(name),
				);
			}
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, secret);
			return;
		}
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				// A setting from the vendor's own vocabulary is not personal text.
				if (
					!secret &&
					KEPT_FIELDS.has(key) &&
					(typeof inner === 'string' || typeof inner === 'number')
				)
					continue;
				// A count, size, amount or coordinate is not an identifier (Y98); a
				// number under a secret name (`pin`, `otp_code`) still is scrubbed.
				if (
					!secret &&
					!isSecretKey(key) &&
					!IDENTIFIER_KEY.test(key) &&
					(typeof inner === 'number' ||
						(Array.isArray(inner) &&
							inner.every((item) => typeof item === 'number')))
				)
					continue;
				visit(inner, depth + 1, secret || isSecretKey(key));
			}
		}
	};
	visit(request.body, 0, false);
	visit(request.formData, 0, false);
	visit(request.query, 0, false);
	// Path values follow the same rules (Y81): an enum or a short id stays.
	visit(request.path, 0, false);
	return [...found]
		.map(([text, wholeWord]) => ({ text, wholeWord }))
		.sort((a, b) => b.text.length - a.text.length);
}

/** A letter or digit: a sent value without one is never scrubbed (Y106). */
const HAS_WORD = /[\p{L}\p{N}]/u;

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
/**
 * Pipedream's own addresses, never scrubbed (Y97): support@pipedream.com, with both edges
 * anchored, and hosts under pipedream.com as whole labels, so
 * `bob@notpipedream.com` or `pipedream.com.evil.net` is not one (Y117). An
 * email at a Pipedream host other than these is still an email.
 */
const VENDOR_ADDRESS =
	/(?<![A-Za-z0-9._%+-])(?:support@pipedream\.com)(?![A-Za-z0-9-]|\.[A-Za-z0-9])|(?<![A-Za-z0-9._%+@-])(?:[A-Za-z0-9-]+\.)*(?:pipedream\.com)(?![A-Za-z0-9-]|\.[A-Za-z0-9])/gi;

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
	// The vendor's own addresses stay readable (Y97), but only their exact
	// span: the rest of a sent value or an email around one still goes
	// (Y117). Secrets (the indexOf marks below) are never kept.
	const vendor = [...text.matchAll(VENDOR_ADDRESS)].map((match) => ({
		start: match.index ?? 0,
		end: (match.index ?? 0) + match[0].length,
	}));
	const markOutsideVendor = (start: number, end: number, label: string) => {
		let from = start;
		for (const range of vendor) {
			if (range.end <= from || range.start >= end) continue;
			if (range.start > from)
				marks.push({ start: from, end: range.start, label });
			from = Math.max(from, range.end);
		}
		if (from < end) marks.push({ start: from, end, label });
	};
	for (const [pattern, label] of UNSENT) {
		for (const match of text.matchAll(pattern)) {
			const at = match.index ?? 0;
			markOutsideVendor(
				at + (match[1]?.length ?? 0),
				at + match[0].length,
				label,
			);
		}
	}
	for (const item of sent) {
		// A value with no letter or digit (``, ` `, `-`) matches all over the
		// message, and indexOf('') never moves on (Y91, Y106).
		if (!HAS_WORD.test(item.text)) continue;
		if (item.wholeWord) {
			const pattern = new RegExp(
				`(?<![A-Za-z0-9])${escapeRegExp(item.text)}(?![A-Za-z0-9])`,
				'g',
			);
			for (const match of text.matchAll(pattern)) {
				const at = match.index ?? 0;
				markOutsideVendor(at, at + match[0].length, REDACTED);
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
			const kept =
				ENVELOPE_KEYS.has(key) ||
				(name === key && !key.startsWith(`${REDACTED}#`));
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
 * `<base>/v1/connect/4821/accounts?page_size=5` → `<base>/v1/connect/{project_id}/accounts?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = PIPEDREAM_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/v1/connect/apps?page_size=5` → `https://…/v1/connect/apps?[REDACTED]`. */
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
