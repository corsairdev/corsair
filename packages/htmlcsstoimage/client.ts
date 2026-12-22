import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import {
	htmlcsstoimageDefinitions,
	htmlcsstoimageOperations,
} from './endpoints/manifest';

/**
 * HtmlCssToImage's HTTP API (https://docs.htmlcsstoimage.com/getting-started/using-the-api/). Every route takes the account's API key in
 * the `Authorization` header.
 */
export const HTMLCSSTOIMAGE_API_BASE = 'https://hcti.io';

export const HTMLCSSTOIMAGE_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const HTMLCSSTOIMAGE_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type HtmlCssToImageCallContext = {
	key: string;
	tenantId?: string;
	options: { baseUrl?: string };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeHtmlCssToImagePathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid HtmlCssToImage path value');
	}
	return encodeURIComponent(value);
}

export type HtmlCssToImageHttpMethod =
	| 'GET'
	| 'POST'
	| 'PUT'
	| 'PATCH'
	| 'DELETE';

export type HtmlCssToImageRequest = {
	method: HtmlCssToImageHttpMethod;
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
	responseType?: 'binary';
	timeoutMs?: number;
	metered?: boolean;
	publicRender?: boolean;
};

/** The API base: the plugin's `baseUrl` option (a proxy), else HtmlCssToImage's own. */
export function baseUrlOf(ctx: HtmlCssToImageCallContext): string {
	const configured =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.baseUrl?.trim()
			: undefined;
	if (!configured) return HTMLCSSTOIMAGE_API_BASE;
	const url = new URL(configured);
	if (
		url.username ||
		url.password ||
		url.href.includes('?') ||
		url.href.includes('#')
	) {
		throw new Error(
			'HtmlCssToImage baseUrl cannot include credentials, a query or a fragment',
		);
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'HtmlCssToImage baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	return configured.replace(/\/+$/, '');
}

function configFor(base: string, key: string, timeoutMs?: number) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeHtmlCssToImagePathValue,
		TIMEOUT: Math.ceil(timeoutMs ?? HTMLCSSTOIMAGE_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Basic ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * A 429 is retried three times by withCappedRateLimitWaits: after `Retry-After` in seconds when it is a minute or less, with a 60-second delay when the header is missing; a longer `Retry-After` fails at once.
 */
export const HTMLCSSTOIMAGE_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 60_000,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'Retry-After' },
};

function mediaTypeFor(options: HtmlCssToImageRequest): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	if (typeof FormData !== 'undefined' && body instanceof FormData) {
		return undefined;
	}
	return 'application/json';
}

/**
 * Sends one HtmlCssToImage call through core's transport (a 429 is retried by
 * withCappedRateLimitWaits) and raises `ApiError` with the status.
 */
export async function makeHtmlCssToImageRequest(
	ctx: HtmlCssToImageCallContext,
	options: HtmlCssToImageRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('htmlcsstoimage', 'api_key');
	}
	const base = baseUrlOf(ctx);
	const config = configFor(base, ctx.key, options.timeoutMs);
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
		if (options.metered && options.responseType !== 'binary') {
			return await requestWithCredits(config, requestOptions);
		}
		if (options.publicRender || options.metered) {
			return await request<unknown>(
				options.publicRender
					? { ...config, HEADERS: { Accept: '*/*' } }
					: config,
				requestOptions,
				{
					rateLimitConfig: {
						...HTMLCSSTOIMAGE_RATE_LIMIT_CONFIG,
						maxRetries: 0,
					},
				},
			);
		}
		const rateLimit = HTMLCSSTOIMAGE_RATE_LIMIT_CONFIG;
		return await withCappedRateLimitWaits(
			() =>
				request<unknown>(config, requestOptions, {
					rateLimitConfig: { ...rateLimit, maxRetries: 0 },
				}),
			rateLimit,
		);
	} catch (error) {
		if (error instanceof ApiError) {
			throw withoutRequestData(error, ctx.key, base);
		}
		throw error;
	}
}

/**
 * Core returns either a body or one named header. Render creation needs both,
 * and quota rejections must return immediately.
 */
async function requestWithCredits(
	config: ReturnType<typeof configFor>,
	options: ApiRequestOptions,
): Promise<unknown> {
	const path = options.url.replace(/\{(\w+)\}/g, (_match, field: string) =>
		encodeHtmlCssToImagePathValue(String(options.path?.[field] ?? '')),
	);
	const url = new URL(config.BASE + path);
	for (const [field, value] of Object.entries(options.query ?? {})) {
		if (value !== undefined) url.searchParams.set(field, String(value));
	}
	const response = await fetch(url.toString(), {
		method: options.method,
		headers: {
			...config.HEADERS,
			...options.headers,
			...(options.body === undefined
				? {}
				: { 'Content-Type': 'application/json' }),
		},
		body: options.body === undefined ? undefined : JSON.stringify(options.body),
		signal: AbortSignal.timeout(config.TIMEOUT),
		redirect: 'error',
	});
	const value: unknown = await response.json().catch(() => undefined);
	if (!response.ok) {
		const header = response.headers.get('Retry-After');
		const delay =
			header && /^\d+$/.test(header) ? Number(header) * 1000 : undefined;
		throw new ApiError(
			options,
			{
				url: url.toString(),
				ok: false,
				status: response.status,
				statusText: response.statusText,
				body: value,
			},
			response.statusText || 'HTML/CSS to Image request failed',
			{ retryAfter: delay },
		);
	}
	if (!value || typeof value !== 'object' || Array.isArray(value)) {
		throw new Error('HTML/CSS to Image returned a malformed render response');
	}
	const usage = Object.fromEntries(
		[
			['creditsConsumed', 'x-renders-consumed'],
			['creditsUsed', 'x-renders-used'],
			['creditsAllowed', 'x-renders-allowed'],
		].flatMap(([name, header]) => {
			const entry = response.headers.get(header!);
			if (
				entry === null ||
				!/^\d+$/.test(entry) ||
				!Number.isSafeInteger(Number(entry))
			)
				return [];
			return [[name, Number(entry)]];
		}),
	);
	return { ...value, ...usage };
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
	let remainingWait = MAX_RATE_LIMIT_WAIT_MS;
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
			if (wait > remainingWait) throw error;
			remainingWait -= wait;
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
		if (
			domain &&
			!(
				domain[0].toLowerCase() === 'htmlcsstoimage.com' &&
				/^(support|help|contact)$/i.test(text.slice(start, at))
			)
		) {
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
 * Core keeps the sent body on `ApiError.request`. HTML/CSS to Image requests can include customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case HtmlCssToImage quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides HtmlCssToImage's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = HTMLCSSTOIMAGE_API_BASE,
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubContacts(scrubSent(withoutEchoedValues(error.body), sent));
	// A proxy can send its own reason phrase: it is scrubbed like the body.
	const scrubbedStatus = scrubContacts(scrubSent(error.statusText, sent));
	const statusText = typeof scrubbedStatus === 'string' ? scrubbedStatus : '';
	const message = htmlcsstoimageErrorMessage(error.status, statusText, body);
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
 * The reason in a HtmlCssToImage error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function htmlcsstoimageErrorMessage(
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
	const code = textOf(fields.code)?.slice(0, 48);
	const referenceId = textOf(fields.referenceId)?.slice(0, 64);
	const diagnostics = [
		code && code !== reason && `(${code})`,
		textOf(fields.validationErrors)?.slice(0, 100),
		referenceId && `reference ID ${referenceId}`,
	]
		.filter(Boolean)
		.join(' ')
		.slice(0, 240);
	const message = reason || statusText || 'request failed';
	const prefix = `HtmlCssToImage ${status}: `;
	const suffix = diagnostics ? ` ${diagnostics}` : '';
	const allowedLength = 500 - prefix.length - suffix.length;
	const clipped =
		message.length > allowedLength
			? `${message.slice(0, allowedLength - 3)}...`
			: message;
	return `${prefix}${clipped}${suffix}`;
}

/** Strings shorter than this are matched as whole words only... */
const WHOLE_WORD_BELOW = 6;
/**
 * ...and one-character strings are left alone, unless they sit under a key
 * like these (a password, a token, a code, a phone number), where every
 * length counts.
 */
function isSensitiveEchoField(field: string): boolean {
	const name = field
		.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
		.replace(/[- ]/g, '_')
		.toLowerCase();
	return /(?:^|_)(?:password|passphrase|passcode|secret|token|api_key|access_key|secret_key|private_key|idempotency_key|credential|credentials|otp|pin|signature|authorization|cookie|email|phone|id|uuid|otp_code|verification_code|phone_number|account_number|routing_number|ssn)$/.test(
		name,
	);
}

function isDiagnosticControl(field: string, schema: WireSchema[]): boolean {
	return (
		[
			'model',
			'models',
			'model_id',
			'modelId',
			'field',
			'field_name',
			'operator',
		].includes(field) && schema.some((node) => node.type === 'string')
	);
}

function declaredWireValue(value: unknown, schema: WireSchema[]): boolean {
	const scalar =
		typeof value === 'string' ||
		typeof value === 'boolean' ||
		typeof value === 'number';
	if (!scalar) return false;
	return schema.some((node) =>
		[node.const, ...(Array.isArray(node.enum) ? node.enum : [])].some(
			(choice) =>
				choice != null &&
				(typeof choice === 'string' ||
					typeof choice === 'number' ||
					typeof choice === 'boolean') &&
				String(choice) === String(value),
		),
	);
}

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
			? htmlcsstoimageDefinitions[node.$ref]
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
	const operation = htmlcsstoimageOperations.find(
		(item) => item.method === request.method && item.path === request.url,
	);
	const inputFields = recordOf(operation?.input.properties) ?? {};
	const wireFields = inputFields;
	const add = (text: string, secret: boolean, wholeWord = false) => {
		if (
			text.length > 0 &&
			text.length >= (secret ? 1 : 3) &&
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
		if (typeof FormData !== 'undefined' && value instanceof FormData) {
			// Multipart text and uploaded filenames can be echoed. Do not read file bytes.
			value.forEach((entry, key) => {
				const child = nodes.flatMap((node) =>
					schemaVariants(recordOf(node.properties)?.[key]),
				);
				if (isDiagnosticControl(key, child) || declaredWireValue(entry, child))
					return;
				const secretField = secret || isSensitiveEchoField(key);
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
			if (
				!secret &&
				isDiagnosticControl(
					key,
					matching.flatMap((node) =>
						schemaVariants(recordOf(node.properties)?.[key]),
					),
				)
			)
				continue;

			const child = matching.flatMap((node) =>
				schemaVariants(
					recordOf(node.properties)?.[key] ?? node.additionalProperties,
				),
			);
			visit(inner, child, depth + 1, secret || isSensitiveEchoField(key));
		}
	};

	const root = [{ properties: wireFields }];
	visit(request.body, root, 0, false);
	visit(request.formData, root, 0, false);
	for (const [header, value] of Object.entries(request.headers ?? {})) {
		const field = Object.keys(wireFields).find(
			(key) => key.toLowerCase() === header.toLowerCase(),
		);
		const schema = schemaVariants(
			field === undefined ? undefined : wireFields[field],
		);
		if (
			!isDiagnosticControl(field ?? header, schema) &&
			!declaredWireValue(value, schema)
		) {
			visit(value, schema, 0, isSensitiveEchoField(header));
		}
	}
	visit(request.query, root, 0, false);
	for (const [key, value] of Object.entries(request.path ?? {})) {
		const schema = schemaVariants(wireFields[key]);
		if (
			!isDiagnosticControl(key, schema) &&
			!declaredWireValue(value, schema)
		) {
			visit(value, schema, 0, isSensitiveEchoField(key));
		}
	}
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
			if (!item.text) continue;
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
				field === 'loc' || field === 'type'
					? child
					: scrubSent(child, sent, depth + 1),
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
 * `<base>/v1/api-keys/abc?limit=5` → `<base>/v1/api-keys/{id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = HTMLCSSTOIMAGE_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/v1/api-keys/abc?query=…` → `https://…/v1/api-keys/abc?[REDACTED]`. */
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
