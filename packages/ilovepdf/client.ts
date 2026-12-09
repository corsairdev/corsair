import { createHmac } from 'node:crypto';
import { STATUS_CODES } from 'node:http';
import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * iLovePDF's HTTP API (https://www.iloveapi.com/docs/api-reference). Every
 * route takes a JWT signed with the project's secret key in the
 * `Authorization` header.
 */
export const ILOVEPDF_API_BASE = 'https://api.ilovepdf.com';

/**
 * Tasks run on the server tasks.start assigns (`api11.ilovepdf.com`, or an
 * `iloveimg.com` host for the image tools). A `server` input must be one of
 * those hosts, so the signed token never goes anywhere else.
 */
export const ILOVEPDF_SERVER_PATTERN = /^api[0-9]*\.(ilovepdf|iloveimg)\.com$/;

/** The project's key pair, which keyBuilder hands the client as `ctx.key`. */
export type IlovepdfKeys = { secretKey: string; publicKey: string };

export function serializeIlovepdfKeys(keys: IlovepdfKeys): string {
	return JSON.stringify({
		secretKey: keys.secretKey,
		publicKey: keys.publicKey,
	});
}

/** The key pair in `ctx.key`. Anything else counts as no connection. */
export function parseIlovepdfKeys(key: string): IlovepdfKeys {
	try {
		// `unknown` because the stored value is narrowed field by field below.
		const parsed: unknown = JSON.parse(key);
		if (typeof parsed === 'object' && parsed !== null) {
			// `unknown` because each field is checked before use.
			const { secretKey, publicKey } = parsed as Record<string, unknown>;
			if (
				typeof secretKey === 'string' &&
				secretKey.length > 0 &&
				typeof publicKey === 'string' &&
				publicKey.length > 0
			) {
				return { secretKey, publicKey };
			}
		}
	} catch {
		// Not the JSON keyBuilder writes: treated as no key.
	}
	throw new AuthMissingError('ilovepdf', 'api_key');
}

/** A signed token is good for an hour, as in iLovePDF's own libraries. */
const TOKEN_LIFETIME_SECONDS = 3600;
/** Issued a minute in the past, so a server clock slightly behind still accepts it. */
const CLOCK_SKEW_SECONDS = 60;

/**
 * The token iLovePDF wants in `Authorization: Bearer`: an HS256 JWT signed
 * with the secret key, whose `jti` is the public key. This is the self-signed
 * token its docs describe and its own libraries send
 * (https://www.iloveapi.com/docs/api-reference, "Authentication"). The docs
 * also offer the secret key in an `X-Api-Key` header, but the live run
 * (2026-12-08) got 401 from it on both the main API and a task server, while
 * this token worked on both.
 */
export function signIlovepdfToken(
	keys: IlovepdfKeys,
	nowSeconds = Math.floor(Date.now() / 1000),
): string {
	const encode = (value: object) =>
		Buffer.from(JSON.stringify(value)).toString('base64url');
	const header = encode({ typ: 'JWT', alg: 'HS256' });
	const claims = encode({
		iss: '',
		iat: nowSeconds - CLOCK_SKEW_SECONDS,
		nbf: nowSeconds - CLOCK_SKEW_SECONDS,
		exp: nowSeconds + TOKEN_LIFETIME_SECONDS,
		jti: keys.publicKey,
	});
	const signature = createHmac('sha256', keys.secretKey)
		.update(`${header}.${claims}`)
		.digest('base64url');
	return `${header}.${claims}.${signature}`;
}

/** `https://<server>` for a task's own server, after checking it is an iLovePDF or iLoveIMG host. */
export function taskServerBase(server: string): string {
	if (!ILOVEPDF_SERVER_PATTERN.test(server)) {
		throw new Error(
			'iLovePDF server must be the api*.ilovepdf.com or api*.iloveimg.com host tasks.start returned',
		);
	}
	return `https://${server}`;
}

export const ILOVEPDF_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const ILOVEPDF_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type IlovepdfCallContext = {
	key: string;
	tenantId?: string;
	options: { baseUrl?: string };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeIlovepdfPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid iLovePDF path value');
	}
	return encodeURIComponent(value);
}

export type IlovepdfHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type IlovepdfRequest = {
	method: IlovepdfHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value or a multipart form. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/**
	 * The task's own server (`api11.ilovepdf.com`), from tasks.start: the call
	 * goes to `https://<host>` instead of the API base.
	 */
	host?: string;
	/** Adds the project secret key to the JSON body as `secret_key` (tasks.list asks for it there). */
	withSecretKey?: boolean;
	/**
	 * Values the caller picked from a fixed list (an enum such as `tool`).
	 * They are not caller data, so error bodies keep them.
	 */
	fixedValues?: string[];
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

/** The API base: the plugin's `baseUrl` option (a proxy), else iLovePDF's own. */
export function baseUrlOf(ctx: IlovepdfCallContext): string {
	const configured =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.baseUrl?.trim()
			: undefined;
	if (!configured) return ILOVEPDF_API_BASE;
	const url = new URL(configured);
	if (
		url.username ||
		url.password ||
		url.href.includes('?') ||
		url.href.includes('#')
	) {
		throw new Error(
			'iLovePDF baseUrl cannot include credentials, a query or a fragment',
		);
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'iLovePDF baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	return configured.replace(/\/+$/, '');
}

function configFor(base: string, key: string, timeoutMs?: number) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeIlovepdfPathValue,
		TIMEOUT: Math.ceil(timeoutMs ?? ILOVEPDF_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * A 429 is retried three times by withCappedRateLimitWaits: after `Retry-After` in seconds when it is a minute or less, with a backoff of 1, 2 and 4 seconds when the header is missing; a longer `Retry-After` fails at once.
 */
export const ILOVEPDF_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'Retry-After',
		remaining: 'X-Rate-Limit-Remaining',
		limit: 'X-Rate-Limit-Limit',
	},
};

function mediaTypeFor(options: IlovepdfRequest): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	if (typeof FormData !== 'undefined' && body instanceof FormData) {
		return undefined;
	}
	return 'application/json';
}

/**
 * Sends one iLovePDF call through core's transport (a 429 is retried by
 * withCappedRateLimitWaits) and raises `ApiError` with the status.
 */
export async function makeIlovepdfRequest(
	ctx: IlovepdfCallContext,
	options: IlovepdfRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('ilovepdf', 'api_key');
	}
	const keys = parseIlovepdfKeys(ctx.key);
	const token = signIlovepdfToken(keys);
	const base = options.host ? taskServerBase(options.host) : baseUrlOf(ctx);
	const config = configFor(base, token, options.timeoutMs);
	// The secret key goes in the body only where iLovePDF asks for it there;
	// it is never an input. `unknown` because the JSON body's fields differ per route.
	const body = options.withSecretKey
		? {
				...(options.body as Record<string, unknown> | undefined),
				secret_key: keys.secretKey,
			}
		: options.body;
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body,
		mediaType: mediaTypeFor({ ...options, body }),
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	try {
		const rateLimit = ILOVEPDF_RATE_LIMIT_CONFIG;
		return await withCappedRateLimitWaits(
			() =>
				request<unknown>(config, requestOptions, {
					rateLimitConfig: { ...rateLimit, maxRetries: 0 },
				}),
			rateLimit,
		);
	} catch (error) {
		if (error instanceof ApiError) {
			// The public key and the token are scrubbed too: either could be quoted back.
			throw withoutRequestData(
				error,
				keys.secretKey,
				base,
				[...(options.sensitive ?? []), keys.publicKey, token],
				options.fixedValues,
			);
		}
		throw error;
	}
}

/** The longest Retry-After this client waits out; a longer one fails at once. */
export const MAX_RATE_LIMIT_WAIT_MS = 60_000;

/**
 * Runs `send` (one core request with core's own 429 retries off) and retries
 * a rate-limited answer up to `rateLimit.maxRetries` times: after
 * `Retry-After` when it is a minute or less, else with core's backoff when
 * there is none. A longer `Retry-After` (an hourly or daily window) fails at
 * once with `retryAfter` on the error, instead of holding the call that long.
 */
export async function withCappedRateLimitWaits<T>(
	send: () => Promise<T>,
	rateLimit: RateLimitConfig,
): Promise<T> {
	for (let attempt = 0; ; attempt++) {
		try {
			return await send();
		} catch (error) {
			if (
				!(error instanceof ApiError) ||
				!rateLimit.enabled ||
				!(
					error.status === 429 ||
					rateLimit.isRateLimitError?.(error.status, error.body) === true
				) ||
				attempt >= rateLimit.maxRetries
			) {
				throw error;
			}
			const wait =
				error.retryAfter ??
				rateLimit.initialRetryDelay * rateLimit.backoffMultiplier ** attempt;
			if (wait > MAX_RATE_LIMIT_WAIT_MS) throw error;
			await new Promise((resolve) => setTimeout(resolve, wait));
		}
	}
}

const REDACTED = '[REDACTED]';

/**
 * A name for a renamed error key that no kept key, and no name an earlier
 * scrub pass gave out, already uses (constant time per key).
 */
function replacementKey(
	taken: object,
	source: object,
	next: () => number,
): string {
	for (;;) {
		const candidate = `${REDACTED}#${next()}`;
		if (
			!Object.prototype.hasOwnProperty.call(taken, candidate) &&
			!Object.prototype.hasOwnProperty.call(source, candidate)
		) {
			return candidate;
		}
	}
}

/**
 * Email addresses, found as core's pattern (async-core/redact.ts) finds them
 * but in linear time: from each `@`, at most 64 local-part characters before
 * it (the RFC limit) and a domain of at most 255 after it, so a long error
 * body can't make a regex backtrack over every position.
 */
const CONTACT_EMAIL_LOCAL = /[A-Za-z0-9._%+-]/;
const CONTACT_EMAIL_DOMAIN = /^[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/;

function withoutEmailAddresses(text: string): string {
	let at = text.indexOf('@');
	if (at === -1) return text;
	let out = '';
	let done = 0;
	while (at !== -1) {
		let start = at;
		while (
			start > done &&
			at - start < 64 &&
			CONTACT_EMAIL_LOCAL.test(text.charAt(start - 1))
		) {
			start--;
		}
		const domain =
			start < at
				? CONTACT_EMAIL_DOMAIN.exec(text.slice(at + 1, at + 256))
				: null;
		if (domain) {
			out += `${text.slice(done, start)}${REDACTED}`;
			done = at + 1 + domain[0].length;
			at = text.indexOf('@', done);
		} else {
			at = text.indexOf('@', at + 1);
		}
	}
	return out + text.slice(done);
}
/**
 * International (`+34 666 666 666`, `+14155550100`), North American
 * (`(415) 555-0100`) and bare digit (`34666666666`, how iLovePDF writes a
 * signer's phone) numbers.
 */
const PHONE =
	/\+\d[\d ().-]{5,18}\d|(?<![\w])\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}(?![\w])|(?<![\w.])\d{9,15}(?!\w|\.\d)/g;

/**
 * Emails and phone numbers in an error body are people's data even when this
 * call did not send them (a signer of the request, a receiver's phone).
 */
// `unknown` because the error body is untrusted provider JSON.
function scrubContacts(value: unknown, depth = 0): unknown {
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (typeof value === 'string') {
		return withoutEmailAddresses(value).replace(PHONE, REDACTED);
	}
	if (Array.isArray(value)) {
		return value.map((item) => scrubContacts(item, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field is scrubbed by its own type.
		const result: Record<string, unknown> = {};
		let renamed = 0;
		for (const [key, inner] of Object.entries(value)) {
			const name = scrubContacts(key, depth + 1) as string;
			result[
				name === key ? key : replacementKey(result, value, () => renamed++)
			] = scrubContacts(inner, depth + 1);
		}
		return result;
	}
	return value;
}

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. iLovePDF requests can include customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case iLovePDF quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides iLovePDF's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = ILOVEPDF_API_BASE,
	sensitive: readonly string[] = [],
	fixedValues: readonly string[] = [],
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sensitive
			.filter((text) => text.length >= 2)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		// A value picked from a fixed list (`compress`) is not caller data, and
		// scrubbing it would cut field names (`compression_level`) out of the reason.
		...sentStrings(error.request).filter(
			(item) => !fixedValues.includes(item.text),
		),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubContacts(scrubSent(withoutEchoedValues(error.body), sent));
	// The standard phrase for the status, never the one on the wire.
	const label = STATUS_CODES[error.status] ?? 'request failed';
	const message = ilovepdfErrorMessage(error.status, label, body);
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
			statusText: label,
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
					? entry.loc.filter((part) => part !== 'body').join('.')
					: typeof entry.path === 'string'
						? entry.path
						: Array.isArray(entry.path)
							? entry.path.join('.')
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
 * The reason in an iLovePDF error body. iLovePDF documents
 * `{error: {type, message, code, param}}` (the `Error` schema,
 * https://www.iloveapi.com/docs/api-reference, "Errors"), where `param` names
 * each field that was wrong: `iLovePDF 400: ProcessingError: Invalid
 * parameters (compression_level: Compression Level is invalid.)`. Otherwise
 * `message` (a 401 is `{name, message}`), `error`, `detail` or `errors`; a
 * bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function ilovepdfErrorMessage(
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
		ilovepdfReason(fields) ??
		textOf(fields.message) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `iLovePDF ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/** `Type: message (field: problem; other: problem)` from iLovePDF's `error` object. */
// `unknown` because the body's fields are untrusted provider JSON.
function ilovepdfReason(fields: Record<string, unknown>): string | undefined {
	const error = fields.error;
	if (typeof error !== 'object' || error === null || Array.isArray(error)) {
		return undefined;
	}
	// `unknown` because the error object's fields are narrowed one by one.
	const inner = error as Record<string, unknown>;
	const type = textOf(inner.type);
	const message = textOf(inner.message);
	const param = inner.param;
	// A field error is `{name: [messages]}`; a ProcessingError lists the failed files.
	const problems =
		typeof param === 'object' && param !== null && !Array.isArray(param)
			? Object.entries(param)
					.map(([name, value]) => {
						const text = Array.isArray(value)
							? value.filter((item) => typeof item === 'string').join(' ')
							: textOf(value);
						return text && text !== message ? `${name}: ${text}` : undefined;
					})
					.filter((part): part is string => part !== undefined)
					.slice(0, 5)
			: Array.isArray(param)
				? [textOf(param)].filter(
						(part): part is string => part !== undefined && part !== message,
					)
				: [];
	if (!type && !message && problems.length === 0) return undefined;
	const head = [type, message]
		.filter((part): part is string => part !== undefined)
		.join(': ');
	if (problems.length === 0) return head;
	return head ? `${head} (${problems.join('; ')})` : problems.join('; ');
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
				visit(inner, depth + 1, secret || SECRET_KEY.test(key));
			}
		}
	};
	visit(request.body, 0, false);
	visit(request.query, 0, false);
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
	if (Array.isArray(value)) {
		return value.map((item) => scrubSent(item, sent, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field is scrubbed by its own type.
		const result: Record<string, unknown> = {};
		let renamed = 0;
		for (const [key, inner] of Object.entries(value)) {
			// A key can be caller data too (a field error keyed by an email).
			const name = scrubSent(key, sent, depth + 1) as string;
			result[
				name === key ? key : replacementKey(result, value, () => renamed++)
			] = scrubSent(inner, sent, depth + 1);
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
 * `<base>/v1/upload/abc/abc?limit=5` → `<base>/v1/upload/{task}/{server_filename}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = ILOVEPDF_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/v1/upload/abc/abc?query=…` → `https://…/v1/upload/abc/abc?[REDACTED]`. */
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
