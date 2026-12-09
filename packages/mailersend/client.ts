import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * MailerSend's HTTP API (https://developers.mailersend.com/llms-full.txt). Every route takes a MailerSend API token as a Bearer token in
 * the `Authorization` header.
 */
export const MAILERSEND_API_BASE = 'https://api.mailersend.com/v1';

export const MAILERSEND_DEFAULT_TIMEOUT_MS = 60_000;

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
export type MailerSendCallContext = {
	tenantId?: string;
	key: string;
	options: { baseUrl?: string };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeMailerSendPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid MailerSend path value');
	}
	return encodeURIComponent(value);
}

export type MailerSendHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type MailerSendRequest = {
	method: MailerSendHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	timeoutMs?: number;
	/**
	 * Caller strings that aren't values the transport can see: map keys
	 * (metadata keys). Scrubbed from error bodies like the values sent.
	 */
	sensitive?: string[];
};

function configuredBaseUrl(ctx: MailerSendCallContext): string | undefined {
	return (ctx.tenantId ?? 'default') === 'default'
		? ctx.options.baseUrl?.trim()
		: undefined;
}

/** The API base: the plugin's `baseUrl` option (a proxy in front of it), else MailerSend's own. */
export function baseUrlOf(ctx: MailerSendCallContext): string {
	const configured = configuredBaseUrl(ctx);
	if (!configured) return MAILERSEND_API_BASE;
	const url = new URL(configured);
	if (url.href.includes('?') || url.href.includes('#')) {
		throw new Error('MailerSend baseUrl cannot include a query or fragment');
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'MailerSend baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	return withoutTrailingSlashes(configured);
}

/** `url` without its trailing slashes (a loop: CodeQL flags `/\/+$/` on input as slow). */
function withoutTrailingSlashes(url: string): string {
	let end = url.length;
	while (end > 0 && url[end - 1] === '/') end--;
	return url.slice(0, end);
}

function configFor(base: string, key: string, timeoutMs?: number) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeMailerSendPathValue,
		TIMEOUT: Math.ceil(timeoutMs ?? MAILERSEND_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core reads the rate-limit headers onto a 429 but never retries it: it would
 * sleep any `Retry-After` in full. `mailersendRetryWaitMs` retries the short
 * waits of the per-minute limit and never the daily request quota.
 */
export const MAILERSEND_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
		limit: 'x-ratelimit-limit',
		remaining: 'x-ratelimit-remaining',
	},
};

/** Retries of a 429, each after the wait `mailersendRetryWaitMs` gives. */
const MAILERSEND_MAX_RETRIES = 3;
/** The longest wait retried; a 429 asking for more returns to the caller at once. */
const MAILERSEND_MAX_RETRY_WAIT_MS = 60_000;
/**
 * MailerSend's code for the daily request quota ("Your account reached its API
 * daily quota limit", reset at midnight UTC): its 429 still says
 * `retry-after: 59`, but a retry only spends the next attempt.
 */
const DAILY_QUOTA_CODE = '#MS42901';

/** True when a 429 body is the daily request quota, not the per-minute limit. */
// `unknown` because the error body is untrusted provider JSON.
function isDailyQuota(body: unknown): boolean {
	const message =
		typeof body === 'object' && body !== null && !Array.isArray(body)
			? (body as { message?: unknown }).message
			: body;
	return typeof message === 'string' && message.includes(DAILY_QUOTA_CODE);
}

/**
 * The wait before retrying a failed call (attempt 1 is the first call), or
 * undefined when it must not be retried: not a 429, the daily quota, out of
 * retries, or a wait past a minute. The wait is `Retry-After`, else 1, 2 and
 * 4 seconds.
 */
// `unknown` because any error can reach the retry loop.
export function mailersendRetryWaitMs(
	error: unknown,
	attempt: number,
): number | undefined {
	if (
		!(error instanceof ApiError) ||
		error.status !== 429 ||
		attempt > MAILERSEND_MAX_RETRIES ||
		isDailyQuota(error.body)
	) {
		return undefined;
	}
	const wait = error.retryAfter ?? 1000 * 2 ** (attempt - 1);
	return wait > MAILERSEND_MAX_RETRY_WAIT_MS ? undefined : wait;
}

/** One call through core's transport, retried as `mailersendRetryWaitMs` allows. */
async function requestWithRetries(
	config: ReturnType<typeof configFor>,
	options: ApiRequestOptions,
): Promise<unknown> {
	for (let attempt = 1; ; attempt++) {
		try {
			return await request<unknown>(config, options, {
				rateLimitConfig: MAILERSEND_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			const wait = mailersendRetryWaitMs(error, attempt);
			if (wait === undefined) throw error;
			await new Promise((resolve) => setTimeout(resolve, wait));
		}
	}
}

function mediaTypeFor(options: MailerSendRequest): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

/**
 * Sends one MailerSend call through core's transport, retrying a 429 as
 * `mailersendRetryWaitMs` allows, and raises `ApiError` with the status.
 */
export async function makeMailerSendRequest(
	ctx: MailerSendCallContext,
	options: MailerSendRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('mailersend', 'api_key');
	}
	const base = baseUrlOf(ctx);
	const config = configFor(base, ctx.key, options.timeoutMs);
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
	try {
		return await requestWithRetries(config, requestOptions);
	} catch (error) {
		if (error instanceof ApiError) {
			throw withoutRequestData(
				error,
				ctx.key,
				base,
				options.sensitive,
				options.query,
			);
		}
		throw withoutSecrets(error, [ctx.key, ...(options.sensitive ?? [])]);
	}
}

/** What a send answered: its body (if any) and the headers it documents. */
export type MailerSendSendResult = {
	// `unknown` because the body (a suppression warning, or none) is validated by the output schema.
	body: unknown;
	/** `x-message-id` (email) or `x-sms-message-id` (SMS): what the send created. */
	messageId: string | null;
	/** `x-send-paused` / `x-sms-send-paused: true` when sending is paused. */
	sendPaused: boolean;
};

/** The id and paused headers of each send route. */
const SEND_HEADERS = {
	'/email': { id: 'x-message-id', paused: 'x-send-paused' },
	'/sms': { id: 'x-sms-message-id', paused: 'x-sms-send-paused' },
} as const;

/**
 * `POST /email` answers 202 with the new message's id in `x-message-id` and
 * no body (or a JSON warning when some recipients were suppressed), and
 * `POST /sms` with `X-SMS-Message-Id`. Core's `request()` returns the body or
 * one header, never both, so this sends the call with `fetch`. Everything
 * else matches `makeMailerSendRequest`: the same URL, token header and
 * timeout, a 429 retried as `mailersendRetryWaitMs` allows, and failures
 * raised as the same scrubbed `ApiError`.
 */
export async function makeMailerSendSendRequest(
	ctx: MailerSendCallContext,
	options: MailerSendRequest,
): Promise<MailerSendSendResult> {
	if (!ctx.key) {
		throw new AuthMissingError('mailersend', 'api_key');
	}
	const route =
		options.method === 'POST' &&
		(options.path === '/email' || options.path === '/sms')
			? SEND_HEADERS[options.path]
			: undefined;
	if (!route) {
		throw new Error(
			'MailerSend send requests are for POST /email and /sms only',
		);
	}
	const base = baseUrlOf(ctx);
	const config = configFor(base, ctx.key, options.timeoutMs);
	const url = `${base}${options.path}`;
	const requestOptions: ApiRequestOptions = {
		method: 'POST',
		url: options.path,
		body: options.body,
		mediaType: 'application/json',
	};
	for (let attempt = 1; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method: 'POST',
				headers: {
					...config.HEADERS,
					'Content-Type': 'application/json',
					...options.headers,
				},
				body: JSON.stringify(options.body ?? {}),
				signal: AbortSignal.timeout(config.TIMEOUT),
			});
		} catch (error) {
			throw withoutSecrets(error, [ctx.key, ...(options.sensitive ?? [])]);
		}
		const text = await response.text();
		// `unknown` because a body is untrusted provider JSON or text.
		let body: unknown = text.trim().length === 0 ? undefined : text;
		try {
			if (text.trim().length > 0) body = JSON.parse(text);
		} catch {
			// Not JSON: keep the text (an error message, or a proxy page below).
		}
		if (!response.ok) {
			const retryAfter = retryAfterMs(response.headers.get('retry-after'));
			const error = new ApiError(
				requestOptions,
				{
					url,
					ok: false,
					status: response.status,
					statusText: response.statusText,
					body,
				},
				response.statusText || `HTTP ${response.status}`,
				retryAfter === undefined ? undefined : { retryAfter },
			);
			const wait = mailersendRetryWaitMs(error, attempt);
			if (wait !== undefined) {
				await new Promise((resolve) => setTimeout(resolve, wait));
				continue;
			}
			throw withoutRequestData(error, ctx.key, base, options.sensitive);
		}
		if (typeof body === 'string') {
			// The body itself stays out of the message: it can hold page content.
			throw new Error(
				`MailerSend answered POST ${options.path} with a body that is not JSON`,
			);
		}
		if (response.status !== 202) {
			throw new Error(
				`MailerSend answered POST ${options.path} with HTTP ${response.status}, not the 202 that confirms a send; nothing confirms it was queued`,
			);
		}
		return {
			body,
			messageId: response.headers.get(route.id),
			sendPaused: response.headers.get(route.paused) === 'true',
		};
	}
}

/** `Retry-After` in seconds (or an HTTP date) as milliseconds. */
function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value.trim())) return Number(value) * 1000;
	const date = Date.parse(value);
	return Number.isNaN(date) ? undefined : Math.max(0, date - Date.now());
}

const REDACTED = '[REDACTED]';

/**
 * A failure that isn't an API answer (core refusing a header value, a network
 * error) can quote what was sent, the key included: its message loses the key
 * and the call's sensitive values. Anything else is rethrown as it is.
 */
// `unknown` because anything can be thrown.
function withoutSecrets(
	error: unknown,
	secrets: readonly (string | undefined)[],
): unknown {
	// Checked by shape: an error raised by the runtime's own fetch or Headers
	// may come from another realm, where `instanceof Error` is false.
	if (
		typeof error !== 'object' ||
		error === null ||
		typeof (error as { message?: unknown }).message !== 'string'
	) {
		return error;
	}
	const original = error as { message: string; name?: unknown };
	let message = original.message;
	for (const secret of secrets) {
		// Headers quotes a rejected value with its HTTP whitespace trimmed, so
		// that form is replaced too.
		const trimmed = secret?.replace(/^[\t\n\r ]+|[\t\n\r ]+$/g, '');
		for (const form of [secret, trimmed]) {
			if (form && form.length >= 4) {
				message = message.split(form).join(REDACTED);
			}
		}
	}
	if (message === original.message) return error;
	const safe = new Error(message);
	if (typeof original.name === 'string') safe.name = original.name;
	return safe;
}

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * An email address anywhere in a string (the shape core masks in its own
 * messages). A match only starts where a run of address characters starts
 * (addresses joined by `+`, as in `a@x.com+b@y.org`, are one match),
 * so a long run without `@` is scanned once, not once per character.
 */
const EMAIL_ADDRESS =
	/(?<![A-Za-z0-9._%+-])[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}(?:\+[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,})*/g;

/** Strings (and keys) longer than this are replaced whole, before any matching. */
const MAX_MASKED_LENGTH = 4_096;

/**
 * A phone number anywhere in a string: one written with `+` and 8 or more
 * digits (one that runs into more digits, such as an extension or a second
 * number, is masked whole), or a North American `(NNN) NNN-NNNN` /
 * `NNN-NNN-NNNN`. A bare run of digits is left alone, since ids look the same.
 */
const PHONE_NUMBER =
	/(?<![\w+])(?:\+\d[\d\s().-]{6,20}\d|\(\d{3}\)\s?\d{3}[-.\s]\d{4}|\d{3}[-.]\d{3}[-.]\d{4})(?!\w)/g;

function maskText(text: string): string {
	if (text.length > MAX_MASKED_LENGTH) return REDACTED;
	return text
		.replace(EMAIL_ADDRESS, '[email]')
		.replace(PHONE_NUMBER, (found) => {
			if (!found.startsWith('+')) return '[phone]';
			const digits = found.replace(/\D/g, '').length;
			return digits >= 8 ? '[phone]' : found;
		});
}

/**
 * Masks every email address and phone number left in an error body, keys
 * included. A call can send several addresses in one string, and the provider
 * may quote back just one of them, which the scrub of sent values can't match;
 * a contact's details can come back on a call that never sent them.
 */
// `unknown` because error bodies are untrusted provider JSON.
function maskEmails(value: unknown, depth = 0): unknown {
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (typeof value === 'string') return maskText(value);
	if (Array.isArray(value)) {
		return value.map((item) => maskEmails(item, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field is masked by its own type.
		const result: Record<string, unknown> = {};
		// The keys as they came are reserved first, so a renamed key never takes
		// one (a body can carry a literal `[email]#0` too).
		const taken = new Set(Object.keys(value));
		let renamed = 0;
		for (const [key, inner] of Object.entries(value)) {
			const name = maskText(key);
			let target = key;
			if (name !== key) {
				do {
					target = `${name}#${renamed++}`;
				} while (taken.has(target));
				taken.add(target);
			}
			result[target] = maskEmails(inner, depth + 1);
		}
		return result;
	}
	return value;
}

/**
 * Core keeps the sent body on `ApiError.request`. A MailerSend request can contain customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case MailerSend quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides MailerSend's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = MAILERSEND_API_BASE,
	sensitive: readonly string[] = [],
	originalQuery?: Record<string, unknown>,
): ApiError {
	const sent = [
		// The key as configured and with HTTP whitespace trimmed (what the header sends).
		...[key, key?.replace(/^[\t\n\r ]+|[\t\n\r ]+$/g, '')]
			.filter(
				(form, index, all): form is string =>
					form !== undefined && form.length >= 4 && all.indexOf(form) === index,
			)
			.map((form) => ({ text: form, wholeWord: false })),
		...sensitive
			.filter((text) => text.length >= 2)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings({
			...error.request,
			query: originalQuery ?? error.request.query,
		}),
	];
	// Contacts are masked first (below), so a sent value with an email or phone
	// in it comes back with the contact masked: that form is scrubbed too.
	const maskedForms = sent.flatMap((item) => {
		const masked = maskText(item.text);
		return masked !== item.text &&
			masked !== REDACTED &&
			/\w/.test(masked.replace(/\[(?:email|phone)\]/g, ''))
			? [{ ...item, text: masked }]
			: [];
	});
	sent.push(...maskedForms);
	sent.sort((a, b) => b.text.length - a.text.length);
	// Contacts are masked before sent values are scrubbed (scrub_r2): a short
	// sent value can't split a phone first, and an over-long string is
	// replaced before the per-value scan.
	const body = scrubSent(maskEmails(withoutEchoedValues(error.body)), sent);
	// A proxy can put anything in the reason phrase, which becomes the message
	// when the body has no reason.
	const statusText = String(scrubSent(maskText(error.statusText ?? ''), sent));
	const message = mailersendErrorMessage(error.status, statusText, body);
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
			statusText: statusText,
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
 * A validation entry's location (`loc` or `path` segments), or undefined when a
 * segment isn't a string or number.
 */
// `unknown` because the segments come from untrusted provider JSON.
function locationText(parts: unknown[]): string | undefined {
	return parts.every(
		(part) => typeof part === 'string' || typeof part === 'number',
	)
		? parts.join('.')
		: undefined;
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
					? locationText(entry.loc.filter((part) => part !== 'body'))
					: typeof entry.path === 'string'
						? entry.path
						: Array.isArray(entry.path)
							? locationText(entry.path)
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
 * The reason in a MailerSend error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function mailersendErrorMessage(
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
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	// "The given data was invalid." says nothing on its own: the fields do. A
	// message that is the one field's own reason becomes `field: reason`.
	const invalid = fieldErrors(fields.errors);
	if (reason && invalid) {
		reason =
			invalid.length === 1 && invalid[0]?.endsWith(`: ${reason}`)
				? invalid[0]
				: invalid.every((part) => reason?.includes(part))
					? reason
					: `${reason} (${invalid.join('; ')})`;
	}
	const text = `MailerSend ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/**
 * A 422's `errors` (`{ "from.email": ["The from.email domain must be verified
 * ... #MS42207"] }`) as `from.email: The from.email domain ...`, one entry for
 * each of the first three fields.
 */
// `unknown` because the error body is untrusted provider JSON.
function fieldErrors(value: unknown): string[] | undefined {
	if (typeof value !== 'object' || value === null || Array.isArray(value)) {
		return undefined;
	}
	const parts: string[] = [];
	for (const [field, reasons] of Object.entries(value)) {
		const first = Array.isArray(reasons)
			? reasons.find((item): item is string => typeof item === 'string')
			: typeof reasons === 'string'
				? reasons
				: undefined;
		if (first) parts.push(`${field}: ${first}`);
		if (parts.length === 3) break;
	}
	return parts.length > 0 ? parts : undefined;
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
 * Any of them can be user data (a name, a note), so length doesn't exempt
 * one; short ones are matched as whole words, so they can't take out letters
 * or digits inside other words.
 */
/** A field that names an id or ids (`id`, `draft_id`, `payment_ids`, `shopId`). */
const ID_KEY = /(?:^|_)ids?$|[a-z]Ids?$/;

function sentStrings(request: ApiError['request']): SentString[] {
	const found = new Map<string, boolean>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (
		value: unknown,
		depth: number,
		secret: boolean,
		id = false,
	) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			if (value.length >= (secret ? 1 : 2) && !found.has(value)) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			return;
		}
		// A number counts when its field is secret, or names an id (6+ digits:
		// shorter ones are more likely codes and counts).
		if (
			typeof value === 'number' &&
			(secret || (id && Number.isInteger(value) && value >= 100_000))
		) {
			const text = String(value);
			if (!found.has(text)) found.set(text, true);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, secret, id);
			return;
		}
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				visit(
					inner,
					depth + 1,
					secret || SECRET_KEY.test(key),
					ID_KEY.test(key),
				);
			}
		}
	};
	if (
		typeof request.body === 'string' &&
		request.mediaType === 'application/x-www-form-urlencoded'
	) {
		for (const [key, value] of new URLSearchParams(request.body)) {
			const secret = SECRET_KEY.test(key);
			visit(value, 1, secret);
			// A list is sent as one comma-separated value.
			if (value.includes(',')) visit(value.split(','), 1, secret);
		}
	} else {
		visit(request.body, 0, false);
	}
	visit(request.query, 0, false);
	// A list sent in the query goes as one comma-separated value.
	for (const value of Object.values(request.query ?? {})) {
		if (typeof value === 'string' && value.includes(',')) {
			visit(value.split(','), 1, false);
		}
	}
	visit(request.path, 0, true);
	return [...found]
		.map(([text, wholeWord]) => ({ text, wholeWord }))
		.sort((a, b) => b.text.length - a.text.length);
}

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Replaces every sent string inside an error body with [REDACTED]. */
// `unknown` because the error body is untrusted provider JSON.
function scrubSent(value: unknown, sent: SentString[], depth = 0): unknown {
	if (sent.length === 0) return value;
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
		return text;
	}
	// An id the call sent as text, echoed back as a JSON number ("180512345"
	// sent, 180512345 back). Six digits or more only: a shorter number is more
	// likely a fault code than a value the call sent.
	if (
		typeof value === 'number' &&
		Number.isInteger(value) &&
		value >= 100_000 &&
		sent.some(
			(item) =>
				item.text === String(value) ||
				// Past 2^53 JSON parsing rounds the echo, so compare as numbers.
				(/^\d{16,}$/.test(item.text) && Number(item.text) === value),
		)
	) {
		return REDACTED;
	}
	if (Array.isArray(value)) {
		return value.map((item) => scrubSent(item, sent, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field is scrubbed by its own type.
		const result: Record<string, unknown> = {};
		// The keys as they came are reserved first, so a renamed key never takes
		// one (a body can carry a literal `[REDACTED]#0` too).
		const taken = new Set(Object.keys(value));
		let renamed = 0;
		for (const [key, inner] of Object.entries(value)) {
			// A key can be caller data too (a field error keyed by an email).
			const name = scrubSent(key, sent, depth + 1) as string;
			let target = key;
			if (name !== key) {
				do {
					target = `${REDACTED}#${renamed++}`;
				} while (taken.has(target));
				taken.add(target);
			}
			result[target] = scrubSent(inner, sent, depth + 1);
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
 * `<base>/activities/abc?limit=5` → `<base>/activities/{activity_id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = MAILERSEND_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/route?query=…` → `https://…/route?[REDACTED]`. */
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
