import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { TwitchContext } from './index';

/**
 * Twitch's HTTP API (https://dev.twitch.tv/docs/api/reference/). Every route takes the account's API key in
 * the `Authorization` header.
 */
export const TWITCH_API_BASE = 'https://api.twitch.tv';

export const TWITCH_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const TWITCH_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type TwitchCallContext = {
	key: string;
	tenantId?: string;
	options: { authType?: string; baseUrl?: string; clientId?: string };
	keys?: TwitchContext['keys'];
	/** Set by the keyBuilder: renews the token (managed and oauth_2). */
	_refreshAuth?: () => Promise<string>;
};

/** Twitch's token check: who issued a token, for whom, with which scopes. */
export const TWITCH_VALIDATE_URL = 'https://id.twitch.tv/oauth2/validate';

/** How long the token check may take. */
const TWITCH_VALIDATE_TIMEOUT_MS = 15_000;

/** Most tokens whose client ID is remembered; the oldest is dropped first. */
const MAX_CACHED_CLIENT_IDS = 100;

/**
 * Access token -> the check of which client issued it, for managed connections.
 * The pending check is stored, so calls made at the same time share one request.
 */
const managedClientIds = new Map<string, Promise<string>>();

/** The Twitch validate endpoint turned the token away (HTTP 401). */
export class TwitchTokenInvalidError extends Error {
	readonly status = 401;
	constructor() {
		super(
			'Twitch rejected the managed access token (validate returned 401). Reconnect the Twitch account.',
		);
		this.name = 'TwitchTokenInvalidError';
	}
}

/** Retries of the validate call after a 429 or a 5xx, honouring Retry-After. */
const TWITCH_VALIDATE_RETRIES = 2;

/** The longest Retry-After wait the validate call honours, in milliseconds. */
const TWITCH_VALIDATE_MAX_WAIT_MS = 10_000;

/** Retry-After in seconds or as an HTTP date, else 1 s then 2 s; at most 10 s. */
export function validateRetryWaitMs(
	retryAfter: string | null,
	attempt: number,
	now: number = Date.now(),
): number {
	let wait = 1000 * 2 ** attempt;
	if (retryAfter !== null && retryAfter.trim() !== '') {
		const seconds = Number(retryAfter);
		const date = Date.parse(retryAfter);
		if (Number.isFinite(seconds)) wait = seconds * 1000;
		else if (Number.isFinite(date)) wait = date - now;
	}
	return Math.min(Math.max(wait, 0), TWITCH_VALIDATE_MAX_WAIT_MS);
}

/** GETs Twitch's validate endpoint, trying again after a 429 or a 5xx. */
async function validateWithRetry(token: string): Promise<Response> {
	for (let attempt = 0; ; attempt++) {
		const response = await fetch(TWITCH_VALIDATE_URL, {
			method: 'GET',
			headers: { Authorization: `OAuth ${token}` },
			signal: AbortSignal.timeout(TWITCH_VALIDATE_TIMEOUT_MS),
		});
		const retryable = response.status === 429 || response.status >= 500;
		if (!retryable || attempt >= TWITCH_VALIDATE_RETRIES) return response;
		await response.body?.cancel().catch(() => undefined);
		const wait = validateRetryWaitMs(
			response.headers.get('retry-after'),
			attempt,
		);
		await new Promise((resolve) => setTimeout(resolve, wait));
	}
}

async function fetchClientId(token: string): Promise<string> {
	const response = await validateWithRetry(token);
	if (response.status === 401) {
		await response.body?.cancel().catch(() => undefined);
		throw new TwitchTokenInvalidError();
	}
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		throw new Error(
			`Twitch token validation failed with HTTP ${response.status}`,
		);
	}
	// `unknown` because the body is untrusted until its client_id is checked.
	const body = (await response.json().catch(() => undefined)) as unknown;
	const clientId =
		typeof body === 'object' && body !== null && 'client_id' in body
			? (body as { client_id?: unknown }).client_id
			: undefined;
	if (typeof clientId !== 'string' || clientId.length === 0) {
		throw new Error('Twitch token validation answered without a client_id');
	}
	return clientId;
}

/**
 * The client ID that issued a token, from Twitch's validate endpoint. A managed
 * connection signs in through Corsair's Twitch app, whose client ID the tenant
 * never holds, and Helix refuses a token whose Client-Id header doesn't match.
 * Cached per token (a failed check is dropped, so the next call asks again).
 */
export function twitchClientIdForToken(token: string): Promise<string> {
	const cached = managedClientIds.get(token);
	if (cached) return cached;
	if (managedClientIds.size >= MAX_CACHED_CLIENT_IDS) {
		const oldest = managedClientIds.keys().next().value;
		if (oldest !== undefined) managedClientIds.delete(oldest);
	}
	const pending = fetchClientId(token);
	managedClientIds.set(token, pending);
	pending.catch(() => {
		if (managedClientIds.get(token) === pending) managedClientIds.delete(token);
	});
	return pending;
}

/** Empties the token -> client ID cache (tests). */
export function clearTwitchClientIdCache(): void {
	managedClientIds.clear();
}

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeTwitchPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Twitch path value');
	}
	return encodeURIComponent(value);
}

export type TwitchHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type TwitchRequest = {
	method: TwitchHttpMethod;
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
	 * One attempt only, even on a 429: a route whose 429 means a daily quota
	 * is spent (R8), where waiting out Retry-After would hold the call for hours.
	 */
	singleAttempt?: boolean;
	/**
	 * Caller strings that aren't values the transport can see: map keys
	 * (metadata keys) and file names. Scrubbed from error bodies like the
	 * values sent.
	 */
	sensitive?: string[];
};

/** The API base: the plugin's `baseUrl` option (a self-hosted server or a proxy), else Twitch's own. */
export function baseUrlOf(ctx: TwitchCallContext): string {
	const configured =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.baseUrl?.trim()
			: undefined;
	if (!configured) return TWITCH_API_BASE;
	const url = new URL(configured);
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'Twitch baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	return configured.replace(/\/+$/, '');
}

/**
 * The token to send and the client ID that goes with it. A managed token comes
 * from Corsair's Twitch app, so Twitch is asked which client issued it. If
 * Twitch rejects a token that still looked fresh, it is renewed once through the
 * endpoint's `_refreshAuth` and checked again before any Helix request is sent,
 * so writes (which core never replays) get the renewal too.
 */
async function getCredentials(
	ctx: TwitchCallContext,
): Promise<{ clientId: string; key: string }> {
	if (ctx.options.authType !== 'managed') {
		return { clientId: await getClientId(ctx), key: ctx.key };
	}
	try {
		return { clientId: await twitchClientIdForToken(ctx.key), key: ctx.key };
	} catch (error) {
		if (
			!(error instanceof TwitchTokenInvalidError) ||
			typeof ctx._refreshAuth !== 'function'
		) {
			throw error;
		}
		const key = await ctx._refreshAuth();
		return { clientId: await twitchClientIdForToken(key), key };
	}
}

async function getClientId(ctx: TwitchCallContext): Promise<string> {
	const keys = ctx.keys;
	let clientId: string | null | undefined;
	if (keys && 'get_integration_credentials' in keys) {
		clientId = (await keys.get_integration_credentials()).client_id;
	} else {
		clientId =
			(ctx.tenantId ?? 'default') === 'default'
				? ctx.options.clientId
				: undefined;
		if (!clientId && keys && 'get_client_id' in keys) {
			clientId = await tryGetStoredKey(() => keys.get_client_id());
		}
	}
	if (!clientId)
		throw new Error('Set the Twitch client ID that issued the access token.');
	return clientId;
}

function configFor(
	clientId: string,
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
			rawPathValues?.has(value) ? value : encodeTwitchPathValue(value),
		TIMEOUT: Math.ceil(timeoutMs ?? TWITCH_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			'Client-Id': clientId,
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core retries a 429 three times, honouring `Retry-After` (seconds or an
 * HTTP date), with a backoff of 1, 2 and 4 seconds when the header is missing.
 */
export const TWITCH_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
		remaining: 'ratelimit-remaining',
		limit: 'ratelimit-limit',
		resetTime: 'ratelimit-reset',
	},
};

function mediaTypeFor(options: TwitchRequest): string | undefined {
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

/**
 * Sends one Twitch call through core's transport, which retries a 429 three
 * times (honouring Retry-After) and raises `ApiError` with the status.
 */
export async function makeTwitchRequest(
	ctx: TwitchCallContext,
	options: TwitchRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('twitch', 'api_key');
	}
	const base = baseUrlOf(ctx);
	const { clientId, key } = await getCredentials(ctx);
	const config = configFor(
		clientId,
		base,
		key,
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
	try {
		return await request<unknown>(config, requestOptions, {
			rateLimitConfig: options.singleAttempt
				? { ...TWITCH_RATE_LIMIT_CONFIG, maxRetries: 0 }
				: TWITCH_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) {
			throw withoutRequestData(error, key, base, options.sensitive);
		}
		throw error;
	}
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. A Twitch request can contain customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Twitch quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Twitch's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = TWITCH_API_BASE,
	sensitive: readonly string[] = [],
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sensitive
			.filter((text) => text.length >= 2)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(error.body), sent);
	const message = twitchErrorMessage(error.status, error.statusText, body);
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
			statusText: error.statusText,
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
 * The reason in a Twitch error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function twitchErrorMessage(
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
	const text = `Twitch ${status}: ${reason || statusText || 'request failed'}`;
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
 * Any of them can be user data (a memory, a name), so length doesn't exempt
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
		for (const [key, inner] of Object.entries(value)) {
			// A key can be caller data too (a field error keyed by an email).
			const name = scrubSent(key, sent, depth + 1) as string;
			result[name === key ? key : `${REDACTED}#${Object.keys(result).length}`] =
				scrubSent(inner, sent, depth + 1);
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
 * `<base>/things/abc?limit=5` → `<base>/things/{id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = TWITCH_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/things?query=…` → `https://…/things?[REDACTED]`. */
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

/** A page from a route that sends its next-page token in a response header. */
export type TwitchHeaderPage = {
	// `unknown` because the page body is validated by the operation's output schema.
	body: unknown;
	/** The header's value as sent, or null when the response had none. */
	header: string | null;
};

/** The longest backoff when a 429 has no Retry-After, as in core. */
const MAX_RETRY_DELAY_MS = 60_000;

/**
 * The URL core's `request()` builds for the same options: path values through
 * the same encoder, lists as repeated keys, maps as `name[key]=value`.
 */
export function twitchRequestUrl(base: string, options: TwitchRequest): string {
	const path = options.path.replace(/\{([^}]+)\}/g, (match, name: string) => {
		const value = options.pathParameters?.[name];
		if (value === undefined) return match;
		return options.rawPathValues?.has(value)
			? value
			: encodeTwitchPathValue(value);
	});
	const parts: string[] = [];
	// `unknown` because query values are validated scalars, lists or maps.
	const add = (key: string, value: unknown) => {
		if (value === undefined || value === null) return;
		if (Array.isArray(value)) {
			for (const item of value) add(key, item);
		} else if (typeof value === 'object') {
			for (const [inner, innerValue] of Object.entries(value)) {
				add(`${key}[${inner}]`, innerValue);
			}
		} else {
			parts.push(
				`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`,
			);
		}
	};
	for (const [key, value] of Object.entries(options.query ?? {})) {
		add(key, value);
	}
	return `${base}/${path.replace(/^\/+/, '')}${parts.length > 0 ? `?${parts.join('&')}` : ''}`;
}

function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	const seconds = Number.parseInt(value, 10);
	// An explicit wait is kept as sent, as core does; only the fallback is capped.
	return Number.isNaN(seconds) ? undefined : Math.max(seconds, 0) * 1000;
}

/**
 * A GET whose next-page token comes back in a response header (the
 * `headerCursor` routes, such as a `Next-Cursor` header). Core's `request()` returns the body or
 * one header, never both, so this sends the call with `fetch` and keeps the
 * header. Everything else matches `makeTwitchRequest`: the same URL, API key
 * header and timeout, a 429 retried three times (Retry-After in seconds, else
 * 1, 2 and 4 s), and failures raised as the same scrubbed `ApiError`.
 */
export async function makeTwitchHeaderPagedRequest(
	ctx: TwitchCallContext,
	options: TwitchRequest,
	header: string,
): Promise<TwitchHeaderPage> {
	if (!ctx.key) {
		throw new AuthMissingError('twitch', 'api_key');
	}
	if (options.method !== 'GET' || options.body !== undefined) {
		throw new Error('Twitch header paging is for GET routes only');
	}
	const base = baseUrlOf(ctx);
	const { clientId, key } = await getCredentials(ctx);
	const config = configFor(
		clientId,
		base,
		key,
		options.timeoutMs,
		options.rawPathValues,
	);
	const url = twitchRequestUrl(base, options);
	const requestOptions: ApiRequestOptions = {
		method: 'GET',
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
	};
	const maxRetries = options.singleAttempt
		? 0
		: TWITCH_RATE_LIMIT_CONFIG.maxRetries;
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(url, {
			method: 'GET',
			headers: { ...config.HEADERS, ...options.headers },
			signal: AbortSignal.timeout(config.TIMEOUT),
		});
		const retryAfter = retryAfterMs(response.headers.get('retry-after'));
		if (response.status === 429 && attempt <= maxRetries) {
			await response.body?.cancel().catch(() => undefined);
			await new Promise((done) =>
				setTimeout(
					done,
					retryAfter ??
						Math.min(
							TWITCH_RATE_LIMIT_CONFIG.initialRetryDelay *
								TWITCH_RATE_LIMIT_CONFIG.backoffMultiplier ** (attempt - 1),
							MAX_RETRY_DELAY_MS,
						),
				),
			);
			continue;
		}
		const text = await response.text();
		if (!response.ok) {
			// `unknown` because an error body is untrusted provider JSON or text.
			let errorBody: unknown = text.length === 0 ? undefined : text;
			try {
				errorBody = JSON.parse(text);
			} catch {
				// Not JSON: keep the text.
			}
			throw withoutRequestData(
				new ApiError(
					requestOptions,
					{
						url,
						ok: false,
						status: response.status,
						statusText: response.statusText,
						body: errorBody,
					},
					response.statusText || `HTTP ${response.status}`,
					retryAfter === undefined ? undefined : { retryAfter },
				),
				key,
				base,
				options.sensitive,
			);
		}
		// `unknown` because the page body is validated by the operation's output schema.
		let body: unknown;
		if (text.trim().length > 0) {
			try {
				body = JSON.parse(text);
			} catch {
				// The body itself stays out of the message: it can hold page content.
				throw new Error('Twitch answered with a body that is not JSON');
			}
		}
		return { body, header: response.headers.get(header) };
	}
}
