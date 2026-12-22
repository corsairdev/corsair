import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * TikTok Ads's HTTP API (https://business-api.tiktok.com/portal/docs?id=1735713875563521). Every route takes a TikTok for Business access token in
 * the `Access-Token` header.
 */
export const TIKTOKADS_API_BASE =
	'https://business-api.tiktok.com/open_api/v1.3';

export const TIKTOKADS_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const TIKTOKADS_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type TikTokAdsCallContext = {
	tenantId?: string;
	key: string;
	/** Set by core on endpoint calls; `managed` tokens can't be refreshed, only reconnected. */
	authType?: string;
	options: { baseUrl?: string };
};

/**
 * Return codes for a token TikTok no longer accepts: expired (40102), empty
 * (40104), invalid or revoked (40105). A managed token has no refresh token,
 * so the only way back is to connect again.
 */
const TOKEN_GONE_CODES = new Set([40102, 40104, 40105]);

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeTikTokAdsPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid TikTokAds path value');
	}
	return encodeURIComponent(value);
}

export type TikTokAdsHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type TikTokAdsRequest = {
	method: TikTokAdsHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value, a multipart or URL-encoded form, or raw bytes. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	timeoutMs?: number;
	/**
	 * Caller strings that aren't values the transport can see: map keys
	 * (metadata keys) and file names. Scrubbed from error bodies like the
	 * values sent.
	 */
	sensitive?: string[];
};

function configuredBaseUrl(ctx: TikTokAdsCallContext): string | undefined {
	// A managed token is Corsair's app grant, not the deployment's own key, so
	// it only ever goes to TikTok, whatever proxy the deployment configured.
	if (ctx.authType === 'managed') return undefined;
	return (ctx.tenantId ?? 'default') === 'default'
		? ctx.options.baseUrl?.trim()
		: undefined;
}

/** The API base: the plugin's `baseUrl` option (a proxy in front of it), else TikTokAds's own. */
export function baseUrlOf(ctx: TikTokAdsCallContext): string {
	const configured = configuredBaseUrl(ctx);
	if (!configured) return TIKTOKADS_API_BASE;
	const url = new URL(configured);
	if (url.href.includes('?') || url.href.includes('#')) {
		throw new Error('TikTokAds baseUrl cannot include a query or fragment');
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'TikTokAds baseUrl must be an https URL (plain http only for localhost)',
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
		ENCODE_PATH: encodeTikTokAdsPathValue,
		TIMEOUT: Math.ceil(timeoutMs ?? TIKTOKADS_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			'Access-Token': `${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * No retries. TikTok throttles per developer app (QPS, QPM and QPD levels) and per ad
 * account, and answers with return code 40100, 40133, 40016 or 40132 rather than a
 * Retry-After header. Its rate-limit page says: "For QPM limit, you need to wait 5 minutes
 * before you can make API requests again. For QPD limit, you need to wait until the next
 * day (UTC+0 time)" (business-api.tiktok.com/portal/docs?id=1740029171730433), so a retry
 * seconds later only spends another call. The error reaches the caller with TikTok's code
 * and message.
 */
export const TIKTOKADS_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
	},
};

/**
 * Return codes that mean success: 0, and 20001 ("Partially successful", the body says
 * which items failed).
 */
const TIKTOKADS_SUCCESS_CODES = new Set([0, 20001]);

/** TikTok's return code from a response body, when it has one. */
export function tiktokAdsReturnCode(body: unknown): number | undefined {
	if (typeof body !== 'object' || body === null || Array.isArray(body)) {
		return undefined;
	}
	// `unknown` because the body is TikTok's JSON, checked field by field.
	const code = (body as Record<string, unknown>).code;
	return typeof code === 'number' && Number.isInteger(code) ? code : undefined;
}

/** A JSON answer read out of a binary one only up to this size. */
const MAX_JSON_IN_FILE_BYTES = 1_048_576;

/**
 * The JSON inside a binary answer. A file route (an invoice PDF) still answers
 * a failure with TikTok's `{ code, message, request_id }` on HTTP 200 ("If
 * the API call fails, the below parameters will be returned"), so that body
 * is read like any other answer. A file (`%PDF-…`) gives undefined.
 */
// `unknown` because the value came from core's transport: JSON or `{ bytes, contentType }`.
function jsonInBinary(value: unknown): unknown {
	if (typeof value !== 'object' || value === null || !('bytes' in value)) {
		return undefined;
	}
	const { bytes, contentType } = value as {
		bytes: unknown;
		contentType?: unknown;
	};
	if (
		!(bytes instanceof Uint8Array) ||
		bytes.byteLength > MAX_JSON_IN_FILE_BYTES
	) {
		return undefined;
	}
	const text = new TextDecoder().decode(bytes).trim();
	const declared =
		typeof contentType === 'string' &&
		contentType.toLowerCase().includes('json');
	if (!declared && !text.startsWith('{')) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}

function mediaTypeFor(options: TikTokAdsRequest): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	if (typeof FormData !== 'undefined' && body instanceof FormData) {
		return undefined;
	}
	return 'application/json';
}

export async function makeTikTokAdsRequest(
	ctx: TikTokAdsCallContext,
	options: TikTokAdsRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('tiktokads', 'api_key');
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
		const result = await request<unknown>(config, requestOptions, {
			rateLimitConfig: TIKTOKADS_RATE_LIMIT_CONFIG,
		});
		// TikTok answers HTTP 200 for a failed call and puts the outcome in `code`
		// ("These return codes take precedence over HTTP status codes"), on file
		// routes too: their JSON answer is read out of the bytes. A file route
		// that answers JSON with a success code returns no file (the operation
		// says so).
		const answer = jsonInBinary(result) ?? result;
		const code = tiktokAdsReturnCode(answer);
		if (code !== undefined && !TIKTOKADS_SUCCESS_CODES.has(code)) {
			// TikTok answers HTTP 200 here, so core never sees a 401 and would keep
			// reusing the dead token; ask for a reconnect instead, reads and writes alike.
			if (ctx.authType === 'managed' && TOKEN_GONE_CODES.has(code)) {
				throw new AuthMissingError(
					'tiktokads',
					'managed',
					`TikTok Ads refused the stored access token (code ${code}); reconnect TikTok Ads.`,
					{
						connectUrl: null,
						tenantId: ctx.tenantId ?? null,
						reason: 'revoked',
					},
				);
			}
			throw new ApiError(
				requestOptions,
				{
					url: `${base}${options.path}`,
					ok: false,
					status: 200,
					statusText: `code ${code}`,
					body: answer,
				},
				`TikTok Ads code ${code}`,
			);
		}
		return answer;
	} catch (error) {
		if (error instanceof AuthMissingError) throw error;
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
 * Core keeps the sent body on `ApiError.request`. A TikTok Ads request can contain customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case TikTokAds quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides TikTokAds's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = TIKTOKADS_API_BASE,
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
	const message = tiktokadsErrorMessage(error.status, statusText, body);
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
 * The reason in a TikTokAds error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function tiktokadsErrorMessage(
	status: number,
	statusText: string,
	body: unknown,
): string {
	const fields =
		typeof body === 'object' && body !== null && !Array.isArray(body)
			? // `unknown` because an error body's fields are narrowed one by one below.
				(body as Record<string, unknown>)
			: {};
	// A failed call's return code (40002, 40100, ...) leads the message.
	const returnCode = tiktokAdsReturnCode(body);
	if (returnCode !== undefined && !TIKTOKADS_SUCCESS_CODES.has(returnCode)) {
		const text = `TikTok Ads code ${returnCode}: ${textOf(fields.message) || statusText || 'request failed'}`;
		return text.length > 500 ? `${text.slice(0, 497)}...` : text;
	}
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
	const text = `TikTokAds ${status}: ${reason || statusText || 'request failed'}`;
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
		if (typeof FormData !== 'undefined' && value instanceof FormData) {
			// Text fields and file names; file contents are never read.
			value.forEach((entry) => {
				if (typeof entry === 'string') visit(entry, depth + 1, secret);
				else if (typeof File !== 'undefined' && entry instanceof File) {
					visit(entry.name, depth + 1, secret);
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
 * `<base>/adgroup/appeal/?limit=5` → `<base>/adgroup/appeal/?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = TIKTOKADS_API_BASE,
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
