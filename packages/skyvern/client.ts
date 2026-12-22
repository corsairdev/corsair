import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, RateLimitConfig } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { skyvernDefinitions, skyvernOperations } from './endpoints/manifest';

/**
 * Skyvern's HTTP API (https://www.skyvern.com/docs/api-reference). Every route takes the account's API key in
 * the `x-api-key` header.
 */
export const SKYVERN_API_BASE = 'https://api.skyvern.com';

export const SKYVERN_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const SKYVERN_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type SkyvernCallContext = {
	key: string;
	tenantId?: string;
	options: { baseUrl?: string };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeSkyvernPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Skyvern path value');
	}
	return encodeURIComponent(value);
}

export type SkyvernHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type SkyvernRequest = {
	method: SkyvernHttpMethod;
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
};

/** The API base: the plugin's `baseUrl` option (a proxy), else Skyvern's own. */
export function baseUrlOf(ctx: SkyvernCallContext): string {
	const configured =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.baseUrl?.trim()
			: undefined;
	if (!configured) return SKYVERN_API_BASE;
	const url = new URL(configured);
	if (
		url.username ||
		url.password ||
		url.href.includes('?') ||
		url.href.includes('#')
	) {
		throw new Error(
			'Skyvern baseUrl cannot include credentials, a query or a fragment',
		);
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'Skyvern baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	return configured.replace(/\/+$/, '');
}

/**
 * A 429 is retried three times by withCappedRateLimitWaits: after `Retry-After` in seconds when it is a minute or less, with a backoff of 1, 2 and 4 seconds when the header is missing; a longer `Retry-After` fails at once.
 */
export const SKYVERN_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

function appendQuery(url: URL, key: string, value: unknown): void {
	if (value === undefined || value === null) return;
	if (Array.isArray(value)) {
		for (const item of value) appendQuery(url, key, item);
	} else if (typeof value === 'object') {
		for (const [field, item] of Object.entries(value))
			appendQuery(url, `${key}[${field}]`, item);
	} else {
		url.searchParams.append(key, String(value));
	}
}

function retryAfterOf(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value)) return Number(value) * 1000;
	const delay = Date.parse(value) - Date.now();
	return Number.isFinite(delay) ? Math.max(0, delay) : undefined;
}

/** Skyvern’s custom API key header must never be forwarded across a redirect. */
async function requestWithoutRedirect(
	base: string,
	key: string,
	options: ApiRequestOptions,
	timeoutMs: number,
): Promise<unknown> {
	const path = options.url.replace(/\{(\w+)\}/g, (_match, field: string) =>
		encodeSkyvernPathValue(String(options.path?.[field] ?? '')),
	);
	const url = new URL(base + path);
	for (const [field, value] of Object.entries(options.query ?? {}))
		appendQuery(url, field, value);

	const headers = new Headers(options.headers);
	headers.set('x-api-key', key);
	headers.set(
		'Accept',
		options.responseType === 'binary' ? '*/*' : 'application/json',
	);
	const form = options.body instanceof FormData;
	if (options.body !== undefined && !form)
		headers.set('Content-Type', 'application/json');

	const response = await fetch(url.toString(), {
		method: options.method,
		headers,
		body: form ? options.body : JSON.stringify(options.body),
		redirect: 'manual',
		signal: AbortSignal.timeout(timeoutMs),
	});
	if (response.ok && options.responseType === 'binary') {
		return {
			bytes: new Uint8Array(await response.arrayBuffer()),
			contentType: response.headers.get('content-type'),
		};
	}

	const text = await response.text();
	let body: unknown;
	try {
		body = JSON.parse(text);
	} catch {
		// A write that returned 2xx happened: its text goes back so the caller
		// is not invited to send it again (Y90). A read's text is refused.
		if (response.ok && options.method !== 'GET') return text;
		if (response.ok)
			throw new Error('Skyvern answered without a valid JSON body');
		body = text || undefined;
	}
	if (!response.ok) {
		throw new ApiError(
			options,
			{
				url: url.toString(),
				ok: false,
				status: response.status,
				statusText: response.statusText,
				body,
			},
			response.statusText || 'Skyvern request failed',
			{ retryAfter: retryAfterOf(response.headers.get('Retry-After')) },
		);
	}
	return body;
}

/** Send the request and retain HTTP status and retry metadata on provider errors. */
export async function makeSkyvernRequest(
	ctx: SkyvernCallContext,
	options: SkyvernRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('skyvern', 'api_key');
	}
	const base = baseUrlOf(ctx);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	try {
		const rateLimit = SKYVERN_RATE_LIMIT_CONFIG;
		return await withCappedRateLimitWaits(
			() =>
				requestWithoutRedirect(
					base,
					ctx.key,
					requestOptions,
					SKYVERN_DEFAULT_TIMEOUT_MS,
				),
			rateLimit,
		);
	} catch (error) {
		if (error instanceof ApiError) {
			throw withoutRequestData(error, ctx.key, base);
		}
		throw error;
	}
}

/** The longest Retry-After this client waits out; a longer one fails at once. */
export const MAX_RATE_LIMIT_WAIT_MS = 60_000;

/**
 * Runs `send` (one fetch attempt) and retries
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
				domain[0].toLowerCase() === 'skyvern.com' &&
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
 * Core keeps the sent body on `ApiError.request`. Skyvern requests can include customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Skyvern quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Skyvern's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = SKYVERN_API_BASE,
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const length =
		diagnosticsSize(error.body) + diagnosticsSize(error.statusText);
	const patterns = sent.reduce((sum, item) => sum + item.text.length + 1, 1);
	const withinBudget = length <= 32_768 && patterns * length <= 4_000_000;
	const body = withinBudget
		? scrubContacts(scrubSent(withoutEchoedValues(error.body), sent))
		: REDACTED;
	// A proxy can send its own reason phrase: it is scrubbed like the body.
	const scrubbedStatus = withinBudget
		? scrubContacts(scrubSent(error.statusText, sent))
		: REDACTED;
	const statusText = typeof scrubbedStatus === 'string' ? scrubbedStatus : '';
	const message = skyvernErrorMessage(error.status, statusText, body);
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
									(typeof part === 'string' && part !== 'body') ||
									typeof part === 'number',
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
 * The reason in a Skyvern error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function skyvernErrorMessage(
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
		textOf(fields.error_description) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details) ??
		textOf(fields.description);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const code = textOf(
		fields.error_code ?? (fields.error_description ? fields.error : undefined),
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
	const text = `Skyvern ${status}: ${clipped}${suffix}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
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
		['model', 'models', 'search_key'].includes(field) &&
		schema.some((node) => node.type === 'string')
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
		typeof node.$ref === 'string' ? skyvernDefinitions[node.$ref] : undefined;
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
	const operation = skyvernOperations.find(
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
			LETTER_OR_DIGIT.test(text) &&
			text.length >= (secret ? 1 : 3) &&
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
			if (['enum', 'const', '$ref', '$id'].includes(keyword)) continue;
			if (['title', 'description', 'examples', 'default'].includes(keyword)) {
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
				for (const schema of Object.values(recordOf(child) ?? {})) {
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
		for (const [key, inner] of Object.entries(fields)) {
			if (
				!secret &&
				isDiagnosticControl(
					key,
					nodes.flatMap((node) =>
						schemaVariants(recordOf(node.properties)?.[key]),
					),
				)
			)
				continue;
			if (callerMap) add(key, false, true);
			if (
				[
					'schema',
					'json_schema',
					'input_schema',
					'data_extraction_schema',
					'output_schema',
				].includes(key) &&
				nodes.some((node) =>
					Object.hasOwn(recordOf(node.properties) ?? {}, key),
				)
			) {
				visitSchema(inner, depth + 1);
				continue;
			}

			const child = nodes.flatMap((node) =>
				schemaVariants(
					recordOf(node.properties)?.[key] ?? node.additionalProperties,
				),
			);
			visit(
				inner,
				child,
				depth + 1,
				secret || isSensitiveEchoField(key),
				false,
			);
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

function diagnosticsSize(
	value: unknown,
	remaining = 32_768,
	depth = 0,
): number {
	if (depth > MAX_ERROR_DEPTH) return 1;
	if (typeof value === 'string') return value.length + 1;
	if (value === null || typeof value !== 'object') return 1;
	let used = 1;
	for (const [key, child] of Object.entries(value)) {
		used += key.length + 1;
		if (used > remaining) return 32_769;
		used += diagnosticsSize(child, remaining - used, depth + 1);
		if (used > remaining) return 32_769;
	}
	return used;
}

/** A sent value with no letter or digit (`' '`, `-`, `""`) would match all over a message (Y106). */
const LETTER_OR_DIGIT = /[\p{L}\p{N}]/u;

/** Skyvern's own domain: its support mailboxes and hosts survive the scrub (Y97/Y117). */
const VENDOR_DOMAIN = /skyvern\.com/gi;

type Span = [number, number];

/**
 * Skyvern's support mailboxes and hosts in a message (`support@skyvern.com`,
 * `skyvern.com`, `docs.skyvern.com`), each with both edges anchored, so
 * `bob@notskyvern.com` and `skyvern.com.evil.net` are not Skyvern's.
 * Scanned without a regex over the host so a long message stays linear.
 */
function vendorSpans(text: string): Span[] {
	const spans: Span[] = [];
	for (const match of text.matchAll(VENDOR_DOMAIN)) {
		const at = match.index ?? 0;
		const end = at + match[0].length;
		const after = text.charAt(end);
		if (
			/[\w-]/.test(after) ||
			(after === '.' && /[A-Za-z0-9]/.test(text.charAt(end + 1)))
		)
			continue;
		let start = at;
		while (text.charAt(start - 1) === '.') {
			let label = start - 1;
			while (label > 0 && /[A-Za-z0-9-]/.test(text.charAt(label - 1))) label--;
			if (label === start - 1) break;
			start = label;
		}
		const before = text.charAt(start - 1);
		if (before === '@') {
			let local = start - 1;
			while (local > 0 && /[\w.%+-]/.test(text.charAt(local - 1))) local--;
			if (
				start === at &&
				/^(?:support|help|contact)$/i.test(text.slice(local, start - 1))
			)
				spans.push([local, end]);
			continue;
		}
		if (!/[\w.%+-]/.test(before)) spans.push([start, end]);
	}
	return spans;
}

/**
 * Each hit becomes [REDACTED] except the parts inside a kept span: a sent
 * value that contains Skyvern's address loses everything but that address.
 */
function redactSpans(text: string, hits: Span[], kept: Span[]): string {
	const merged: Span[] = [];
	for (const [start, end] of hits.sort((a, b) => a[0] - b[0])) {
		const last = merged.at(-1);
		if (last && start <= last[1]) last[1] = Math.max(last[1], end);
		else merged.push([start, end]);
	}
	let out = '';
	let done = 0;
	for (const [start, end] of merged) {
		const pieces: Span[] = [];
		let from = start;
		for (const [keepStart, keepEnd] of kept) {
			if (keepEnd <= from || keepStart >= end) continue;
			if (keepStart > from) pieces.push([from, keepStart]);
			from = Math.max(from, keepEnd);
		}
		if (from < end) pieces.push([from, end]);
		for (let [pieceStart, pieceEnd] of pieces) {
			while (pieceStart < pieceEnd && /\s/.test(text.charAt(pieceStart)))
				pieceStart++;
			while (pieceEnd > pieceStart && /\s/.test(text.charAt(pieceEnd - 1)))
				pieceEnd--;
			if (!LETTER_OR_DIGIT.test(text.slice(pieceStart, pieceEnd))) continue;
			out += `${text.slice(done, pieceStart)}${REDACTED}`;
			done = pieceEnd;
		}
	}
	return out + text.slice(done);
}

/** Every sent string in a message becomes [REDACTED], all found in the original text. */
function scrubSentText(text: string, sent: SentString[]): string {
	const hits: Span[] = [];
	for (const item of sent) {
		if (!LETTER_OR_DIGIT.test(item.text)) continue;
		if (item.wholeWord) {
			const word = new RegExp(
				`(?<![A-Za-z0-9])${escapeRegExp(item.text)}(?![A-Za-z0-9])`,
				'g',
			);
			for (const match of text.matchAll(word))
				hits.push([match.index ?? 0, (match.index ?? 0) + match[0].length]);
		} else {
			for (
				let at = text.indexOf(item.text);
				at !== -1;
				at = text.indexOf(item.text, at + item.text.length)
			)
				hits.push([at, at + item.text.length]);
		}
	}
	return redactSpans(text, hits, vendorSpans(text));
}

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Replaces every sent string inside an error body with [REDACTED]. */
// `unknown` because the error body is untrusted provider JSON.
function scrubSent(value: unknown, sent: SentString[], depth = 0): unknown {
	if (sent.length === 0) return value;
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (typeof value === 'string') return scrubSentText(value, sent);
	if (Array.isArray(value)) {
		return value.map((item) => scrubSent(item, sent, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		const result: Record<string, unknown> = Object.create(null);
		let renamed = 0;
		const structuralFields = new Set([
			'detail',
			'loc',
			'type',
			'path',
			'message',
			'msg',
			'error',
			'code',
			'status',
		]);
		for (const [field, child] of Object.entries(value)) {
			const safeField =
				structuralFields.has(field) ||
				scrubSent(field, sent, depth + 1) === field
					? field
					: replacementKey(result, value, () => renamed++);
			result[safeField] = scrubSent(child, sent, depth + 1);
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
 * `<base>/v1/agents/abc/runs?limit=5` → `<base>/v1/agents/{workflow_id}/runs?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = SKYVERN_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/v1/agents/abc/runs?query=…` → `https://…/v1/agents/abc/runs?[REDACTED]`. */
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
