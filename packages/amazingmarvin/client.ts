import { STATUS_CODES } from 'node:http';
import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';

/**
 * AmazingMarvin's HTTP API (https://help.amazingmarvin.com/amazing-marvin/api-getting-started). Every route takes the account's API key in
 * its route's limited-access or full-access token header.
 */
export const AMAZINGMARVIN_API_BASE = 'https://serv.amazingmarvin.com/api';

export const AMAZINGMARVIN_DEFAULT_TIMEOUT_MS = 60_000;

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
export type AmazingMarvinCallContext = {
	key: string;
	tenantId?: string;
	options: { baseUrl?: string };
};

export type AmazingMarvinHttpMethod =
	| 'GET'
	| 'POST'
	| 'PUT'
	| 'PATCH'
	| 'DELETE';

export type AmazingMarvinRequest = {
	method: AmazingMarvinHttpMethod;
	fullAccess: boolean;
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
	 * (metadata keys). Scrubbed from error bodies like the
	 * values sent.
	 */
	sensitive?: string[];
};

/** The API base: the plugin's `baseUrl` option (a proxy), else AmazingMarvin's own. */
export function baseUrlOf(ctx: AmazingMarvinCallContext): string {
	const configured =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.baseUrl?.trim()
			: undefined;
	if (!configured) return AMAZINGMARVIN_API_BASE;
	const url = new URL(configured);
	if (
		url.username ||
		url.password ||
		url.href.includes('?') ||
		url.href.includes('#')
	) {
		throw new Error(
			'AmazingMarvin baseUrl cannot include credentials, a query or a fragment',
		);
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'AmazingMarvin baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	return configured.replace(/\/+$/, '');
}

type Tokens = {
	limited?: string;
	full?: string;
};

/** A 429 is returned immediately because Marvin shares a daily quota with database access. */
export async function makeAmazingMarvinRequest(
	ctx: AmazingMarvinCallContext,
	options: AmazingMarvinRequest,
): Promise<unknown> {
	const tokens: Tokens = JSON.parse(ctx.key || '{}');
	const token = options.fullAccess ? tokens.full : tokens.limited;
	if (!token) throw new AuthMissingError('amazingmarvin', 'api_key');

	const base = baseUrlOf(ctx);
	const url = new URL(base + options.path);
	for (const [name, value] of Object.entries(options.query ?? {})) {
		if (value === undefined || value === null) continue;
		for (const item of Array.isArray(value) ? value : [value]) {
			url.searchParams.append(name, String(item));
		}
	}
	const headers = new Headers(options.headers);
	if (!headers.has('Accept')) headers.set('Accept', 'application/json');
	headers.set(
		options.fullAccess ? 'X-Full-Access-Token' : 'X-API-Token',
		token,
	);
	const body =
		options.body === undefined ? undefined : JSON.stringify(options.body);
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	const response = await fetch(url, {
		method: options.method,
		headers,
		body,
		redirect: 'manual',
		signal: AbortSignal.timeout(
			options.timeoutMs ?? AMAZINGMARVIN_DEFAULT_TIMEOUT_MS,
		),
	});
	if (response.ok && options.responseType === 'binary') {
		return {
			bytes: new Uint8Array(await response.arrayBuffer()),
			contentType: response.headers.get('Content-Type') ?? undefined,
		};
	}

	const text = await response.text();
	let result: unknown = text || undefined;
	if (text) {
		try {
			result = JSON.parse(text);
		} catch {
			// Preserve documented plain text, including creation IDs.
		}
	}
	if (response.ok) return result;
	const retry = response.headers.get('Retry-After');
	const retryAfter =
		retry && /^\d+$/.test(retry) ? Number(retry) * 1_000 : undefined;
	const request: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		query: options.query,
		body: options.body,
	};
	throw withoutRequestData(
		new ApiError(
			request,
			{
				url: url.href,
				ok: false,
				status: response.status,
				statusText: response.statusText,
				body: result,
			},
			`Amazing Marvin HTTP ${response.status}`,
			{ retryAfter: Number.isSafeInteger(retryAfter) ? retryAfter : undefined },
		),
		base,
		ctx.key,
		options.sensitive,
	);
}

const REDACTED = '[REDACTED]';

const documentedReasons: Readonly<Record<string, string>> = {};

const MAX_ERROR_DEPTH = 6;

function errorFields(value: unknown): Record<string, unknown> {
	return value !== null && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function errorText(...values: unknown[]): string | undefined {
	return values
		.find(
			(value): value is string =>
				typeof value === 'string' &&
				value.trim() !== '' &&
				!value.trimStart().startsWith('<'),
		)
		?.trim();
}

/** Retain the provider's message and code without returning the raw request or error body. */
export function withoutRequestData(
	error: ApiError,
	base: string,
	key?: string,
	sensitive: readonly string[] = [],
): ApiError {
	const credentials: string[] = [...sensitive];
	if (key) {
		credentials.push(key);
		// Some key builders pack a related set of credentials into ctx.key.
		if (key.startsWith('{')) {
			try {
				for (const value of Object.values(errorFields(JSON.parse(key)))) {
					if (typeof value === 'string') credentials.push(value);
				}
			} catch {
				// The key itself is already covered.
			}
		}
	}
	const sent = [
		...credentials
			.filter(Boolean)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(error.request).flatMap(requestSpellings),
	].sort((a, b) => b.text.length - a.text.length);
	const fields = errorFields(error.body);
	const detail = errorFields(fields.error);
	const providerStatus = errorFields(fields.status);
	const rawCode =
		detail.code ??
		detail.error_code ??
		fields.code ??
		fields.Code ??
		fields.error_code ??
		providerStatus.code ??
		(typeof fields.type === 'string' &&
		Object.hasOwn(documentedReasons, fields.type)
			? fields.type
			: undefined) ??
		(typeof fields.error === 'string' &&
		Object.hasOwn(documentedReasons, fields.error)
			? fields.error
			: undefined);
	const code =
		typeof rawCode === 'number' ||
		(typeof rawCode === 'string' && /^[A-Za-z0-9_-]+$/.test(rawCode))
			? rawCode
			: undefined;
	const status = error.status;
	const candidate = errorText(
		fields.message,
		fields.Message,
		fields.error_message,
		detail.message,
		detail.error_message,
		detail.info,
		detail.detail,
		providerStatus.message,
		fields.detail,
		fields.error,
		error.body,
	);
	const mapped =
		code !== undefined && Object.hasOwn(documentedReasons, String(code))
			? documentedReasons[String(code)]
			: undefined;
	const safeMessage = candidate
		? String(scrubSent(candidate.slice(0, 400), sent))
				.replace(/\b[^\s@]+@[^\s@]+\.[A-Za-z]{2,}\b/g, REDACTED)
				.replace(/\+\d[\d ().-]{5,18}\d/g, REDACTED)
		: undefined;
	const fallback = mapped ?? STATUS_CODES[status] ?? `HTTP ${status}`;
	const reason =
		safeMessage && safeMessage !== REDACTED
			? safeMessage
			: scrubSent(fallback, sent);
	const safeCode =
		typeof code === 'string' ? String(scrubSent(code, sent)) : code;
	return new ApiError(
		{ method: error.request.method, url: error.request.url },
		{
			url: routeUrl(error.url, error.request.url, base),
			ok: false,
			status,
			statusText: '',
			body: safeCode === undefined ? undefined : { code: safeCode },
		},
		`Amazing Marvin HTTP ${status}: ${reason}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

function requestSpellings(value: SentString): SentString[] {
	const trimmed = value.text.trim();
	const raw = trimmed.includes('@')
		? [trimmed, trimmed.toLowerCase()]
		: [trimmed];
	const encoded = raw.flatMap((text) => {
		const form = new URLSearchParams({ value: text })
			.toString()
			.slice('value='.length);
		return [text, form, form.replaceAll('+', '%20')];
	});
	return [...new Set([value.text, ...encoded])]
		.filter(Boolean)
		.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW }));
}

const WHOLE_WORD_BELOW = 6;
/**
 * ...and one-character strings are left alone, unless they sit under a key
 * like these (a password, a token, a code, a phone number), where every
 * length counts.
 */
const SECRET_KEY =
	/pass|secret|token|credential|key$|otp|code$|phone|number|email|address|^(lat|lon|latitude|longitude)$|to$|from$/i;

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

/**
 * The route the call took, without the caller's values:
 * `<base>/me?limit=5` → `<base>/me?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = AMAZINGMARVIN_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/me?query=…` → `https://…/me?[REDACTED]`. */
export function withoutQuery(url: string): string {
	const mark = url.indexOf('?');
	return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
}
