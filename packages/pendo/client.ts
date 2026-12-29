import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, RateLimitConfig } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { pendoDefinitions, pendoOperations } from './endpoints/manifest';
import type { PendoContext } from './index';

// The binder copies this request-local snapshot to the context passed to hooks.
export const pendoBoundKeyMatches = Symbol('pendoBoundKeyMatches');
export type PendoBoundKeySnapshot = {
	[pendoBoundKeyMatches]?: (current: string | undefined) => boolean;
};

import { maskPendoOutput } from './privacy';

export const PENDO_DEFAULT_TIMEOUT_MS = 60_000;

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

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodePendoPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Pendo path value');
	}
	return encodeURIComponent(value);
}

export type PendoHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type PendoRequest = {
	method: PendoHttpMethod;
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
	responseType?: 'binary' | 'text';
	/** Documented fallback when a binary response has no Content-Type header. */
	defaultFileType?: string;
	/** Pendo's XLIFF import accepts unwrapped XML. */
	xml?: boolean;
	timeoutMs?: number;
};

export const PENDO_API_BASE = 'https://app.pendo.io';

const dataOrigins: Readonly<Record<string, string>> = {
	'app.pendo.io': 'https://data.pendo.io',
	'app.eu.pendo.io': 'https://data.eu.pendo.io',
	'us1.app.pendo.io': 'https://us1.data.pendo.io',
	'app.jpn.pendo.io': 'https://data.jpn.pendo.io',
	'app.au.pendo.io': 'https://data.au.pendo.io',
};

export function validatePendoOrigin(value: string): string {
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		throw new Error('Invalid Pendo API origin');
	}
	if (
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.port ||
		url.pathname !== '/' ||
		url.search ||
		url.hash ||
		!Object.hasOwn(dataOrigins, url.hostname)
	) {
		throw new Error('Use a documented Pendo HTTPS API origin without a path');
	}
	return url.origin;
}

function isDefault(ctx: PendoContext): boolean {
	return (ctx.tenantId ?? 'default') === 'default';
}

async function requestCredentials(ctx: PendoContext, ingestion: boolean) {
	const [storedKey, storedOrigin] = ctx.keys
		? await Promise.all([
				tryGetStoredKey(() =>
					ingestion
						? ctx.keys?.get_track_event_secret?.()
						: ctx.keys?.get_api_key?.(),
				),
				tryGetStoredKey(() => ctx.keys?.get_api_origin?.()),
			])
		: [undefined, undefined];
	const selectedKey =
		storedKey || (isDefault(ctx) ? ctx.options.key : undefined);
	const matchesBoundKey = ctx[pendoBoundKeyMatches];
	if (
		(ctx.keys || ctx.database) &&
		!ingestion &&
		!(matchesBoundKey?.(selectedKey) ?? selectedKey === ctx.key)
	) {
		throw new Error(
			'The Pendo account credential changed during request setup',
		);
	}
	const optionKey = isDefault(ctx) ? ctx.options.trackEventSecret : undefined;
	const optionOrigin = isDefault(ctx) ? ctx.options.apiOrigin : undefined;
	const key = ingestion ? (storedKey ?? optionKey) : ctx.key;
	const origin = storedOrigin ?? optionOrigin;
	return { key, apiOrigin: validatePendoOrigin(origin ?? PENDO_API_BASE) };
}

/**
 * A 429 is retried three times by withCappedRateLimitWaits: after `Retry-After` in seconds when it is a minute or less, with a backoff of 1, 2 and 4 seconds when the header is missing; a longer `Retry-After` fails at once.
 */
export const PENDO_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

type PendoResponse = {
	status: number;
	body: unknown;
};

function readRetryAfter(response: Response): number | undefined {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const milliseconds = /^\d+$/.test(header)
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(milliseconds) ? Math.max(0, milliseconds) : undefined;
}

export async function makePendoRequest(
	ctx: PendoContext,
	options: PendoRequest,
): Promise<PendoResponse> {
	const ingestion =
		options.path === '/data/track' || options.path === '/data/agentic';
	const { key, apiOrigin } = await requestCredentials(ctx, ingestion);
	if (!key) {
		if (ingestion)
			throw new Error(
				'Configure the Pendo Track Event Shared Secret for this account',
			);
		throw new AuthMissingError('pendo', 'api_key');
	}
	const base = ingestion ? dataOrigins[new URL(apiOrigin).hostname] : apiOrigin;
	if (!base) throw new Error('Invalid Pendo ingestion region');
	const path = options.path.replace(/\{(\w+)\}/g, (_, name: string) =>
		encodePendoPathValue(options.pathParameters?.[name] ?? ''),
	);
	const url = new URL(base + path);
	for (const [name, value] of Object.entries(options.query ?? {})) {
		if (value == null) continue;
		for (const part of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(part));
	}
	const headers = new Headers({
		Accept:
			options.responseType === 'binary'
				? 'text/csv, application/xml, application/octet-stream'
				: options.responseType === 'text'
					? 'text/plain'
					: 'application/json',
		...options.headers,
		'x-pendo-integration-key': key,
	});
	const upload = options.xml
		? String(options.body)
		: options.body === undefined
			? undefined
			: JSON.stringify(options.body);
	if (upload !== undefined)
		headers.set(
			'Content-Type',
			options.xml ? 'application/xml; charset=UTF-8' : 'application/json',
		);
	const request: ApiRequestOptions = {
		url: options.path,
		method: options.method,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
	};
	const execute = async (): Promise<PendoResponse> => {
		const answer = await fetch(url.href, {
			method: options.method,
			headers,
			body: upload,
			signal: AbortSignal.timeout(
				options.timeoutMs ?? PENDO_DEFAULT_TIMEOUT_MS,
			),
			redirect: 'manual',
		});
		let body: unknown;
		if (answer.ok && options.responseType === 'text') {
			body = {
				text: await answer.text(),
				contentType: answer.headers.get('Content-Type'),
			};
		} else if (
			answer.ok &&
			options.responseType === 'binary' &&
			answer.body !== null
		) {
			const bytes = new Uint8Array(await answer.arrayBuffer());
			if (!bytes.length) return { status: answer.status, body: undefined };
			const contentType =
				answer.headers.get('Content-Type') ?? options.defaultFileType;
			const type = contentType?.split(';')[0]?.trim().toLowerCase();
			if (!type || type.includes('json') || type.includes('html')) {
				throw new Error('Pendo returned an unexpected document content type');
			}
			body = {
				bytes,
				contentType,
			};
		} else {
			try {
				const text = await answer.text();
				if (text.trim()) {
					try {
						body = JSON.parse(text);
					} catch {
						body = text;
					}
				}
			} catch (error) {
				if (!answer.ok || options.method === 'GET') throw error;
			}
		}
		if (answer.ok) {
			return {
				status: answer.status,
				body: ingestion ? maskPendoOutput(body, key) : body,
			};
		}
		throw withoutRequestData(
			new ApiError(
				request,
				{
					url: url.href,
					ok: false,
					status: answer.status,
					statusText: answer.statusText,
					body,
				},
				'Pendo API error',
				{ retryAfter: readRetryAfter(answer) },
			),
			key,
			base,
		);
	};
	return options.method === 'GET'
		? withCappedRateLimitWaits(execute, PENDO_RATE_LIMIT_CONFIG)
		: execute();
}

/** The longest Retry-After this client waits out; a longer one fails at once. */
export const MAX_RATE_LIMIT_WAIT_MS = 60_000;

/**
 * Runs one Pendo request and retries
 * a rate-limited answer up to `rateLimit.maxRetries` times: after
 * `Retry-After` when it is a minute or less, else with core's backoff when
 * there is none. A longer `Retry-After` (an hourly or daily window) fails at
 * once with `retryAfter` on the error, instead of holding the call that long.
 */
export async function withCappedRateLimitWaits<T>(
	send: () => Promise<T>,
	rateLimit: RateLimitConfig,
): Promise<T> {
	let remaining = MAX_RATE_LIMIT_WAIT_MS;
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
			if (wait > remaining) throw error;
			remaining -= wait;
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
const MAX_ERROR_ECHOES = 256;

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
				domain[0].toLowerCase() === 'pendo.io' &&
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
 * Core keeps the sent body on `ApiError.request`. Pendo requests can include customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Pendo quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Pendo's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base = '',
): ApiError {
	const requestEchoes = sentStrings(error.request);
	const identifiers = new Set<string>();
	const diagnostic =
		requestEchoes && withoutEchoedValues(error.body, identifiers);
	// Dropping diagnostics keeps work bounded without publishing an unchecked echo.
	const sent =
		requestEchoes && requestEchoes.length + identifiers.size <= MAX_ERROR_ECHOES
			? [
					...(key ? [{ text: key, wholeWord: false }] : []),
					...requestEchoes,
					...Array.from(identifiers, (text) => ({ text, wholeWord: true })),
				].sort((a, b) => b.text.length - a.text.length)
			: undefined;
	const body =
		sent && maskPendoOutput(scrubContacts(scrubSent(diagnostic, sent)), key);
	const scrubbedStatus =
		sent && scrubContacts(scrubSent(error.statusText, sent));
	const statusText = typeof scrubbedStatus === 'string' ? scrubbedStatus : '';
	const message = pendoErrorMessage(error.status, statusText, body);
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
				const text =
					textOf(entry.msg) ?? textOf(entry.message) ?? textOf(entry.detail);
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
 * The reason in a Pendo error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function pendoErrorMessage(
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
		textOf(fields.reason) ??
		textOf(fields.detail) ??
		textOf(fields.error_description) ??
		textOf(fields.message) ??
		textOf(fields.error) ??
		textOf(fields.reason) ??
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
	const diagnostics = [
		textOf(fields.request_id) && `request ID ${fields.request_id}`,
		textOf(fields.documentation_url),
		code && code !== reason && `(${code})`,
	]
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
	const text = `Pendo ${status}: ${clipped}${suffix}`;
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
		.replaceAll('-', '_');
	return /(?:^|_)(?:password|secret|token|api_key|credential|authorization|cookie|email|phone|id|otp|pin)$/i.test(
		name,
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
		typeof node.$ref === 'string' ? pendoDefinitions[node.$ref] : undefined;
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

function sentStrings(request: ApiError['request']): SentString[] | undefined {
	const found = new Map<string, boolean>();
	const operation = pendoOperations.find(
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
			if (['enum', 'const', '$id', '$ref'].includes(keyword)) continue;
			if (
				['title', 'description', 'examples', 'default', '$comment'].includes(
					keyword,
				)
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
		if (
			depth > 64 ||
			found.size > MAX_ERROR_ECHOES ||
			value === undefined ||
			value === null
		)
			return;
		if (
			nodes.some(
				(node) =>
					node.const === value ||
					(Array.isArray(node.enum) &&
						node.enum.some((entry) => String(entry) === String(value))),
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
			for (const item of value) {
				visit(item, items, depth + 1, secret, callerMap);
				if (found.size > MAX_ERROR_ECHOES) break;
			}
			return;
		}
		if (typeof FormData !== 'undefined' && value instanceof FormData) {
			// Multipart text and uploaded filenames can be echoed. Do not read file bytes.
			value.forEach((entry, key) => {
				const child = nodes.flatMap((node) =>
					schemaVariants(recordOf(node.properties)?.[key]),
				);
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

	visit(request.query, root, 0, false);
	visit(request.path, root, 0, true);
	return found.size > MAX_ERROR_ECHOES
		? undefined
		: [...found].map(([text, wholeWord]) => ({ text, wholeWord }));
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
 * `<base>/api/admin/idp-groups/abc?limit=5` → `<base>/api/admin/idp-groups/{idp_group_id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base = '',
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/api/admin/idp-groups/abc?query=…` → `https://…/api/admin/idp-groups/abc?[REDACTED]`. */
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
function withoutEchoedValues(
	body: unknown,
	identifiers: Set<string>,
	depth = 0,
): unknown {
	if (typeof body !== 'object' || body === null) return body;
	if (depth > MAX_ERROR_DEPTH || identifiers.size > MAX_ERROR_ECHOES)
		return REDACTED;
	if (Array.isArray(body)) {
		return body.map((item) =>
			withoutEchoedValues(item, identifiers, depth + 1),
		);
	}
	// `unknown` because each field keeps its own type.
	const result: Record<string, unknown> = {};
	for (const [key, value] of Object.entries(body)) {
		if (ECHO_KEYS.has(key)) continue;
		if (/^(?:visitor|account|user)[_-]?ids?$/i.test(key)) {
			for (const identifier of Array.isArray(value) ? value : [value]) {
				if (typeof identifier === 'string' || typeof identifier === 'number')
					identifiers.add(String(identifier));
				if (identifiers.size > MAX_ERROR_ECHOES) break;
			}
			continue;
		}
		result[key] = withoutEchoedValues(value, identifiers, depth + 1);
	}
	return result;
}
