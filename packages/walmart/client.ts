import { randomUUID } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, RateLimitConfig } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { walmartDefinitions, walmartOperations } from './endpoints/manifest';

/**
 * Walmart's HTTP API (https://developer.walmart.com/us-marketplace/reference). Routes receive the marketplace access token in `WM_SEC.ACCESS_TOKEN`.
 */
export const WALMART_API_BASE = 'https://marketplace.walmartapis.com';
export const WALMART_SANDBOX_BASE = 'https://sandbox.walmartapis.com';

type Credential = {
	accessToken: string;
	sandbox?: boolean;
	channelType?: string;
};

export function encodeCredential(credential: Credential): string {
	return JSON.stringify(credential);
}

export function accessTokenOf(key: string): string {
	return (JSON.parse(key) as Credential).accessToken;
}

export const WALMART_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const WALMART_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type WalmartCallContext = {
	key: string;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeWalmartPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Walmart path value');
	}
	return encodeURIComponent(value);
}

export type WalmartHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type WalmartRequest = {
	method: WalmartHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value, a multipart form, or raw bytes. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** The content type of a raw body. */
	mediaType?: string;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	timeoutMs?: number;
};

function endpointBase(sandbox?: boolean): string {
	return sandbox ? WALMART_SANDBOX_BASE : WALMART_API_BASE;
}

export const WALMART_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

export const MAX_RATE_LIMIT_WAIT_MS = 60_000;

const secretOutputField =
	/^(?:authDetails|headers|authorization|password|accessToken|access_token|refreshToken|refresh_token|clientSecret|client_secret|downloadUrl|sellerEmail|customerEmailId|phone|trackingURL)$/i;

// Also in JSON inside a text, where backslashes stand before the quotes. The value ends at a
// quote with as many of them as its first one, not at a quote inside it, or where the text is
// cut off. A backslash at its end is there more than once.
const NAMED =
	/("(?:access_token|clientSecret|client_secret|password|downloadUrl)\\*"\s*:\s*(\\*)")[^]*?(?:(?<!\\)(?:\2\2\\\\)*\2"|(?<!\\)(?!\2)(?=\\*")|$)/gi;

export function protectWalmartOutput(
	body: unknown,
	key: string,
	depth = 0,
	redactPostalAddress = false,
): unknown {
	if (depth > 64) return REDACTED;
	if (typeof body === 'string') {
		const text =
			key && /[\p{L}\p{N}]/u.test(key) ? body.split(key).join(REDACTED) : body;
		return text.replace(NAMED, '$1[REDACTED]$2"');
	}
	if (Array.isArray(body))
		return body.map((value) =>
			protectWalmartOutput(value, key, depth + 1, redactPostalAddress),
		);
	if (body && typeof body === 'object') {
		return Object.fromEntries(
			Object.entries(body).flatMap(([name, value]) =>
				secretOutputField.test(name) ||
				(redactPostalAddress && name === 'postalAddress')
					? []
					: [
							[
								name,
								protectWalmartOutput(
									value,
									key,
									depth + 1,
									redactPostalAddress,
								),
							],
						],
			),
		);
	}
	return body;
}

export async function makeWalmartRequest(
	ctx: WalmartCallContext,
	options: WalmartRequest,
): Promise<{ status: number; body: unknown }> {
	if (!ctx.key) throw new AuthMissingError('walmart', 'api_key');
	const credential: Credential = JSON.parse(ctx.key);
	if (options.path.startsWith('/v1/simulations/') && !credential.sandbox) {
		throw new Error('Walmart simulations require sandbox credentials');
	}
	const base = endpointBase(credential.sandbox);
	const path = options.path.replace(/\{([^}]+)\}/g, (_, name: string) => {
		const value = options.pathParameters?.[name];
		if (value === undefined) throw new Error('Missing Walmart path parameter');
		return encodeWalmartPathValue(value);
	});
	const url = new URL(base + path);
	for (const [name, value] of Object.entries(options.query ?? {})) {
		for (const item of Array.isArray(value) ? value : [value]) {
			url.searchParams.append(name, String(item));
		}
	}
	const headers = new Headers(options.headers);
	if (!headers.has('Accept')) headers.set('Accept', 'application/json');
	headers.set('WM_SEC.ACCESS_TOKEN', credential.accessToken);
	headers.set('WM_SVC.NAME', 'Walmart Marketplace');
	if (credential.sandbox) headers.set('WM_SANDBOX', 'v2');
	if (credential.channelType)
		headers.set('WM_CONSUMER.CHANNEL.TYPE', credential.channelType);
	const payload = options.body;
	let body: string | Blob | FormData | undefined;
	if (payload instanceof Blob || payload instanceof FormData) {
		body = payload;
		if (options.mediaType) headers.set('Content-Type', options.mediaType);
	} else if (payload !== undefined) {
		body = JSON.stringify(payload);
		headers.set('Content-Type', 'application/json');
	}

	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		headers.set('WM_QOS.CORRELATION_ID', randomUUID());
		const response = await fetch(url, {
			method: options.method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(
				options.timeoutMs ?? WALMART_DEFAULT_TIMEOUT_MS,
			),
		});
		const retryHeader = response.headers.get('Retry-After');
		const retryAfter =
			retryHeader === null
				? undefined
				: /^\d+$/.test(retryHeader)
					? Number(retryHeader) * 1_000
					: Math.max(0, Date.parse(retryHeader) - Date.now());
		const wait =
			Number.isFinite(retryAfter) && retryAfter !== undefined
				? retryAfter
				: WALMART_RATE_LIMIT_CONFIG.initialRetryDelay * 2 ** attempt;
		if (
			response.status === 429 &&
			attempt < WALMART_RATE_LIMIT_CONFIG.maxRetries &&
			waited + wait <= MAX_RATE_LIMIT_WAIT_MS
		) {
			await response.body?.cancel();
			waited += wait;
			await new Promise<void>((resolve) => setTimeout(resolve, wait));
			continue;
		}
		if (response.ok && options.responseType === 'binary') {
			return {
				status: response.status,
				body: {
					bytes: new Uint8Array(await response.arrayBuffer()),
					contentType: response.headers.get('content-type'),
				},
			};
		}
		let result: unknown;
		const raw = await response.text().catch(() => {
			if (response.ok && options.method === 'GET')
				throw new Error('Walmart response body could not be read');
			return '';
		});
		if (raw) {
			try {
				result = JSON.parse(raw);
			} catch {
				result = raw;
			}
		}
		if (response.ok) return { status: response.status, body: result };
		const requestOptions: ApiRequestOptions = {
			method: options.method,
			url: options.path,
			path: options.pathParameters,
			query: options.query,
			headers: options.headers,
			body: options.body,
		};
		const error = new ApiError(
			requestOptions,
			{
				url: url.href,
				ok: false,
				status: response.status,
				statusText: response.statusText,
				body: result,
			},
			`Walmart ${response.status}`,
			{ retryAfter: Number.isFinite(retryAfter) ? retryAfter : undefined },
		);
		throw withoutRequestData(error, credential.accessToken, base);
	}
}

export async function downloadWalmartReport(
	ctx: WalmartCallContext,
	request: WalmartRequest,
): Promise<{ status: number; body: unknown }> {
	const selected = await makeWalmartRequest(ctx, request);
	const info = selected.body as
		| { downloadURL?: unknown; downloadUrl?: unknown }
		| undefined;
	const value = info?.downloadURL ?? info?.downloadUrl;
	if (typeof value !== 'string')
		throw new Error('Walmart did not provide a ready report file');
	const credentials: Credential = JSON.parse(ctx.key);
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		throw new Error('Walmart returned an invalid report download URL');
	}
	const marketplaceReport =
		url.origin === endpointBase(credentials.sandbox) &&
		['/v3/reports/getReport/', '/download/'].some((prefix) =>
			url.pathname.startsWith(prefix),
		);
	const sandboxReport =
		credentials.sandbox === true &&
		url.origin === 'https://sandbox-assets.walmartapis.com' &&
		url.pathname.startsWith('/reports/');
	if (
		(!marketplaceReport && !sandboxReport) ||
		url.username ||
		url.password ||
		url.hash
	) {
		throw new Error(
			'Walmart report download URL points outside the Marketplace report service',
		);
	}
	const response = await fetch(url, {
		method: 'GET',
		redirect: 'manual',
		signal: AbortSignal.timeout(WALMART_DEFAULT_TIMEOUT_MS),
	});
	if (!response.ok)
		throw new Error(
			`Walmart report download failed with status ${response.status}`,
		);
	return {
		status: response.status,
		body: {
			bytes: new Uint8Array(await response.arrayBuffer()),
			contentType: response.headers.get('content-type'),
		},
	};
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
 * Core keeps the sent body on `ApiError.request`. Walmart requests can include customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Walmart quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Walmart's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = WALMART_API_BASE,
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubContacts(scrubSent(withoutEchoedValues(error.body), sent));
	// A proxy can send its own reason phrase: it is scrubbed like the body.
	const scrubbedStatus = scrubContacts(scrubSent(error.statusText, sent));
	const statusText = typeof scrubbedStatus === 'string' ? scrubbedStatus : '';
	const message = walmartErrorMessage(error.status, statusText, body);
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
 * The reason in a Walmart error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function walmartErrorMessage(
	status: number,
	statusText: string,
	body: unknown,
): string {
	const fields =
		typeof body === 'object' && body !== null && !Array.isArray(body)
			? // `unknown` because an error body's fields are narrowed one by one below.
				(body as Record<string, unknown>)
			: {};
	const details = Array.isArray(fields.error)
		? fields.error
		: Array.isArray(fields.errors)
			? fields.errors
			: [];
	const nested = details
		.slice(0, 4)
		.flatMap((entry: unknown) => {
			if (!entry || typeof entry !== 'object') return [];
			const item = entry as Record<string, unknown>;
			const code = textOf(item.code);
			const description = textOf(item.description) ?? textOf(item.message);
			return code && description
				? [`${code}: ${description}`]
				: [code ?? description ?? ''];
		})
		.filter(Boolean)
		.join(' | ');
	let reason =
		(nested || undefined) ??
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
	const text = `Walmart ${status}: ${clipped}${suffix}`;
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
		typeof node.$ref === 'string' ? walmartDefinitions[node.$ref] : undefined;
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
	const operation = walmartOperations.find(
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
		if (text.length >= (secret ? 1 : 2) && !found.has(text)) {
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
 * `<base>/api/v1/dataFlow/abc/status?limit=5` → `<base>/api/v1/dataFlow/{dataFlowExecutionId}/status?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = WALMART_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/api/v1/dataFlow/abc/status?query=…` → `https://…/api/v1/dataFlow/abc/status?[REDACTED]`. */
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
