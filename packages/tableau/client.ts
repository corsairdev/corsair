import { AuthMissingError } from 'corsair/core';
import type { CorsairDatabase } from 'corsair/db';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError } from 'corsair/http';
import type {
	TableauAuthOptions,
	TableauConnection,
	TableauStoredKeys,
} from './auth';
import {
	resolveTableauConnection,
	tableauSession,
	withTableauPat,
} from './auth';
import { tableauRequest } from './transport';

/**
 * Tableau's HTTP API (https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm). A personal access token is exchanged for a site-scoped session. The API base and the
 * session token comes from Tableau’s sign-in response.
 */

export const TABLEAU_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const TABLEAU_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type TableauCallContext = {
	key: string;
	options: TableauAuthOptions;
	tenantId?: string;
	database?: CorsairDatabase;
	keys?: TableauStoredKeys;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeTableauPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Tableau path value');
	}
	return encodeURIComponent(value);
}

export type TableauHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type TableauRequest = {
	method: TableauHttpMethod;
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
	/** The API host this route lives on, where the vendor splits routes across hosts. */
	host?: string;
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

function configFor(
	base: string,
	authHeaders: Record<string, string>,
	timeoutMs?: number,
	rawPathValues?: Set<string>,
) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: (value: string) =>
			rawPathValues?.has(value) ? value : encodeTableauPathValue(value),
		TIMEOUT: Math.ceil(timeoutMs ?? TABLEAU_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			...authHeaders,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core retries a 429 three times, honouring `Retry-After` (seconds or an
 * HTTP date), with a backoff of 1, 2 and 4 seconds when the header is missing.
 */
export const TABLEAU_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

function mediaTypeFor(options: TableauRequest): string | undefined {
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
 * Sends one Tableau call through core's transport, which retries a 429 three
 * times (honouring Retry-After) and raises `ApiError` with the status.
 */
export async function makeTableauRequest(
	ctx: TableauCallContext,
	options: TableauRequest,
): Promise<unknown> {
	if (!ctx.key) throw new AuthMissingError('tableau', 'api_key');
	const connection = await resolveTableauConnection(ctx);
	return withTableauPat(connection, ctx.key, ctx.database, () =>
		sendOperation(ctx.key, connection, options),
	);
}

const expiredSessions = new WeakSet<ApiError>();

async function sendOperation(
	key: string,
	connection: TableauConnection,
	options: TableauRequest,
) {
	const exchange = () => signIn(connection, key);
	const session = await tableauSession(connection, key, exchange);
	const send = async (active: Awaited<typeof session>) => {
		const config = configFor(
			connection.base,
			{ 'X-Tableau-Auth': active.token },
			options.timeoutMs,
			options.rawPathValues,
		);
		const call: ApiRequestOptions = {
			method: options.method,
			url: options.path,
			path: {
				...options.pathParameters,
				version: connection.version,
				siteId: active.siteId,
			},
			query: options.query,
			headers: options.headers,
			body: options.body,
			mediaType: mediaTypeFor(options),
			responseType: options.responseType,
		};
		try {
			const result = await tableauRequest(
				config,
				call,
				options.singleAttempt ? 0 : TABLEAU_RATE_LIMIT_CONFIG.maxRetries,
			);
			return jsonBody(result);
		} catch (error) {
			if (error instanceof ApiError) {
				const sanitized = withoutRequestData(error, key, connection.base, [
					active.token,
					...(options.sensitive ?? []),
				]);
				if (
					error.status === 401 &&
					tableauErrorCode(jsonBody(error.body)) === '401002'
				) {
					expiredSessions.add(sanitized);
				}
				throw sanitized;
			}
			throw error;
		}
	};
	try {
		return await send(session);
	} catch (error) {
		if (!(error instanceof ApiError) || !expiredSessions.has(error))
			throw error;
		const renewed = await tableauSession(
			connection,
			key,
			exchange,
			session.token,
		);
		return send(renewed);
	}
}

async function signIn(
	connection: TableauConnection,
	key: string,
): Promise<unknown> {
	const url = `${connection.base}/api/${connection.version}/auth/signin`;
	const body = {
		credentials: {
			personalAccessTokenName: connection.tokenName,
			personalAccessTokenSecret: key,
			site: { contentUrl: connection.siteContentUrl },
		},
	};
	const response = await fetch(url, {
		method: 'POST',
		headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
		body: JSON.stringify(body),
		redirect: 'error',
		signal: AbortSignal.timeout(TABLEAU_DEFAULT_TIMEOUT_MS),
	});
	const answer = jsonBody(await response.text());
	if (response.ok) return answer;
	const retryAfterValue = response.headers.get('Retry-After');
	const retryAfter =
		retryAfterValue !== null && /^\d+$/.test(retryAfterValue)
			? Number(retryAfterValue) * 1000
			: undefined;
	throw withoutRequestData(
		new ApiError(
			{ method: 'POST', url: '/api/{version}/auth/signin', body },
			{
				url,
				ok: false,
				status: response.status,
				statusText: response.statusText,
				body: answer,
			},
			response.statusText,
			{ retryAfter },
		),
		key,
		connection.base,
	);
}

function jsonBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return body;
	}
}

function tableauErrorCode(body: unknown): string | undefined {
	if (typeof body !== 'object' || body === null) return undefined;
	const failure: unknown = Reflect.get(body, 'error');
	if (typeof failure !== 'object' || failure === null) return undefined;
	const code: unknown = Reflect.get(failure, 'code');
	return typeof code === 'number' || typeof code === 'string'
		? String(code)
		: undefined;
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Tableau payloads may contain workbooks, user data, and credentials, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Tableau quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Tableau's reason. The message is rebuilt from the error body.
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
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(
		withoutEchoedValues(unwrapped(jsonBody(error.body))),
		sent,
	);
	const message = tableauErrorMessage(error.status, error.statusText, body);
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
		return (
			textOf(inner.message) ??
			textOf(inner.Message) ??
			textOf(inner.msg) ??
			textOf(inner.summary) ??
			textOf(inner.detail)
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
 * The reason in a Tableau error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function tableauErrorMessage(
	status: number,
	statusText: string,
	body: unknown,
): string {
	const fields =
		typeof body === 'object' && body !== null && !Array.isArray(body)
			? // `unknown` because an error body's fields are narrowed one by one below.
				(body as Record<string, unknown>)
			: {};
	const code = tableauErrorCode(body);
	let reason =
		textOf(fields.message) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details) ??
		textOf(fields.Message);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `Tableau ${status}${code ? ` (${code})` : ''}: ${reason || statusText || 'request failed'}`;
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
	return Object.fromEntries(
		Object.keys(values)
			.filter((key) => !key.startsWith('vf_'))
			.map((key) => [key, REDACTED]),
	);
}

/**
 * The route the call took, without the caller's values:
 * `<base>/things/abc?limit=5` → `<base>/things/{id}?[REDACTED]`.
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

/** `https://…/things?query=…` → `https://…/things?[REDACTED]`. */
export function withoutQuery(url: string): string {
	const mark = url.indexOf('?');
	return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
}

/**
 * Some .NET services send an error inside a collection wrapper,
 * `{ count: 1, value: { Message } }`. The wrapper goes before echoed values
 * are dropped, or the reason would go with it.
 */
// `unknown` because the error body is untrusted provider JSON.
function unwrapped(body: unknown): unknown {
	if (typeof body !== 'object' || body === null || Array.isArray(body)) {
		return body;
	}
	const fields = body as Record<string, unknown>;
	const inner = fields.value;
	return typeof fields.count === 'number' &&
		typeof inner === 'object' &&
		inner !== null &&
		!Array.isArray(inner)
		? inner
		: body;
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
