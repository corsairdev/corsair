import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, RateLimitConfig } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { shoplineDefinitions, shoplineOperations } from './endpoints/manifest';
import { sendGetWithBody } from './get-with-body';
import type { ShoplineContext } from './index';
import { protectShoplineOutput } from './privacy';

/**
 * Shopline External API (https://developer.shopline.com/docs/apps/api-instructions-for-use/rest-admin-api/overview).
 */
export const SHOPLINE_API_BASE = 'https://example.myshopline.com';

export const SHOPLINE_DEFAULT_TIMEOUT_MS = 60_000;

const NO_DEK_ERROR_PATTERN = /no dek found/i;

/**
 * Reads a stored value. `ctx.keys.get_*()` throws, rather than returning
 * null, when the account has no DEK at all: a valid state for an account that
 * passes the key in plugin options. Anything else thrown is a real failure
 * and propagates.
 */
export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined> | undefined,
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

/** Accept only a store handle, so credentials stay on the assigned SHOPLINE origin. */
export function storeHandle(value: string): string {
	const handle = value.trim().toLowerCase();
	if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(handle)) {
		throw new Error('Enter a valid SHOPLINE store handle');
	}
	return handle;
}

export type ShoplinePageInfo = { next?: string; previous?: string };

function pageInfoFrom(
	link: string | null,
	request: URL,
): ShoplinePageInfo | undefined {
	if (!link) return undefined;
	const pagination: ShoplinePageInfo = {};
	for (const match of link.matchAll(
		/<([^>]+)>\s*;\s*rel="?((?:prev(?:ious)?)|next)"?/gi,
	)) {
		try {
			const destination = new URL(match[1] ?? '', request);
			if (
				destination.origin !== request.origin ||
				destination.pathname !== request.pathname
			)
				continue;
			const cursor = destination.searchParams.get('page_info');
			if (!cursor) continue;
			if (match[2]?.toLowerCase() === 'next') pagination.next = cursor;
			else pagination.previous = cursor;
		} catch {
			// Ignore invalid link values regardless of whether the body was usable.
		}
	}
	return pagination.next || pagination.previous ? pagination : undefined;
}

export function encodeShoplinePathValue(value: string): string {
	if (!value || value === '.' || value === '..')
		throw new Error('Invalid Shopline path value');
	return encodeURIComponent(value);
}

export type ShoplineRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	pathParameters: Record<string, string>;
	query: Record<string, unknown>;
	headers: Record<string, string>;
	body?: unknown;
};

function requestUrl(base: string, options: ShoplineRequest): URL {
	const path = options.path.replace(/\{([^}]+)\}/g, (_, field: string) => {
		const value = options.pathParameters[field];
		if (value === undefined)
			throw new Error(`Missing Shopline path field ${field}`);
		return encodeShoplinePathValue(value);
	});
	const url = new URL(path, base);
	const append = (name: string, value: unknown) => {
		if (Array.isArray(value)) {
			for (const part of value) append(name, part);
		} else if (value && typeof value === 'object') {
			for (const [key, part] of Object.entries(value))
				append(`${name}[${key}]`, part);
		} else if (value !== undefined && value !== null) {
			url.searchParams.append(name, String(value));
		}
	};
	for (const [name, value] of Object.entries(options.query))
		append(name, value);
	return url;
}

export const SHOPLINE_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	const seconds = Number(value);
	const delay = Number.isFinite(seconds)
		? seconds * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(delay) ? Math.max(0, delay) : undefined;
}

/**
 * Why a call failed before any answer. A request that could not be sent at all
 * (a token with a character no header takes, a body where none may be) is a
 * `TypeError` without a cause; only a network failure or a timeout has one or
 * is another error. The reason can quote the token, so that is cut out.
 */
// `unknown` because anything can be thrown.
function noAnswerMessage(error: unknown, key: string): string {
	// Read by shape: an error of Node's own can come from another realm.
	const { name, message, cause } = (error ?? {}) as Partial<Error>;
	if (
		name === 'TypeError' &&
		message &&
		message !== 'fetch failed' &&
		cause === undefined
	) {
		const reason = message.split(key.trim() || key).join(REDACTED);
		return `Shopline request was not sent: ${reason}`;
	}
	return 'Shopline request could not reach the API';
}

export async function makeShoplineRequest(
	ctx: ShoplineContext,
	options: ShoplineRequest,
): Promise<{ status: number; body: unknown; pageInfo?: ShoplinePageInfo }> {
	if (!ctx.key)
		throw new AuthMissingError('shopline', ctx.options.authType ?? 'api_key');
	const stored = await tryGetStoredKey(() => ctx.keys?.get_shop_handle?.());
	const handle =
		stored ||
		((ctx.tenantId ?? 'default') === 'default'
			? ctx.options.shopHandle
			: undefined);
	if (!handle) throw new Error('A SHOPLINE store handle is required');
	const base = `https://${storeHandle(handle)}.myshopline.com`;
	const url = requestUrl(base, options);
	const authorization = `Bearer ${ctx.key}`;
	const request: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
	};
	return withCappedRateLimitWaits(async () => {
		const headers = {
			Accept: 'application/json',
			...options.headers,
			Authorization: authorization,
			'Content-Type': 'application/json; charset=utf-8',
		};
		const sent =
			options.body === undefined ? undefined : JSON.stringify(options.body);
		let response: Response;
		try {
			response =
				options.method === 'GET' && sent !== undefined
					? await sendGetWithBody(url, {
							headers,
							body: sent,
							timeoutMs: SHOPLINE_DEFAULT_TIMEOUT_MS,
						})
					: await fetch(url, {
							method: options.method,
							redirect: 'error',
							signal: AbortSignal.timeout(SHOPLINE_DEFAULT_TIMEOUT_MS),
							headers,
							body: sent,
						});
		} catch (error) {
			throw new Error(noAnswerMessage(error, ctx.key));
		}
		let body: unknown;
		try {
			const text = await response.text();
			if (text.trim()) {
				try {
					body = JSON.parse(text);
				} catch {
					body = text;
				}
			}
		} catch {
			// The status still tells us whether SHOPLINE accepted a write.
			if (response.ok && options.method === 'GET')
				throw new Error('Could not read the SHOPLINE API response');
		}
		if (response.ok)
			return {
				status: response.status,
				body,
				pageInfo: pageInfoFrom(response.headers.get('Link'), url),
			};
		const error = new ApiError(
			request,
			{
				url: url.origin + options.path,
				status: response.status,
				statusText: response.statusText,
				body,
				ok: false,
			},
			'Shopline request failed',
			{ retryAfter: retryAfterMs(response.headers.get('Retry-After')) },
		);
		throw withoutRequestData(error, ctx.key, base);
	}, SHOPLINE_RATE_LIMIT_CONFIG);
}

/** The longest Retry-After this client waits out; a longer one fails at once. */
export const MAX_RATE_LIMIT_WAIT_MS = 60_000;

/**
 * Retries
 * a rate-limited answer up to `rateLimit.maxRetries` times: after
 * `Retry-After` when it is a minute or less, else with core's backoff when
 * there is none. A longer `Retry-After` (an hourly or daily window) fails at
 * once with `retryAfter` on the error, instead of holding the call that long.
 */
export async function withCappedRateLimitWaits<T>(
	send: () => Promise<T>,
	rateLimit: RateLimitConfig,
): Promise<T> {
	let totalWait = 0;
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
			totalWait += wait;
			if (totalWait > MAX_RATE_LIMIT_WAIT_MS) throw error;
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

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Email addresses, found as core's pattern (async-core/redact.ts) finds them
 * but in linear time: from each `@`, at most 64 local-part characters before
 * it (the RFC limit) and a domain of at most 255 after it, so a long error
 * body can't make a regex backtrack over every position.
 */
const CONTACT_EMAIL_LOCAL = /[A-Za-z0-9._%+-]/;
const VENDOR_SUPPORT = /^(?:support@shopline\.com)$/i;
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

/** International (`+34 666 666 666`, `+14155550100`) and North American (`(415) 555-0100`) numbers. */
const PHONE =
	/\+\d[\d ().-]{5,18}\d|(?<![\w])\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}(?![\w])/g;

/**
 * Emails and phone numbers in an error body are people's data even when this
 * call did not send them, so they are cut from every rebuilt error.
 */
// `unknown` because the error body is untrusted provider JSON.
export function scrubContacts(value: unknown, depth = 0): unknown {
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

/**
 * Core keeps the sent body on `ApiError.request`. Shopline requests can include customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Shopline quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Shopline's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = SHOPLINE_API_BASE,
	encodedKey?: string,
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...(encodedKey && encodedKey !== key
			? [{ text: encodedKey, wholeWord: false }]
			: []),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const body = protectShoplineOutput(
		scrubContacts(scrubSent(withoutEchoedValues(error.body), sent)),
	);
	// A proxy can send its own reason phrase: it is scrubbed like the body.
	const scrubbedStatus = scrubContacts(scrubSent(error.statusText, sent));
	const statusText = typeof scrubbedStatus === 'string' ? scrubbedStatus : '';
	const message = shoplineErrorMessage(error.status, statusText, body);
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
			statusText,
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
 * The reason in a Shopline error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function shoplineErrorMessage(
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
		textOf(fields.message ?? fields.errors) ??
		textOf(fields.error_description) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details) ??
		textOf(fields.error_description) ??
		textOf(fields.description);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const code = textOf(
		fields.code ??
			fields.error_code ??
			fields.i18nCode ??
			fields.type ??
			(fields.error_description ? fields.error : undefined),
	)?.slice(0, 80);
	const diagnostics = [code && reason && code !== reason && `(${code})`]
		.filter(Boolean)
		.join(' ')
		.slice(0, 240);
	const message = reason || code || statusText || 'request failed';
	const allowedLength = Math.max(0, 480 - diagnostics.length);
	const suffix = diagnostics ? ` ${diagnostics}` : '';
	const clipped =
		message.length > allowedLength
			? `${message.slice(0, allowedLength)}...`
			: message;
	const text = `Shopline ${status}: ${clipped}${suffix}`;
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
	/^(?:password|secret|token|credentials?|api_?key|account_?number|iban|swift|email|phone|tax_?registration_?number|registration_?number|endpoint_?auth|custom_?headers)$/i;

type SentString = { text: string; wholeWord: boolean };

type WireSchema = Record<string, unknown>;

function recordOf(value: unknown): WireSchema | undefined {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as WireSchema)
		: undefined;
}

function schemaVariants(schema: unknown, depth = 0): WireSchema[] {
	const node = recordOf(schema);
	if (!node || depth > 16) return [];
	const definition =
		typeof node.$ref === 'string' ? shoplineDefinitions[node.$ref] : undefined;
	return [
		node,
		...schemaVariants(definition, depth + 1),
		...[node.allOf, node.anyOf, node.oneOf].flatMap((members) =>
			Array.isArray(members)
				? members.flatMap((member) => schemaVariants(member, depth + 1))
				: [],
		),
	];
}

function sentStrings(request: ApiError['request']): SentString[] {
	const found = new Map<string, boolean>();
	const operation = shoplineOperations.find(
		(item) => item.method === request.method && item.path === request.url,
	);
	const inputFields = recordOf(operation?.input.properties) ?? {};
	const wireFields = Object.fromEntries(
		Object.entries(inputFields).map(([key, value]) => [
			recordOf(value)?.['x-corsair-header'] ??
				recordOf(value)?.['x-corsair-name'] ??
				key,
			value,
		]),
	);
	const add = (text: string, secret: boolean, wholeWord = false) => {
		if (!/[\p{L}\p{N}]/u.test(text) || (!secret && text.length < 3)) return;
		for (const value of new Set([
			text,
			encodeURIComponent(text.toWellFormed()),
			new URLSearchParams({ v: text }).toString().slice(2),
		])) {
			if (!found.has(value))
				found.set(value, wholeWord || value.length < WHOLE_WORD_BELOW);
		}
	};

	const visit = (
		value: unknown,
		nodes: WireSchema[],
		depth: number,
		secret: boolean,
	) => {
		if (depth > 64 || value === undefined || value === null) return;
		if (
			nodes.some(
				(node) =>
					node.const === value ||
					(Array.isArray(node.enum) && node.enum.includes(value)),
			)
		)
			return;
		if (typeof value === 'string') {
			add(value, secret);
			return;
		}
		if (typeof value === 'number' && secret) {
			add(String(value), true, true);
			return;
		}
		if (Array.isArray(value)) {
			const items = nodes.flatMap((node) => schemaVariants(node.items));
			for (const item of value) visit(item, items, depth + 1, secret);
			return;
		}
		const fields = recordOf(value);
		if (!fields) return;
		const tag = fields.type;
		const matching = [...new Set(nodes)].filter((node) => {
			if (typeof tag !== 'string') return true;
			const discriminator = recordOf(recordOf(node.properties)?.type);
			if (!discriminator) return true;
			if (typeof discriminator.const === 'string')
				return discriminator.const === tag;
			return (
				!Array.isArray(discriminator.enum) || discriminator.enum.includes(tag)
			);
		});
		for (const [key, inner] of Object.entries(fields)) {
			const child = matching.flatMap((node) =>
				schemaVariants(
					recordOf(node.properties)?.[key] ?? node.additionalProperties,
				),
			);
			visit(inner, child, depth + 1, secret || SECRET_KEY.test(key));
		}
	};

	const root = [{ properties: wireFields }];
	if (operation?.bodyField && inputFields[operation.bodyField]) {
		visit(
			request.body,
			schemaVariants(inputFields[operation.bodyField]),
			0,
			false,
		);
	} else {
		visit(request.body, root, 0, false);
	}
	visit(request.headers, root, 0, true);
	visit(request.query, root, 0, false);
	visit(request.path, root, 0, true);
	return [...found].map(([text, wholeWord]) => ({ text, wholeWord }));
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
			if (!/[\p{L}\p{N}]/u.test(item.text)) continue;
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
		return Object.fromEntries(
			Object.entries(value).map(([field, child]) => [
				field,
				field === 'loc' ? child : scrubSent(child, sent, depth + 1),
			]),
		);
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
 * `<base>/v1/accounting-entries/abc?limit=5` → `<base>/v1/accounting-entries/{accountingEntryId}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = SHOPLINE_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/v1/accounting-entries/abc?query=…` → `https://…/v1/accounting-entries/abc?[REDACTED]`. */
export function withoutQuery(url: string): string {
	const mark = url.indexOf('?');
	return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
}

/** Fields an error body may use to echo back what was sent. */
const ECHO_KEYS = new Set([
	'value',
	'values',
	'input',
	'received',
	'params',
	'ctx',
]);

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
