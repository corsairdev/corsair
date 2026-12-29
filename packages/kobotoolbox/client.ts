import { createHash } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, RateLimitConfig } from 'corsair/http';
import { ApiError } from 'corsair/http';
import {
	kobotoolboxDefinitions,
	kobotoolboxOperations,
} from './endpoints/manifest';
import type { KoboToolboxContext } from './index';

/**
 * KoboToolbox's HTTP API (https://docs.kobotoolbox.io/platform-api). Every route takes the account's API key in
 * the `Authorization` header.
 */
export const KOBOTOOLBOX_API_BASE = 'https://kf.kobotoolbox.org/api/v2';

/** The two public servers. Each has its own accounts, and refuses a key of the other with 401. */
const PUBLIC_API_BASES = [
	KOBOTOOLBOX_API_BASE,
	'https://eu.kobotoolbox.org/api/v2',
] as const;

export const KOBOTOOLBOX_DEFAULT_TIMEOUT_MS = 60_000;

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

/** What a call needs from the endpoint context. */
export type KoboToolboxCallContext = Pick<
	KoboToolboxContext,
	'key' | 'keys' | 'options' | 'tenantId'
>;

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeKoboToolboxPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid KoboToolbox path value');
	}
	return encodeURIComponent(value);
}

export type KoboToolboxHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type KoboToolboxRequest = {
	method: KoboToolboxHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	timeoutMs?: number;
};

/**
 * A 429 is retried three times by withCappedRateLimitWaits: after `Retry-After` in seconds when it is a minute or less, with a backoff of 1, 2 and 4 seconds when the header is missing; a longer `Retry-After` fails at once.
 */
export const KOBOTOOLBOX_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

function retryAfter(response: Response): number | undefined {
	const value = response.headers.get('retry-after');
	if (!value) return undefined;
	const wait = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(wait) ? Math.max(0, wait) : undefined;
}

// By a hash of the key, so no key stays in memory here. A promise, so calls made together share one lookup.
const servers = new Map<string, Promise<string>>();
const MAX_SERVERS = 1000;
// For each server, so a lookup takes 10 seconds at most.
const LOOKUP_TIMEOUT_MS = 5_000;

const hashOf = (key: string) => createHash('sha256').update(key).digest('hex');

/**
 * Nothing in a key says which server it is from, so this asks both with a bare
 * read. No call with a form, an answer or a filter goes out before a server has
 * accepted the key.
 */
async function findPublicServer(key: string): Promise<string> {
	const refused: number[] = [];
	let wait: number | undefined;
	for (const base of PUBLIC_API_BASES) {
		const status = await fetch(`${base}/assets/?limit=1`, {
			headers: { Accept: 'application/json', Authorization: `Token ${key}` },
			redirect: 'error',
			credentials: 'omit',
			signal: AbortSignal.timeout(LOOKUP_TIMEOUT_MS),
		}).then(
			(response) => {
				// Only the status counts, so a body that fails to close changes nothing.
				response.body?.cancel().catch(() => undefined);
				const asked =
					response.status === 429 ? retryAfter(response) : undefined;
				if (asked !== undefined) wait = Math.max(wait ?? 0, asked);
				return response.status;
			},
			() => 0,
		);
		// 403 and 404 come after the key was accepted. A 429 can come before.
		if ((status >= 200 && status < 300) || status === 403 || status === 404)
			return base;
		refused.push(status);
	}
	const request = { method: 'GET', url: '/assets/' } as const;
	const [status, statusText, detail] = refused.every((code) => code === 401)
		? ([
				401,
				'Unauthorized',
				'Neither the Global nor the EU server of KoboToolbox knows this key.',
			] as const)
		: refused.includes(429)
			? ([
					429,
					'Too Many Requests',
					'KoboToolbox gets too many requests right now, so the server of this key could not be found. Try again in a minute.',
				] as const)
			: ([
					503,
					'Service Unavailable',
					'A KoboToolbox server did not answer, so the server of this key could not be found.',
				] as const);
	throw new ApiError(
		request,
		{ url: '/assets/', status, statusText, ok: false, body: { detail } },
		`KoboToolbox ${status}: ${detail}`,
		{ retryAfter: status === 429 ? wait : undefined },
	);
}

function publicServerOf(key: string): Promise<string> {
	const id = hashOf(key);
	const known = servers.get(id);
	if (known) return known;
	if (servers.size >= MAX_SERVERS) servers.clear();
	// A bare read, so it waits out a 429 like any other, before a write too.
	const lookup = withCappedRateLimitWaits(
		() => findPublicServer(key),
		KOBOTOOLBOX_RATE_LIMIT_CONFIG,
	);
	servers.set(id, lookup);
	lookup.catch(() => {
		if (servers.get(id) === lookup) servers.delete(id);
	});
	return lookup;
}

/** Send credentials only to KoboToolbox's own servers, or to the configured HTTPS host. */
export async function makeKoboToolboxRequest(
	ctx: KoboToolboxCallContext,
	options: KoboToolboxRequest,
) {
	if (!ctx.key || /[^\x21-\x7e]/.test(ctx.key))
		throw new AuthMissingError('kobotoolbox', 'api_key');
	const key = ctx.key;
	const path = options.path.replace(/\{(\w+)\}/g, (_, name: string) =>
		encodeKoboToolboxPathValue(options.pathParameters?.[name] ?? ''),
	);
	const stored = await tryGetStoredKey(() => ctx.keys?.get_api_origin?.());
	const option =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.apiOrigin
			: undefined;
	const configured = stored || option;
	const lookup = configured
		? Promise.resolve(
				apiBase(configured, ctx.options.allowedPrivateOrigins ?? []),
			)
		: publicServerOf(key);
	const host = await lookup;
	const url = new URL(host + path);
	for (const [name, value] of Object.entries(options.query ?? {})) {
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	const headers = new Headers(options.headers);
	headers.set('Accept', 'application/json');
	headers.set('Authorization', `Token ${key}`);
	const body =
		options.body === undefined ? undefined : JSON.stringify(options.body);
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		body: options.body,
	};
	return withCappedRateLimitWaits(
		async () => {
			const result = await fetch(url, {
				method: options.method,
				headers,
				body,
				redirect: 'error',
				credentials: 'omit',
				signal: AbortSignal.timeout(
					options.timeoutMs ?? KOBOTOOLBOX_DEFAULT_TIMEOUT_MS,
				),
			});
			// Headers already report the write as accepted even if the connection
			// fails while streaming the response body.
			const raw = await result.text().catch(() => undefined);
			if (raw === undefined && result.ok && options.method === 'GET') {
				throw new Error('KoboToolbox response body could not be read');
			}
			let data: unknown = raw;
			if (raw?.trim()) {
				try {
					data = JSON.parse(raw);
				} catch {
					/* Some routes return plain text. */
				}
			} else {
				data = undefined;
			}
			if (!result.ok) {
				const error = new ApiError(
					requestOptions,
					{
						url: host + options.path,
						status: result.status,
						statusText: result.statusText,
						ok: false,
						body: data,
					},
					'KoboToolbox request failed',
					{ retryAfter: retryAfter(result) },
				);
				// The key was replaced or revoked: look for its server again next time.
				// Unless another call has already done so since.
				const id = hashOf(key);
				if (result.status === 401 && servers.get(id) === lookup)
					servers.delete(id);
				throw withoutRequestData(error, key, host);
			}
			return {
				data: options.path.includes('/hooks/')
					? maskServices(data, key)
					: maskResponse(data, key),
				status: result.status,
				bodyUnavailable: raw === undefined,
			};
		},
		{
			...KOBOTOOLBOX_RATE_LIMIT_CONFIG,
			maxRetries:
				options.method === 'GET' ? KOBOTOOLBOX_RATE_LIMIT_CONFIG.maxRetries : 0,
		},
	);
}

const CREDENTIAL_FIELD =
	/^(?:access_?token|api_?key|token|password|auth_password|custom_headers|download(?:_large|_small|_medium)?_url|data_url_csv|data_url_xlsx|_submitted_by|_geolocation|_supplementalDetails|email|private_?key)$/i;

export function maskResponse(value: unknown, key: string, depth = 0): unknown {
	if (typeof value === 'string')
		return key ? value.replaceAll(key, '[REDACTED]') : value;
	if (depth > 32) return '[REDACTED]';
	if (Array.isArray(value))
		return value.map((item) => maskResponse(item, key, depth + 1));
	if (value === null || typeof value !== 'object') return value;
	const restService =
		'export_type' in value && ('logs_url' in value || 'auth_level' in value);
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name]) =>
					!CREDENTIAL_FIELD.test(name) &&
					(!restService ||
						!['endpoint', 'settings', 'payload_template'].includes(name)),
			)
			.map(([name, entry]) => [name, maskResponse(entry, key, depth + 1)]),
	);
}

function maskServices(value: unknown, key: string, depth = 0): unknown {
	if (depth > 32) return '[REDACTED]';
	if (Array.isArray(value))
		return value.map((item) => maskServices(item, key, depth + 1));
	if (value === null || typeof value !== 'object')
		return maskResponse(value, key);
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name]) =>
					!['endpoint', 'settings', 'payload_template'].includes(name) &&
					!CREDENTIAL_FIELD.test(name),
			)
			.map(([name, entry]) => [name, maskServices(entry, key, depth + 1)]),
	);
}

function originOf(value: string): string {
	try {
		const url = new URL(value);
		if (
			url.protocol === 'https:' &&
			!url.username &&
			!url.password &&
			url.pathname === '/' &&
			!url.search &&
			!url.hash
		)
			return url.origin;
	} catch {
		// Use one message for malformed and unsupported values.
	}
	throw new Error('Expected a KoboToolbox HTTPS origin without a path');
}

function apiBase(configured: string, allowedPrivateOrigins: readonly string[]) {
	const origin = originOf(configured);
	if (
		origin !== 'https://kf.kobotoolbox.org' &&
		origin !== 'https://eu.kobotoolbox.org' &&
		!allowedPrivateOrigins.some((allowed) => originOf(allowed) === origin)
	) {
		throw new Error('KoboToolbox origin is not in allowedPrivateOrigins');
	}
	return origin + '/api/v2';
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
	let waited = 0;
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
				attempt >= rateLimit.maxRetries ||
				/(?:daily|monthly).{0,40}(?:quota|limit).{0,40}(?:exceeded|exhausted|reached)/i.test(
					kobotoolboxErrorMessage(error.status, '', error.body),
				)
			) {
				throw error;
			}
			const wait =
				error.retryAfter ??
				rateLimit.initialRetryDelay * rateLimit.backoffMultiplier ** attempt;
			waited += wait;
			if (waited > MAX_RATE_LIMIT_WAIT_MS) throw error;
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
 * Core keeps the sent body on `ApiError.request`. KoboToolbox requests can include customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case KoboToolbox quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides KoboToolbox's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = KOBOTOOLBOX_API_BASE,
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubContacts(scrubSent(withoutEchoedValues(error.body), sent));
	// A proxy can send its own reason phrase: it is scrubbed like the body.
	const scrubbedStatus = scrubContacts(scrubSent(error.statusText, sent));
	const statusText = typeof scrubbedStatus === 'string' ? scrubbedStatus : '';
	const message = kobotoolboxErrorMessage(error.status, statusText, body);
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
					? entry.loc
							.filter(
								(part) =>
									(typeof part === 'string' || typeof part === 'number') &&
									part !== 'body',
							)
							.join('.')
					: typeof entry.path === 'string'
						? entry.path
						: Array.isArray(entry.path)
							? entry.path
									.filter(
										(part) =>
											typeof part === 'string' || typeof part === 'number',
									)
									.join('.')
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
 * The reason in a KoboToolbox error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function kobotoolboxErrorMessage(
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
		textOf(fields.details) ??
		textOf(fields.error_description) ??
		textOf(fields.description);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const code = textOf(fields.code ?? fields.error_code)?.slice(0, 80);
	const diagnostics = [code && code !== reason && `(${code})`]
		.filter(Boolean)
		.join(' ')
		.slice(0, 240);
	const message = reason || statusText || 'request failed';
	const allowedLength = Math.max(0, 480 - diagnostics.length);
	const suffix = diagnostics ? ` ${diagnostics}` : '';
	const clipped =
		message.length > allowedLength
			? `${message.slice(0, allowedLength)}...`
			: message;
	const text = `KoboToolbox ${status}: ${clipped}${suffix}`;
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
	/(?:^|_)(?:pass|password|secret|token|credential|otp|phone|email|key)(?:_|$)/i;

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
		typeof node.$ref === 'string'
			? kobotoolboxDefinitions[node.$ref]
			: undefined;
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
	const operation = kobotoolboxOperations.find(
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
		if (
			/[\p{L}\p{N}]/u.test(text) &&
			text.length >= (secret ? 1 : 2) &&
			!found.has(text)
		) {
			found.set(text, wholeWord || text.length < WHOLE_WORD_BELOW);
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
			!secret &&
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
		if (value instanceof Uint8Array || value instanceof ArrayBuffer) return;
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
				scrubSent(child, sent, depth + 1),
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
 * `<base>/datasets/abc/metadata?limit=5` → `<base>/datasets/{datasetId}/metadata?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = KOBOTOOLBOX_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/datasets/abc/metadata?query=…` → `https://…/datasets/abc/metadata?[REDACTED]`. */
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
