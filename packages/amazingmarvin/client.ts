import { STATUS_CODES } from 'node:http';
import { AuthMissingError } from 'corsair/core';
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

/** Malformed declared JSON is distinct from a documented plain-text ID. */
export const MALFORMED_MARVIN_JSON = Symbol('malformed Marvin JSON');

type Tokens = {
	limited?: string;
	full?: string;
};

/** A 429 is returned immediately because Marvin shares a daily quota with database access. */
export async function makeAmazingMarvinRequest(
	ctx: AmazingMarvinCallContext,
	options: AmazingMarvinRequest,
): Promise<{ status: number; body: unknown }> {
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
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		const retry = response.headers.get('Retry-After')?.trim();
		const delay =
			retry && /^\d+$/.test(retry)
				? Number(retry) * 1000
				: retry && /^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)/.test(retry)
					? Math.max(0, Date.parse(retry) - Date.now())
					: undefined;
		throw new ApiError(
			{ method: options.method, url: options.path },
			{
				url: routeUrl(url.href, options.path, base),
				ok: false,
				status: response.status,
				statusText: '',
				body: undefined,
			},
			`Amazing Marvin HTTP ${response.status}: ${STATUS_CODES[response.status] ?? 'Request failed'}`,
			{ retryAfter: Number.isSafeInteger(delay) ? delay : undefined },
		);
	}
	const status = response.status;
	const contentType = response.headers.get('Content-Type') ?? undefined;
	if (options.responseType === 'binary') {
		return {
			status,
			body: {
				bytes: new Uint8Array(await response.arrayBuffer()),
				contentType,
			},
		};
	}
	const text = await response.text();
	if (!text) return { status, body: undefined };
	try {
		return { status, body: JSON.parse(text) };
	} catch {
		const isJson = /(?:^|[+/])json(?:\s*;|$)/i.test(contentType ?? '');
		return { status, body: isJson ? MALFORMED_MARVIN_JSON : text };
	}
}

const REDACTED = '[REDACTED]';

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
