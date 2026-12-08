import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Serpstat's API v4 (https://api-docs.serpstat.com/) is JSON-RPC 2.0: every
 * call is POST https://api.serpstat.com/v4/ with `{ id, method, params }`, and
 * the account's API token goes in the `token` header.
 */
export const SERPSTAT_API_BASE = 'https://api.serpstat.com/v4';

export const SERPSTAT_DEFAULT_TIMEOUT_MS = 60_000;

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
export type SerpstatCallContext = {
	key: string;
};

export type SerpstatRequest = {
	/** The JSON-RPC method, such as `SerpstatDomainProcedure.getDomainsInfo`. */
	rpcMethod: string;
	/** The method's `params`. */
	// `unknown` because each method's params were validated against its own schema.
	params: Record<string, unknown>;
	timeoutMs?: number;
	/**
	 * Caller strings that aren't values the transport can see: map keys
	 * (metadata keys), scrubbed from error bodies like the values sent.
	 */
	sensitive?: string[];
};

function configFor(base: string, key: string, timeoutMs?: number) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: Math.ceil(timeoutMs ?? SERPSTAT_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			token: `${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core retries an HTTP 429 three times, honouring `Retry-After` (seconds or an
 * HTTP date), with a backoff of 1, 2 and 4 seconds when the header is missing.
 * Serpstat documents its rate limit as an error inside a 200 answer instead;
 * `makeSerpstatRequest` retries that one.
 */
export const SERPSTAT_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

/** The JSON-RPC request id. Serpstat echoes it back; each call sends one request. */
const RPC_ID = '1';

/**
 * A rate-limited call ("Query frequency exceeded": most plans allow 1 request
 * a second, top tiers 10) comes back as HTTP 200 with error code 429, so core
 * never sees it. It is retried here up to three times, after 1, 2 and 4
 * seconds; Serpstat sends no Retry-After. A rate-limited call did not run,
 * so any operation can be retried.
 */
export const SERPSTAT_RPC_RETRY = {
	maxRetries: 3,
	initialDelayMs: 1000,
	multiplier: 2,
};

/** Waits between rate-limited attempts (tests replace it). */
export const serpstatTiming = {
	sleep: (ms: number): Promise<void> =>
		new Promise((resolve) => setTimeout(resolve, ms)),
};

/**
 * Statuses for the reasons Serpstat lists by status
 * (https://api-docs.serpstat.com/guides/response-codes.md), used when an
 * error's code is not an HTTP status itself.
 */
const REASON_STATUS: readonly [RegExp, number][] = [
	[/query frequency exceeded|too many queries/, 429],
	[/plan credit exceeded|plan credits exceeded|to get more than/, 402],
	[
		/problems with authorization|selected se is limited|forbidden query|invalid token|invalid user|not enough credits|api not allowed|method forbidden|not access to functional/,
		403,
	],
	// 32017 "Data not found" is what domains.getHistory documents for no data.
	[/empty result|data not found|wrong api query/, 404],
	[/undefined server error/, 500],
];

/**
 * The status for a JSON-RPC `error`: its code when that is an HTTP status
 * (the docs group every reason under one), else the documented reason's
 * status, else the JSON-RPC meaning of the code. Anything else is a 400.
 */
// `unknown` because the error object is untrusted provider JSON.
export function statusForRpcError(error: unknown): number {
	const fields =
		typeof error === 'object' && error !== null && !Array.isArray(error)
			? // `unknown` because the error object's fields are narrowed one by one.
				(error as Record<string, unknown>)
			: {};
	const code = Number(fields.code);
	if (Number.isInteger(code) && code >= 400 && code <= 599) return code;
	const reason = (textOf(error) ?? '').toLowerCase();
	for (const [pattern, status] of REASON_STATUS) {
		if (pattern.test(reason)) return status;
	}
	// 32012 "Credits exceeded"; -32601 and -32603 are JSON-RPC's method not
	// found and internal error.
	if (code === 32012) return 402;
	if (code === -32601) return 404;
	if (code === -32603) return 500;
	return 400;
}

/**
 * Sends one JSON-RPC call through core's transport and returns its `result`.
 * An `error` in the answer is raised as an `ApiError` (status from
 * `statusForRpcError`); an HTTP error status is raised by core as usual.
 */
export async function makeSerpstatRequest(
	ctx: SerpstatCallContext,
	options: SerpstatRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('serpstat', 'api_key');
	}
	const base = SERPSTAT_API_BASE;
	const config = configFor(base, ctx.key, options.timeoutMs);
	const requestOptions: ApiRequestOptions = {
		method: 'POST',
		url: '/',
		body: { id: RPC_ID, method: options.rpcMethod, params: options.params },
		mediaType: 'application/json',
	};
	try {
		for (let attempt = 0; ; attempt++) {
			// `unknown` because the answer is untrusted until its envelope is read.
			const answer: unknown = await request<unknown>(config, requestOptions, {
				rateLimitConfig: SERPSTAT_RATE_LIMIT_CONFIG,
			});
			if (typeof answer !== 'object' || answer === null) return answer;
			// `unknown` because the envelope's fields are narrowed one by one.
			const envelope = answer as Record<string, unknown>;
			if (envelope.error === undefined || envelope.error === null) {
				return envelope.result;
			}
			const status = statusForRpcError(envelope.error);
			if (status === 429 && attempt < SERPSTAT_RPC_RETRY.maxRetries) {
				await serpstatTiming.sleep(
					SERPSTAT_RPC_RETRY.initialDelayMs *
						SERPSTAT_RPC_RETRY.multiplier ** attempt,
				);
				continue;
			}
			// Raised inside the try so the catch below drops the request data.
			throw new ApiError(
				requestOptions,
				{ url: `${base}/`, ok: false, status, statusText: '', body: answer },
				`Serpstat ${status}`,
			);
		}
	} catch (error) {
		if (error instanceof ApiError) {
			throw withoutRequestData(error, ctx.key, base, options.sensitive);
		}
		throw error;
	}
}

const REDACTED = '[REDACTED]';

/** Most sent strings an error body is checked against... */
const MAX_SCRUB_STRINGS = 2_000;
/** ...and most sent strings times error-body characters. */
const MAX_SCRUB_WORK = 20_000_000;

/** Characters in an error body's strings and keys, counted up to `cap`. */
// `unknown` because the error body is untrusted provider JSON.
function textLength(value: unknown, cap: number, depth = 0): number {
	if (typeof value === 'string') return value.length;
	if (typeof value !== 'object' || value === null || depth > MAX_ERROR_DEPTH) {
		return 0;
	}
	let total = 0;
	for (const [key, inner] of Object.entries(value)) {
		total += key.length + textLength(inner, cap, depth + 1);
		if (total > cap) break;
	}
	return total;
}

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Serpstat requests can include customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Serpstat quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Serpstat's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = SERPSTAT_API_BASE,
	sensitive: readonly string[] = [],
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sensitive
			.filter((text) => text.length >= 2)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		// The params only: the envelope (id, method name) is not caller data.
		...sentStrings({ ...error.request, body: paramsOf(error.request) }),
	];
	const echoed = withoutEchoedValues(error.body);
	// Each sent string is one pass over the error body (a short one builds a
	// regular expression), so a large forwarded body could block the event
	// loop for seconds. Past the budget the provider's text is withheld rather
	// than shown unchecked; the status and retry fields stay.
	const withheld =
		sent.length > MAX_SCRUB_STRINGS ||
		sent.length * textLength(echoed, MAX_SCRUB_WORK) > MAX_SCRUB_WORK;
	const body = withheld
		? REDACTED
		: scrubSent(
				echoed,
				sent.sort((a, b) => b.text.length - a.text.length),
			);
	const message = withheld
		? `Serpstat ${error.status}: error details withheld (the request sent more values than an error is checked against)`
		: serpstatErrorMessage(error.status, error.statusText, body);
	return new ApiError(
		{
			...error.request,
			// The JSON-RPC method stays: the error handlers read it to tell a
			// read from a write. The params go.
			body:
				error.request.body === undefined
					? undefined
					: rpcMethodOf(error.request)
						? { method: rpcMethodOf(error.request), params: REDACTED }
						: REDACTED,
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

/** The JSON-RPC method a request named, also after its params were redacted. */
export function rpcMethodOf(
	request: Partial<ApiError['request']> | undefined,
): string | undefined {
	const body = request?.body;
	if (typeof body !== 'object' || body === null) return undefined;
	// `unknown` because the sent body's fields are narrowed one by one.
	const method = (body as Record<string, unknown>).method;
	return typeof method === 'string' ? method : undefined;
}

/** The params a JSON-RPC request sent, or the whole body of any other. */
// `unknown` because the sent body is any validated JSON.
function paramsOf(request: ApiError['request']): unknown {
	const body = request.body;
	if (rpcMethodOf(request) === undefined) return body;
	// `unknown` because the params were validated per method.
	return (body as Record<string, unknown>).params;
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
 * The reason in a Serpstat error body: `error.message` (the JSON-RPC error),
 * `message`, `detail` (a string or a list of validation entries) or `errors`.
 * A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function serpstatErrorMessage(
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
	const text = `Serpstat ${status}: ${reason || statusText || 'request failed'}`;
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
 * Any of them can be user data (a name, an address), so length doesn't exempt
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
 * `<base>/?query=…` → `<base>/?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = SERPSTAT_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/v4/?query=…` → `https://…/v4/?[REDACTED]`. */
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
