import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Etsy's HTTP API (https://www.etsy.com/openapi/generated/oas/3.0.0.json (Etsy Open API v3, read 2026-12-08, sha256 c75529452b61)). Every route takes Etsy's app key (`keystring:shared_secret`) in
 * the `x-api-key` header.
 */
export const ETSY_API_BASE = 'https://api.etsy.com/v3/application';

export const ETSY_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const ETSY_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type EtsyCallContext = {
	tenantId?: string;
	/** The access token (`oauth_2`) or the app key `keystring:shared_secret` (`api_key`). */
	key: string;
	options: { baseUrl?: string; authType?: string };
	/** An OAuth account's keys: the connected app's id and secret make `x-api-key`. */
	keys?: object;
};

type AppCredentials = {
	client_id: string | null;
	client_secret: string | null;
};

/** Etsy's app key: `keystring:shared_secret`, neither part empty. */
const ETSY_APP_KEY = /^[^:\s]+:[^:\s]+$/;

/**
 * The connected app's credentials, from an OAuth account's keys. A self-hosted
 * app holds them on the integration. Corsair Hub keeps the app itself (it runs
 * the sign-in and the refresh) and sends the pair Etsy wants on every request
 * with the tokens, stored on the account as `oauth_app_key`.
 */
export async function etsyAppCredentials(
	keys: object | undefined,
): Promise<AppCredentials | undefined> {
	if (!keys) return undefined;
	let own: AppCredentials | undefined;
	if (
		'get_integration_credentials' in keys &&
		typeof keys.get_integration_credentials === 'function'
	) {
		own = (await keys.get_integration_credentials()) as AppCredentials;
		if (own.client_id && own.client_secret) return own;
	}
	if (
		'get_oauth_app_key' in keys &&
		typeof keys.get_oauth_app_key === 'function'
	) {
		const read = keys.get_oauth_app_key as () => Promise<string | null>;
		const appKey = await tryGetStoredKey(() => read.call(keys));
		if (appKey && ETSY_APP_KEY.test(appKey)) {
			const colon = appKey.indexOf(':');
			return {
				client_id: appKey.slice(0, colon),
				client_secret: appKey.slice(colon + 1),
			};
		}
	}
	return own;
}

/** The headers a call carries, and the secrets no error may repeat. */
export type EtsyAuth = { headers: Record<string, string>; secrets: string[] };

/**
 * Every Etsy request carries `x-api-key: <keystring>:<shared_secret>`
 * (developers.etsy.com/documentation/essentials/authentication). With
 * `api_key` the key is that pair, and only Etsy's public routes answer. With
 * `oauth_2` the pair is the connected app's client id (keystring) and client
 * secret (shared secret), and the access token goes as a Bearer token. An
 * account connected through Hub before Hub sent the pair has none, and the
 * AuthMissingError asks for a new sign-in, which brings it.
 */
export async function etsyAuth(ctx: EtsyCallContext): Promise<EtsyAuth> {
	if (ctx.options.authType !== 'oauth_2') {
		if (!ETSY_APP_KEY.test(ctx.key)) {
			throw new Error(
				"The Etsy key must be the app's `keystring:shared_secret` from Your Apps",
			);
		}
		const secret = ctx.key.slice(ctx.key.indexOf(':') + 1);
		return { headers: { 'x-api-key': ctx.key }, secrets: [ctx.key, secret] };
	}
	const credentials = await etsyAppCredentials(ctx.keys);
	const keystring = credentials?.client_id;
	const secret = credentials?.client_secret;
	if (!keystring) throw new AuthMissingError('etsy', 'client_id');
	if (!secret) throw new AuthMissingError('etsy', 'client_secret');
	const appKey = `${keystring}:${secret}`;
	return {
		headers: { 'x-api-key': appKey, Authorization: `Bearer ${ctx.key}` },
		secrets: [appKey, secret],
	};
}

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeEtsyPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Etsy path value');
	}
	return encodeURIComponent(value);
}

export type EtsyHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type EtsyRequest = {
	method: EtsyHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value, a multipart or URL-encoded form, or raw bytes. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** The content type of a raw body. */
	mediaType?: string;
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

function configuredBaseUrl(ctx: EtsyCallContext): string | undefined {
	return (ctx.tenantId ?? 'default') === 'default'
		? ctx.options.baseUrl?.trim()
		: undefined;
}

/** The API base: the plugin's `baseUrl` option (a proxy in front of it), else Etsy's own. */
export function baseUrlOf(ctx: EtsyCallContext): string {
	const configured = configuredBaseUrl(ctx);
	if (!configured) return ETSY_API_BASE;
	const url = new URL(configured);
	if (url.href.includes('?') || url.href.includes('#')) {
		throw new Error('Etsy baseUrl cannot include a query or fragment');
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'Etsy baseUrl must be an https URL (plain http only for localhost)',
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

function configFor(
	base: string,
	auth: Record<string, string>,
	timeoutMs?: number,
) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeEtsyPathValue,
		TIMEOUT: Math.ceil(timeoutMs ?? ETSY_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			...auth,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Etsy limits each API key per second (QPS) and over a rolling 24 hours
 * (QPD), checked in that order, and answers either with a 429 and
 * `retry-after`, "the estimated time (in seconds) the client should wait"
 * (developers.etsy.com/documentation/essentials/rate-limits). Core's retry is
 * off because it would wait out any retry-after with no cap: `makeEtsyRequest`
 * retries a 429 itself when retry-after is a minute or less, and raises a spent
 * daily quota at once.
 */
export const ETSY_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
		limit: 'x-limit-per-day',
		remaining: 'x-remaining-today',
	},
};

/** How many times a 429 is retried when retry-after is a minute or less. */
export const ETSY_RATE_LIMIT_RETRIES = 3;

/** The longest wait for a 429; a later retry-after is a spent daily quota. */
export const ETSY_MAX_RATE_LIMIT_WAIT_MS = 60_000;

/**
 * The wait before retry `retry` (0-based) of a failed call, or undefined to
 * raise it: only a 429 is retried, after `retry-after` (1, 2 and 4 s when the
 * header is missing), and never when that is more than a minute away or the
 * response says the daily quota is spent (`x-remaining-today: 0`). A 429 means
 * Etsy refused the call, so a write is retried too.
 */
export function etsyRateLimitWait(
	error: ApiError,
	retry: number,
): number | undefined {
	if (
		error.status !== 429 ||
		retry >= ETSY_RATE_LIMIT_RETRIES ||
		error.rateLimitRemaining === 0
	) {
		return undefined;
	}
	const wait =
		error.retryAfter ||
		ETSY_RATE_LIMIT_CONFIG.initialRetryDelay *
			ETSY_RATE_LIMIT_CONFIG.backoffMultiplier ** retry;
	return wait > ETSY_MAX_RATE_LIMIT_WAIT_MS ? undefined : wait;
}

function mediaTypeFor(options: EtsyRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	if (typeof FormData !== 'undefined' && body instanceof FormData) {
		return undefined;
	}
	if (
		typeof URLSearchParams !== 'undefined' &&
		body instanceof URLSearchParams
	) {
		return 'application/x-www-form-urlencoded';
	}
	return 'application/json';
}

export async function makeEtsyRequest(
	ctx: EtsyCallContext,
	options: EtsyRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError(
			'etsy',
			ctx.options.authType === 'oauth_2' ? 'access_token' : 'api_key',
		);
	}
	const base = baseUrlOf(ctx);
	const auth = await etsyAuth(ctx);
	const config = configFor(base, auth.headers, options.timeoutMs);
	const hidden = [...(options.sensitive ?? []), ...auth.secrets];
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
	for (let retry = 0; ; retry++) {
		try {
			return await request<unknown>(config, requestOptions, {
				rateLimitConfig: ETSY_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			// A failure that isn't an API answer loses the key, the app
			// credentials and the call's sensitive values from its message.
			if (!(error instanceof ApiError)) {
				throw withoutSecrets(error, [ctx.key, ...hidden]);
			}
			const wait = etsyRateLimitWait(error, retry);
			if (wait !== undefined) {
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			throw withoutRequestData(error, ctx.key, base, hidden, options.query);
		}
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
 * Core keeps the sent body on `ApiError.request`. An Etsy request can contain customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Etsy quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Etsy's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = ETSY_API_BASE,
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
	const message = etsyErrorMessage(error.status, statusText, body);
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
 * The reason in an Etsy error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function etsyErrorMessage(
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
	const text = `Etsy ${status}: ${reason || statusText || 'request failed'}`;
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
 * `<base>/buyer-taxonomy/nodes/abc/properties?limit=5` → `<base>/buyer-taxonomy/nodes/{taxonomy_id}/properties?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = ETSY_API_BASE,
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
