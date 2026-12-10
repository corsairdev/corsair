import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Baserow's HTTP API (https://baserow.io/api-docs, OpenAPI at https://api.baserow.io/api/schema.json). Every route takes the account's API key in
 * the `Authorization` header (`Token <database token>` or `JWT <user token>`, per route).
 */
export const BASEROW_API_BASE = 'https://api.baserow.io';

export const BASEROW_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const BASEROW_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type BaserowCallContext = {
	/** A database token, or '' when the account signs in with email and password only. */
	key: string;
	options: { baseUrl?: string; email?: string; password?: string };
	/** The connected account's stored fields. */
	keys?: {
		get_url?: () => Promise<string | null | undefined>;
		get_email?: () => Promise<string | null | undefined>;
		get_password?: () => Promise<string | null | undefined>;
	};
};

/** The credentials a route takes (the manifest's `auth`). */
export type BaserowAuthKind = 'database' | 'jwt' | 'userSource';

async function stored(
	ctx: BaserowCallContext,
	field: 'get_url' | 'get_email' | 'get_password',
): Promise<string | undefined> {
	const getter = ctx.keys?.[field];
	if (!getter) return undefined;
	const value = await tryGetStoredKey(() => getter.call(ctx.keys));
	// A password is sent exactly as stored; the URL and email are trimmed.
	if (field === 'get_password') return value || undefined;
	return value?.trim() || undefined;
}

/**
 * The server: the `baseUrl` option, else the account's stored `url` (a
 * self-hosted Baserow), else Baserow's cloud.
 */
export async function baseOf(ctx: BaserowCallContext): Promise<string> {
	const configured =
		ctx.options.baseUrl?.trim() || (await stored(ctx, 'get_url'));
	return baseUrlOf({
		...ctx,
		options: { ...ctx.options, baseUrl: configured },
	});
}

type CachedJwt = { password: string; token: string; expiresAt: number };
/**
 * Access tokens by server and email, reused only for the password they were
 * issued for: a changed password misses the cache and signs in again.
 * Baserow's last 10 minutes; expired entries are dropped, and the cache holds
 * at most MAX_CACHED_JWTS accounts.
 */
const jwtCache = new Map<string, CachedJwt>();
const MAX_CACHED_JWTS = 100;
/** Sign-ins in flight per server, email and password, so a burst of calls signs in once. */
const jwtInFlight = new Map<
	string,
	{ password: string; signIn: Promise<string> }
>();

/** Sign-in error codes Baserow documents; anything else stays out of the error. */
const SIGN_IN_ERROR_CODES = new Set([
	'ERROR_INVALID_CREDENTIALS',
	'ERROR_DEACTIVATED_USER',
	'ERROR_AUTH_PROVIDER_DISABLED',
	'ERROR_EMAIL_VERIFICATION_REQUIRED',
	'ERROR_REQUEST_BODY_VALIDATION',
]);

function rememberJwt(cacheKey: string, entry: CachedJwt): void {
	const now = Date.now() / 1000;
	for (const [key, cached] of jwtCache) {
		if (cached.expiresAt <= now) jwtCache.delete(key);
	}
	jwtCache.delete(cacheKey);
	while (jwtCache.size >= MAX_CACHED_JWTS) {
		const oldest = jwtCache.keys().next().value;
		if (oldest === undefined) break;
		jwtCache.delete(oldest);
	}
	jwtCache.set(cacheKey, entry);
}

/** How long a sign-in (request and answer) may take. */
export const BASEROW_SIGN_IN_TIMEOUT_MS = 20_000;

/** Seconds since the epoch at which a JWT expires (its `exp` claim), or 0. */
export function jwtExpiry(token: string): number {
	try {
		const payload = token.split('.')[1] ?? '';
		const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
		const exp = (JSON.parse(json) as { exp?: unknown }).exp;
		return typeof exp === 'number' ? exp : 0;
	} catch {
		return 0;
	}
}

/**
 * A user access token for the account: signed in with its email and
 * password (`POST /api/user/token-auth/`), reused until a minute before it
 * expires. The password goes only to the configured server: redirects are
 * refused, and the request has a deadline.
 */
export async function baserowJwt(
	base: string,
	email: string,
	password: string,
): Promise<string> {
	const cacheKey = `${base}\u0000${email.toLowerCase()}`;
	const cached = jwtCache.get(cacheKey);
	if (
		cached &&
		cached.password === password &&
		cached.expiresAt - 60 > Date.now() / 1000
	) {
		return cached.token;
	}
	const pending = jwtInFlight.get(cacheKey);
	if (pending && pending.password === password) return pending.signIn;
	const signIn = signInWithPassword(base, email, password).then((token) => {
		rememberJwt(cacheKey, {
			password,
			token,
			expiresAt: jwtExpiry(token) || Date.now() / 1000 + 300,
		});
		return token;
	});
	const entry = { password, signIn };
	jwtInFlight.set(cacheKey, entry);
	try {
		return await signIn;
	} finally {
		if (jwtInFlight.get(cacheKey) === entry) jwtInFlight.delete(cacheKey);
	}
}

async function signInWithPassword(
	base: string,
	email: string,
	password: string,
): Promise<string> {
	const url = `${base}/api/user/token-auth/`;
	const signal = AbortSignal.timeout(BASEROW_SIGN_IN_TIMEOUT_MS);
	const response = await fetch(url, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
		body: JSON.stringify({ email, password }),
		redirect: 'error',
		signal,
	});
	// `unknown` because the answer is untrusted JSON, narrowed below.
	const body: unknown = await response.json().catch(() => undefined);
	const fields =
		typeof body === 'object' && body !== null
			? (body as Record<string, unknown>)
			: {};
	// Only a documented Baserow sign-in code is kept, never other server text.
	const code =
		typeof fields.error === 'string' && SIGN_IN_ERROR_CODES.has(fields.error)
			? fields.error
			: undefined;
	if (!response.ok) {
		const retryAfter = retryAfterMs(response.headers.get('retry-after'));
		throw new ApiError(
			{ method: 'POST', url: '/api/user/token-auth/', body: REDACTED },
			{
				url,
				ok: false,
				status: response.status,
				statusText: response.statusText,
				body: code ? { error: code } : undefined,
			},
			`Baserow refused the sign-in for this account: ${response.status}${code ? ` (${code})` : ''}`,
			retryAfter === undefined ? undefined : { retryAfter },
		);
	}
	// A two-factor account answers with a challenge (`two_factor_auth` and a
	// short-lived `token` for auth.verifyTotp), not an access token.
	if (fields.two_factor_auth !== undefined && fields.two_factor_auth !== null) {
		throw new Error(
			'This Baserow account has two-factor sign-in turned on, so the plugin cannot sign in with its password: connect a database token, or an account without two-factor sign-in',
		);
	}
	const token =
		typeof fields.access_token === 'string'
			? fields.access_token
			: // Older servers name the access token `token`.
				typeof fields.token === 'string'
				? fields.token
				: undefined;
	if (!token) {
		throw new Error(
			'Baserow answered the sign-in without an access token for this account',
		);
	}
	return token;
}

/** Forgets a token Baserow refused, so the next call signs in again. */
export function forgetBaserowJwt(token: string): void {
	for (const [cacheKey, cached] of jwtCache) {
		if (cached.token === token) jwtCache.delete(cacheKey);
	}
}

/**
 * The Authorization header for a route: a database token where the route
 * takes one and the account has one, else a user JWT from the account's
 * email and password. A public route goes without.
 */
export async function authorizationFor(
	ctx: BaserowCallContext,
	base: string,
	auth: readonly BaserowAuthKind[],
	/** A credential the caller passed for this call (a published-app user's token, a two-factor challenge). */
	explicit?: string,
): Promise<string | undefined> {
	if (explicit) return explicit;
	if (auth.length === 0) return undefined;
	if (auth.includes('database') && ctx.key) return `Token ${ctx.key}`;
	// Published-app routes without a user token: an anonymous visitor.
	if (auth.length === 1 && auth[0] === 'userSource') return undefined;
	if (auth.includes('jwt')) {
		const email = ctx.options.email?.trim() || (await stored(ctx, 'get_email'));
		const password =
			ctx.options.password || (await stored(ctx, 'get_password'));
		if (email && password) {
			return `JWT ${await baserowJwt(base, email, password)}`;
		}
	}
	throw new AuthMissingError('baserow', 'api_key');
}

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeBaserowPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Baserow path value');
	}
	return encodeURIComponent(value);
}

export type BaserowHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type BaserowRequest = {
	method: BaserowHttpMethod;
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
	/** The credentials the route takes; empty for a public route. */
	auth?: readonly BaserowAuthKind[];
	/** An Authorization value the caller supplied for this call; used instead of the account's. */
	authorization?: string;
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

/** The API base: the plugin's `baseUrl` option (a self-hosted server or a proxy), else Baserow's own. */
export function baseUrlOf(ctx: BaserowCallContext): string {
	const configured = ctx.options.baseUrl?.trim();
	if (!configured) return BASEROW_API_BASE;
	const url = new URL(configured);
	// Paths are appended to the base, so a query or fragment would swallow them.
	if (
		url.search ||
		url.hash ||
		configured.includes('?') ||
		configured.includes('#')
	) {
		throw new Error('Baserow baseUrl must not have a query or a fragment');
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'Baserow baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	return configured.replace(/\/+$/, '');
}

function configFor(
	base: string,
	authorization: string | undefined | (() => Promise<string | undefined>),
	timeoutMs?: number,
	rawPathValues?: Set<string>,
) {
	const headersWith = (value: string | undefined) => ({
		Accept: 'application/json',
		...(value ? { Authorization: value } : {}),
	});
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: (value: string) =>
			rawPathValues?.has(value) ? value : encodeBaserowPathValue(value),
		TIMEOUT: Math.ceil(timeoutMs ?? BASEROW_DEFAULT_TIMEOUT_MS),
		// A resolver is called before every attempt, so a 429 retry carries a
		// token that is still valid.
		HEADERS:
			typeof authorization === 'function'
				? async () => headersWith(await authorization())
				: headersWith(authorization),
	} satisfies OpenAPIConfig;
}

/**
 * Core retries a 429 three times, honouring `Retry-After` (seconds or an
 * HTTP date), with a backoff of 1, 2 and 4 seconds when the header is missing.
 */
export const BASEROW_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
		remaining: 'x-ratelimit-remaining',
		limit: 'x-ratelimit-limit',
		resetTime: 'x-ratelimit-reset',
	},
};

function mediaTypeFor(options: BaserowRequest): string | undefined {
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
 * Sends one Baserow call through core's transport, which retries a 429 three
 * times (honouring Retry-After) and raises `ApiError` with the status.
 */
export async function makeBaserowRequest(
	ctx: BaserowCallContext,
	options: BaserowRequest,
): Promise<unknown> {
	const base = await baseOf(ctx);
	const auth = options.auth ?? [];
	// Resolved up front so a missing credential fails before any request.
	let authorization = await authorizationFor(
		ctx,
		base,
		auth,
		options.authorization,
	);
	let attempts = 0;
	const config = configFor(
		base,
		async () => {
			if (attempts++ > 0) {
				authorization = await authorizationFor(
					ctx,
					base,
					auth,
					options.authorization,
				);
			}
			return authorization;
		},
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
				? { ...BASEROW_RATE_LIMIT_CONFIG, maxRetries: 0 }
				: BASEROW_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) {
			// A refused JWT (expired early, password changed): sign in again next time.
			if (error.status === 401 && authorization?.startsWith('JWT ')) {
				forgetBaserowJwt(authorization.slice(4));
			}
			throw withoutRequestData(error, ctx.key, base, [
				...(options.sensitive ?? []),
				...(ctx.options.password ? [ctx.options.password] : []),
				...credentialOf(authorization),
			]);
		}
		throw error;
	}
}

const REDACTED = '[REDACTED]';

/** The token inside an Authorization value, to scrub from error bodies. */
function credentialOf(authorization: string | undefined): string[] {
	if (!authorization) return [];
	const token = authorization.slice(authorization.indexOf(' ') + 1);
	return token ? [token] : [];
}

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. A Baserow body can hold table rows (any data a user keeps in a table), field values, files, emails and passwords, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Baserow quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Baserow's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = BASEROW_API_BASE,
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
	const message = baserowErrorMessage(error.status, error.statusText, body);
	return new ApiError(
		{
			...error.request,
			body: error.request.body === undefined ? undefined : REDACTED,
			formData: undefined,
			headers: undefined,
			path: redactedValues(error.request.path),
			// Query keys can be customer-defined (filter__<field>__...): left out.
			query: undefined,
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
 * The reason in a Baserow error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function baserowErrorMessage(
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
	// Baserow: { error: 'ERROR_CODE', detail: 'text' | { field: [{ error, code }] } }.
	if (typeof fields.error === 'string' && /^ERROR_/.test(fields.error)) {
		const detail = fields.detail;
		let said = typeof detail === 'string' ? detail.trim() : undefined;
		if (
			!said &&
			typeof detail === 'object' &&
			detail !== null &&
			!Array.isArray(detail)
		) {
			said = Object.entries(detail as Record<string, unknown>)
				.map(([field, value]) => {
					const text =
						textOf(value) ??
						(Array.isArray(value)
							? textOf(
									value.map((v) =>
										typeof v === 'object' && v !== null && 'error' in v
											? (v as { error: unknown }).error
											: v,
									),
								)
							: undefined);
					return text ? `${field}: ${text}` : undefined;
				})
				.filter((part): part is string => part !== undefined)
				.slice(0, 5)
				.join('; ');
		}
		reason = said ? `${fields.error}: ${said}` : fields.error;
	}
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `Baserow ${status}: ${reason || statusText || 'request failed'}`;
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
	base: string = BASEROW_API_BASE,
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
export type BaserowHeaderPage = {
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
export function baserowRequestUrl(
	base: string,
	options: BaserowRequest,
): string {
	const path = options.path.replace(/\{([^}]+)\}/g, (match, name: string) => {
		const value = options.pathParameters?.[name];
		if (value === undefined) return match;
		return options.rawPathValues?.has(value)
			? value
			: encodeBaserowPathValue(value);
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

/** Retry-After in milliseconds: delay seconds or an HTTP date. */
export function retryAfterMs(value: string | null): number | undefined {
	if (!value?.trim()) return undefined;
	const text = value.trim();
	// An explicit wait is kept as sent, as core does; only the fallback is capped.
	if (/^\d+$/.test(text)) return Number.parseInt(text, 10) * 1000;
	const at = Date.parse(text);
	return Number.isNaN(at) ? undefined : Math.max(at - Date.now(), 0);
}

/**
 * A GET whose next-page token comes back in a response header (the
 * `headerCursor` routes, such as a `Next-Cursor` header). Core's `request()` returns the body or
 * one header, never both, so this sends the call with `fetch` and keeps the
 * header. Everything else matches `makeBaserowRequest`: the same URL, API key
 * header and timeout, a 429 retried three times (Retry-After in seconds, else
 * 1, 2 and 4 s), and failures raised as the same scrubbed `ApiError`.
 */
export async function makeBaserowHeaderPagedRequest(
	ctx: BaserowCallContext,
	options: BaserowRequest,
	header: string,
): Promise<BaserowHeaderPage> {
	if (!ctx.key) {
		throw new AuthMissingError('baserow', 'api_key');
	}
	if (options.method !== 'GET' || options.body !== undefined) {
		throw new Error('Baserow header paging is for GET routes only');
	}
	const base = await baseOf(ctx);
	const auth = options.auth ?? [];
	const config = configFor(
		base,
		undefined,
		options.timeoutMs,
		options.rawPathValues,
	);
	const url = baserowRequestUrl(base, options);
	const requestOptions: ApiRequestOptions = {
		method: 'GET',
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
	};
	const maxRetries = options.singleAttempt
		? 0
		: BASEROW_RATE_LIMIT_CONFIG.maxRetries;
	for (let attempt = 1; ; attempt++) {
		// Resolved per attempt, so a retry after Retry-After carries a valid token.
		const authorization = await authorizationFor(
			ctx,
			base,
			auth,
			options.authorization,
		);
		const response = await fetch(url, {
			method: 'GET',
			headers: {
				...config.HEADERS,
				...(authorization ? { Authorization: authorization } : {}),
				...options.headers,
			},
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
							BASEROW_RATE_LIMIT_CONFIG.initialRetryDelay *
								BASEROW_RATE_LIMIT_CONFIG.backoffMultiplier ** (attempt - 1),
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
				ctx.key,
				base,
				[...(options.sensitive ?? []), ...credentialOf(authorization)],
			);
		}
		// `unknown` because the page body is validated by the operation's output schema.
		let body: unknown;
		if (text.trim().length > 0) {
			try {
				body = JSON.parse(text);
			} catch {
				// The body itself stays out of the message: it can hold page content.
				throw new Error('Baserow answered with a body that is not JSON');
			}
		}
		return { body, header: response.headers.get(header) };
	}
}
