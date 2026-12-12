import { AuthMissingError } from 'corsair/core';
import type { RateLimitConfig } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { gemDefinitions, gemOperations } from './endpoints/manifest';

/**
 * Gem's HTTP API (https://api.gem.com/). Authenticated routes send the account key in X-API-Key.
 */
export const GEM_API_BASE = 'https://api.gem.com';

export const GEM_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const GEM_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type GemCallContext = {
	key: string;
	tenantId?: string;
	options: { baseUrl?: string };
	keys?: { get_api_origin?: () => Promise<string | null> };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeGemPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Gem path value');
	}
	return encodeURIComponent(value);
}

export type GemHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type GemRequest = {
	method: GemHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value or a multipart form. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	public?: boolean;
	timeoutMs?: number;
};

/** The API base: the plugin's `baseUrl` option (a proxy), else Gem's own. */
export function baseUrlOf(ctx: GemCallContext, stored?: string): string {
	const configured =
		stored?.trim() ||
		((ctx.tenantId ?? 'default') === 'default'
			? ctx.options.baseUrl?.trim()
			: undefined);
	if (!configured) return GEM_API_BASE;
	let url: URL;
	try {
		url = new URL(configured);
	} catch {
		throw new Error('Gem baseUrl must be a valid HTTP or HTTPS URL');
	}
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'Gem baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	if (
		url.username ||
		url.password ||
		url.href.includes('?') ||
		url.href.includes('#')
	) {
		throw new Error(
			'Gem baseUrl cannot include credentials, a query or a fragment',
		);
	}
	return configured.replace(/\/+$/, '');
}

export const GEM_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

function appendQuery(
	params: URLSearchParams,
	key: string,
	value: unknown,
): void {
	if (value === null || value === undefined) return;
	if (Array.isArray(value)) {
		for (const item of value) appendQuery(params, key, item);
	} else if (typeof value === 'object') {
		for (const [part, item] of Object.entries(value))
			appendQuery(params, `${key}[${part}]`, item);
	} else {
		params.append(key, String(value));
	}
}

function retryDelay(header: string | null): number | undefined {
	if (!header) return undefined;
	if (/^\d+$/.test(header)) return Number(header) * 1_000;
	const time = Date.parse(header);
	return Number.isFinite(time) ? Math.max(0, time - Date.now()) : undefined;
}

type GemResponse = { body: unknown; status: number; headers: Headers };

/** Retain the response headers alongside the body for Gem's page metadata. */
export async function makeGemRequest(
	ctx: GemCallContext,
	options: GemRequest,
): Promise<GemResponse> {
	const key = ctx.key.trim();
	if (!key && !options.public) throw new AuthMissingError('gem', 'api_key');
	if (!options.public && !/^[!-~]+$/.test(key)) {
		throw new Error(
			'Gem API key contains characters invalid in an HTTP header',
		);
	}
	const base = baseUrlOf(
		ctx,
		await tryGetStoredKey(() => ctx.keys?.get_api_origin?.()),
	);
	const path = options.path.replace(/\{(\w+)\}/g, (_, key: string) =>
		encodeGemPathValue(options.pathParameters?.[key] ?? ''),
	);
	const url = new URL(base + path);
	for (const [key, value] of Object.entries(options.query ?? {}))
		appendQuery(url.searchParams, key, value);

	const headers = new Headers({
		Accept: 'application/json',
		...options.headers,
	});
	if (!options.public) headers.set('X-API-Key', key);
	let body: string | FormData | undefined;
	if (options.body instanceof FormData) {
		body = options.body;
	} else if (options.body !== undefined) {
		headers.set('Content-Type', 'application/json');
		body = JSON.stringify(options.body);
	}

	return withCappedRateLimitWaits(async () => {
		let response: Response;
		let raw: string;
		const signal = AbortSignal.timeout(
			options.timeoutMs ?? GEM_DEFAULT_TIMEOUT_MS,
		);
		try {
			response = await fetch(url.href, {
				method: options.method,
				headers,
				body,
				redirect: 'error',
				signal,
			});
			raw = await response.text();
		} catch {
			throw new Error(
				signal.aborted ? 'Gem request timed out' : 'Could not reach Gem',
			);
		}

		let payload: unknown;
		if (raw.trim()) {
			try {
				payload = JSON.parse(raw);
			} catch {
				payload = raw;
			}
		}
		if (response.ok)
			return {
				body: payload,
				status: response.status,
				headers: response.headers,
			};

		const error = new ApiError(
			{
				method: options.method,
				url: options.path,
				path: options.pathParameters,
				query: options.query,
				headers: options.headers,
				body: options.body,
			},
			{
				url: options.path,
				status: response.status,
				ok: false,
				statusText: response.statusText,
				body: payload,
			},
			`Gem HTTP ${response.status}`,
			{ retryAfter: retryDelay(response.headers.get('Retry-After')) },
		);
		throw withoutRequestData(error, key, base);
	}, GEM_RATE_LIMIT_CONFIG);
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
	let totalDelay = 0;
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
			totalDelay += wait;
			if (totalDelay > MAX_RATE_LIMIT_WAIT_MS) throw error;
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
 * Core keeps the sent body on `ApiError.request`. Gem requests can include customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Gem quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Gem's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = GEM_API_BASE,
): ApiError {
	const sent = sentStrings(error.request).sort(
		(a, b) => b.text.length - a.text.length,
	);
	const body = scrubContacts(
		scrubSent(withoutEchoedValues(error.body), sent, key),
	);
	// A proxy can send its own reason phrase: it is scrubbed like the body.
	const scrubbedStatus = scrubContacts(scrubSent(error.statusText, sent, key));
	const statusText = typeof scrubbedStatus === 'string' ? scrubbedStatus : '';
	const message = gemErrorMessage(error.status, statusText, body);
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
				const path = entry.loc ?? entry.path;
				const where = Array.isArray(path)
					? path.every(
							(part) => typeof part === 'string' || typeof part === 'number',
						)
						? path.filter((part) => part !== 'body').join('.')
						: undefined
					: typeof path === 'string'
						? path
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
 * The reason in a Gem error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function gemErrorMessage(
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
	const rawCode = fields.code ?? fields.error_code;
	const code = (
		typeof rawCode === 'number' ? String(rawCode) : textOf(rawCode)
	)?.slice(0, 80);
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
	const text = `Gem ${status}: ${clipped}${suffix}`;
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
		typeof node.$ref === 'string' ? gemDefinitions[node.$ref] : undefined;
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
	const operation = gemOperations.find(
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
			text.length >= (secret ? 1 : 3) &&
			(secret || /[\p{L}\p{N}]/u.test(text)) &&
			!found.has(text)
		) {
			found.set(text, wholeWord || text.length < WHOLE_WORD_BELOW);
		}
	};

	// Schema documents have a vocabulary of their own. Only their free-text
	// annotations and examples can echo caller data.
	const visitSchema = (value: unknown, depth: number) => {
		if (depth > 64) return;
		if (Array.isArray(value)) {
			for (const item of value) visitSchema(item, depth + 1);
			return;
		}
		const fields = recordOf(value);
		if (!fields) return;
		for (const [keyword, child] of Object.entries(fields)) {
			if (
				[
					'title',
					'description',
					'enum',
					'const',
					'examples',
					'default',
					'$id',
					'$ref',
					'$comment',
				].includes(keyword)
			) {
				visit(child, [], depth + 1, false);
			} else if (
				[
					'properties',
					'patternProperties',
					'$defs',
					'definitions',
					'dependentSchemas',
				].includes(keyword)
			) {
				for (const [name, schema] of Object.entries(recordOf(child) ?? {})) {
					visitSchema(schema, depth + 1);
				}
			} else {
				visitSchema(child, depth + 1);
			}
		}
	};

	const visit = (
		value: unknown,
		nodes: WireSchema[],
		depth: number,
		secret: boolean,
		callerMap = false,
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
			for (const item of value)
				visit(item, items, depth + 1, secret, callerMap);
			return;
		}
		if (typeof FormData !== 'undefined' && value instanceof FormData) {
			// Multipart text and uploaded filenames can be echoed. Do not read file bytes.
			value.forEach((entry, key) => {
				const child = nodes.flatMap((node) =>
					schemaVariants(recordOf(node.properties)?.[key]),
				);
				const secretField = secret || SECRET_KEY.test(key);
				visit(
					typeof entry === 'string' ? entry : entry.name,
					child,
					depth + 1,
					secretField,
				);
				if (typeof entry === 'string' && /^\s*[{\[]/.test(entry)) {
					try {
						visit(JSON.parse(entry), child, depth + 1, secretField);
					} catch {
						// A plain text field beginning with a brace is valid multipart input.
					}
				}
			});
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
			if (callerMap) add(key, false, true);
			if (
				[
					'schema',
					'json_schema',
					'input_schema',
					'data_extraction_schema',
					'output_schema',
				].includes(key) &&
				matching.some((node) =>
					Object.hasOwn(recordOf(node.properties) ?? {}, key),
				)
			) {
				visitSchema(inner, depth + 1);
				continue;
			}

			const child = matching.flatMap((node) =>
				schemaVariants(
					recordOf(node.properties)?.[key] ?? node.additionalProperties,
				),
			);
			visit(inner, child, depth + 1, secret || SECRET_KEY.test(key), false);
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
	visit(request.formData, root, 0, false);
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
function scrubSent(
	value: unknown,
	sent: SentString[],
	key?: string,
	depth = 0,
): unknown {
	if (sent.length === 0 && !key) return value;
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (typeof value === 'string') {
		let text = value.slice(0, 16_384);
		const mark = key ? text.split(key) : [text];
		for (const item of sent) {
			if (!item.text) continue;
			for (let i = 0; i < mark.length; i++) {
				text = mark[i] ?? '';
				text = item.wholeWord
					? text.replace(
							new RegExp(
								`(?<![A-Za-z0-9])${escapeRegExp(item.text)}(?![A-Za-z0-9])`,
								'g',
							),
							REDACTED,
						)
					: text.split(item.text).join(REDACTED);
				mark[i] = text;
			}
		}
		return mark.join(REDACTED);
	}
	if (Array.isArray(value)) {
		return value.map((item) => scrubSent(item, sent, key, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		return Object.fromEntries(
			Object.entries(value).map(([field, child]) => [
				field,
				scrubSent(child, sent, key, depth + 1),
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
 * `<base>/ats/v0/applications/abc?limit=5` → `<base>/ats/v0/applications/{application_id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = GEM_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/ats/v0/applications/abc?query=…` → `https://…/ats/v0/applications/abc?[REDACTED]`. */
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
