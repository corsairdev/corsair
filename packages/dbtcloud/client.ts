import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * dbt Cloud's Administrative API v2 and v3
 * (https://docs.getdbt.com/docs/dbt-cloud-apis/admin-cloud-api), served on
 * each account's access URL. Every route takes a service account token or a
 * personal access token as `Authorization: Bearer <token>`. This is the US
 * multi-tenant host, used when an account stores no access URL.
 */
export const DBTCLOUD_API_BASE = 'https://cloud.getdbt.com';

export const DBTCLOUD_DEFAULT_TIMEOUT_MS = 60_000;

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
export type DbtcloudCallContext = {
	key: string;
	tenantId?: string;
	options: { accessUrl?: string };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeDbtcloudPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid dbt Cloud path value');
	}
	return encodeURIComponent(value);
}

export type DbtcloudHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type DbtcloudRequest = {
	method: DbtcloudHttpMethod;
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
	/**
	 * Path values the operation already encoded itself (a file path whose
	 * slashes stay): sent as they are, while the route keeps its placeholder,
	 * so error URLs never show them.
	 */
	rawPathValues?: Set<string>;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	timeoutMs?: number;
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

/**
 * The hosts an access URL may name: cloud.getdbt.com (US), emea.dbt.com,
 * au.dbt.com, a cell host (`ab123.us1.dbt.com`, `ab123.eu2.dbt.com`, ...) or a
 * single-tenant host, all under getdbt.com or dbt.com ("Regions & IP
 * addresses"). Anything else is refused, so a stored value can never send the
 * token to another server.
 */
const DBT_HOST =
	/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:getdbt|dbt)\.com$/;

/**
 * An account's access URL as `https://<host>` (Account settings > Access
 * URLs). A bare host gets https; another scheme, a port, a path, a query or
 * user info is refused.
 */
export function dbtcloudAccessUrl(value: string): string {
	const text = value.trim().replace(/\/+$/, '');
	const refused = new Error(
		'Invalid dbt Cloud access URL: use the https address from Account settings > Access URLs, e.g. https://ab123.us1.dbt.com',
	);
	if (/[?#@\s]/.test(text)) throw refused;
	let url: URL;
	try {
		url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(text) ? text : `https://${text}`);
	} catch {
		throw refused;
	}
	if (
		url.protocol !== 'https:' ||
		url.port !== '' ||
		url.pathname !== '/' ||
		!DBT_HOST.test(url.hostname)
	) {
		throw refused;
	}
	return `https://${url.hostname}`;
}

/** One dbt Cloud login: the token and its account's access URL. */
export type DbtcloudCredential = { key: string; accessUrl: string };

/** The key builder's value: the token and access URL as JSON, or a bare token (tests and direct calls). */
function boundCredential(value: string): { key: string; accessUrl?: string } {
	if (!value.startsWith('{')) return { key: value };
	try {
		const parsed: unknown = JSON.parse(value);
		if (
			parsed &&
			typeof parsed === 'object' &&
			'key' in parsed &&
			typeof parsed.key === 'string'
		) {
			const accessUrl: unknown = (parsed as Record<string, unknown>).accessUrl;
			return {
				key: parsed.key,
				accessUrl:
					typeof accessUrl === 'string' && accessUrl ? accessUrl : undefined,
			};
		}
	} catch {
		// Only a credential envelope from the key builder has this form.
	}
	throw new AuthMissingError('dbtcloud', 'api_key');
}

/**
 * The credential a call uses: the access URL the key builder bound to the
 * token, else the `accessUrl` option for the default tenant only, else
 * cloud.getdbt.com.
 */
export function credentialOf(ctx: DbtcloudCallContext): DbtcloudCredential {
	const local =
		(ctx.tenantId ?? 'default') === 'default' ? ctx.options : undefined;
	const bound = boundCredential(ctx.key);
	if (!bound.key) throw new AuthMissingError('dbtcloud', 'api_key');
	const accessUrl = bound.accessUrl ?? local?.accessUrl;
	return {
		key: bound.key,
		accessUrl: accessUrl ? dbtcloudAccessUrl(accessUrl) : DBTCLOUD_API_BASE,
	};
}

function configFor(
	base: string,
	key: string,
	timeoutMs?: number,
	rawPathValues?: Set<string>,
) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: (value: string) =>
			rawPathValues?.has(value) ? value : encodeDbtcloudPathValue(value),
		TIMEOUT: Math.ceil(timeoutMs ?? DBTCLOUD_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * dbt Cloud allows 5,000 Administrative API requests per minute per account.
 * Past that it answers 429 and enforces a five-minute cooldown; SCIM user
 * writes allow 20 per 5 seconds and send `Retry-After` ("API rate limits").
 * Core sleeps any `Retry-After` in full, so it sends each request once
 * (`maxRetries: 0`) and `makeDbtcloudRequest` retries a 429 itself, only when
 * `Retry-After` asks for a minute or less: up to three times, a minute in
 * all. A 429 without the header is the five-minute cooldown and reaches the
 * caller at once.
 */
export const DBTCLOUD_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
	},
};

/** How many times a 429 is retried. */
export const DBTCLOUD_MAX_RETRIES = 3;

/**
 * The longest wait before a retry, and for all of a call's retries together;
 * past it the 429 reaches the caller at once.
 */
export const DBTCLOUD_MAX_RETRY_WAIT_MS = 60_000;

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: not a 429, no `Retry-After` (the five-minute cooldown), out of
 * retries, a wait past a minute (alone or with the waits before it).
 */
export function dbtcloudRetryWaitMs(
	error: ApiError,
	attempt: number,
	waited = 0,
): number | undefined {
	if (error.status !== 429 || attempt > DBTCLOUD_MAX_RETRIES) return undefined;
	const wait = error.retryAfter;
	if (wait === undefined) return undefined;
	// All the waits of one call together stay within the cap too.
	return waited + wait > DBTCLOUD_MAX_RETRY_WAIT_MS ? undefined : wait;
}

function mediaTypeFor(options: DbtcloudRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

/**
 * Sends one dbt Cloud call through core's transport; retries a 429 as
 * `dbtcloudRetryWaitMs` allows and raises `ApiError` with the status.
 */
export async function makeDbtcloudRequest(
	ctx: DbtcloudCallContext,
	options: DbtcloudRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('dbtcloud', 'api_key');
	}
	const credential = credentialOf(ctx);
	const base = credential.accessUrl;
	const config = configFor(
		base,
		credential.key,
		options.timeoutMs,
		options.rawPathValues,
	);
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
				rateLimitConfig: DBTCLOUD_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			const wait =
				error instanceof ApiError
					? dbtcloudRetryWaitMs(error, attempt, waited)
					: undefined;
			if (wait !== undefined) {
				waited += wait;
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			if (error instanceof ApiError) {
				throw withoutRequestData(
					error,
					credential.key,
					base,
					options.sensitive,
					options.kept,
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
 * Core keeps the sent body on `ApiError.request`. dbt Cloud requests and responses carry private data (user emails, warehouse connection details, job logs and run artifacts) so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case dbt Cloud quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides dbt Cloud's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = DBTCLOUD_API_BASE,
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
	const message = dbtcloudErrorMessage(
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

// `unknown` because error bodies are untrusted provider JSON.
function recordOf(value: unknown): Record<string, unknown> | undefined {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

/**
 * A 400's field errors in dbt Cloud's `data`: `{ field: ["message", ...] }`
 * or `{ field: "message" }`, read as `field: message`, five at most.
 */
// `unknown` because the field errors are untrusted provider JSON.
function fieldErrorsOf(value: unknown): string | undefined {
	const data = recordOf(value);
	if (!data) return undefined;
	const parts = Object.entries(data)
		.map(([field, said]) => {
			const text = Array.isArray(said)
				? said.filter((item) => typeof item === 'string').join(' ')
				: typeof said === 'string'
					? said
					: undefined;
			return text?.trim() ? `${field}: ${text.trim()}` : undefined;
		})
		.filter((part): part is string => part !== undefined)
		.slice(0, 5);
	return parts.length > 0 ? parts.join('; ') : undefined;
}

/**
 * The reason in a dbt Cloud error body: dbt Cloud's `status.user_message` and
 * `status.developer_message` with the field errors in `data`, else `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function dbtcloudErrorMessage(
	status: number,
	statusText: string,
	body: unknown,
): string {
	const fields =
		typeof body === 'object' && body !== null && !Array.isArray(body)
			? // `unknown` because an error body's fields are narrowed one by one below.
				(body as Record<string, unknown>)
			: {};
	// dbt Cloud's envelope: `{ status: { code, user_message, developer_message },
	// data }`, with a 400's field errors in `data` (`{ name: ["..."] }`).
	const envelope = recordOf(fields.status);
	const said = envelope
		? [textOf(envelope.user_message), textOf(envelope.developer_message)]
				.filter((part, index, all): part is string =>
					Boolean(part && all.indexOf(part) === index),
				)
				.join('; ')
		: '';
	const fieldErrors = envelope ? fieldErrorsOf(fields.data) : undefined;
	const dbtReason =
		[said, fieldErrors].filter((part) => Boolean(part)).join(': ') || undefined;
	// An OAuth-style body ({error, error_description}) names its reason in the
	// description; the error code alone (`invalid_token`) says too little.
	const described = textOf(fields.error_description);
	let reason =
		dbtReason ??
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
	const text = `dbt Cloud ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/**
 * Strings shorter than this are matched as whole words only, so they can't
 * take out letters or digits inside other words; under 3 characters only
 * path ids and secret fields are matched at all.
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
	const visit = (
		value: unknown,
		depth: number,
		secret: boolean,
		sentBody = false,
	) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			// A value under 3 characters (`US`, `is`) is a common word: it is
			// scrubbed only as a path id or under a secret field (Y49).
			if ((value.length >= 3 || secret) && !found.has(value)) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			return;
		}
		// Any number in the body is customer data (a field value of 7500); in the query
		// (page sizes, limits) only five digits or more, or under a secret-looking key.
		if (
			typeof value === 'number' &&
			(secret || sentBody || Math.abs(value) >= 10_000)
		) {
			const text = String(value);
			if (!found.has(text)) found.set(text, true);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, secret, sentBody);
			return;
		}
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				visit(inner, depth + 1, secret || isSecretKey(key), sentBody);
			}
		}
	};
	visit(request.body, 0, false, true);
	visit(request.query, 0, false);
	visit(request.path, 0, true);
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
 * `<base>/api/v2/accounts/4821/?page_size=5` → `<base>/api/v2/accounts/{account_id}/?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = DBTCLOUD_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/api/v3/accounts/?page_size=5` → `https://…/api/v3/accounts/?[REDACTED]`. */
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
