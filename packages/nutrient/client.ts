import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { nutrientDefinitions, nutrientOperations } from './endpoints/manifest';
import type { NutrientRequestUsage } from './endpoints/usage';
import { readNutrientRequestUsage } from './endpoints/usage';

/**
 * Nutrient's HTTP API (https://www.nutrient.io/api/reference/public/). Every route takes the account's API key in
 * the `Authorization` header.
 */
export const NUTRIENT_API_BASE = 'https://api.nutrient.io';

export const NUTRIENT_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const NUTRIENT_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type NutrientCallContext = {
	key: string;
	tenantId?: string;
	options: { baseUrl?: string };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeNutrientPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Nutrient path value');
	}
	return encodeURIComponent(value);
}

export type NutrientHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type NutrientRequest = {
	method: NutrientHttpMethod;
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
	requireJsonResponse?: boolean;
	timeoutMs?: number;
	onUsage?: (usage: NutrientRequestUsage) => void;
};

/** The API base: the plugin's `baseUrl` option (a proxy), else Nutrient's own. */
export function baseUrlOf(ctx: NutrientCallContext): string {
	const configured =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.baseUrl?.trim()
			: undefined;
	if (!configured) return NUTRIENT_API_BASE;
	const url = new URL(configured);
	if (
		url.username ||
		url.password ||
		url.href.includes('?') ||
		url.href.includes('#')
	) {
		throw new Error(
			'Nutrient baseUrl cannot include credentials, a query or a fragment',
		);
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'Nutrient baseUrl must be an https URL (plain http only for localhost)',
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
		ENCODE_PATH: encodeNutrientPathValue,
		TIMEOUT: Math.ceil(timeoutMs ?? NUTRIENT_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * A 429 is retried three times by withCappedRateLimitWaits: after `Retry-After` in seconds when it is a minute or less, with a backoff of 1, 2 and 4 seconds when the header is missing; a longer `Retry-After` fails at once.
 */
export const NUTRIENT_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

function mediaTypeFor(options: NutrientRequest): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	if (typeof FormData !== 'undefined' && body instanceof FormData) {
		return undefined;
	}
	return 'application/json';
}

/**
 * Sends one Nutrient call through core's transport (a 429 is retried by
 * withCappedRateLimitWaits) and raises `ApiError` with the status.
 */
export async function makeNutrientRequest(
	ctx: NutrientCallContext,
	options: NutrientRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('nutrient', 'api_key');
	}
	const base = baseUrlOf(ctx);
	const config = configFor(base, ctx.key, options.timeoutMs);
	const safeHeaders = new Headers();
	for (const [name, value] of Object.entries({
		...config.HEADERS,
		...options.headers,
	})) {
		try {
			safeHeaders.set(name, value);
		} catch {
			throw new Error(`Invalid Nutrient request header: ${name}`);
		}
	}
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		requireJsonResponse: options.requireJsonResponse,
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	try {
		const rateLimit = NUTRIENT_RATE_LIMIT_CONFIG;
		return await withCappedRateLimitWaits(
			() =>
				options.onUsage
					? requestWithUsage(
							config,
							requestOptions,
							safeHeaders,
							options.onUsage,
						)
					: request<unknown>(config, requestOptions, {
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

// The shared transport can return the body or a header. Billable DWS calls
// need the response body and all cost headers from the same attempt.
async function requestWithUsage(
	config: ReturnType<typeof configFor>,
	options: ApiRequestOptions,
	headers: Headers,
	onUsage: (usage: NutrientRequestUsage) => void,
): Promise<unknown> {
	const path = options.url.replace(/\{([^}]+)\}/g, (_, name: string) =>
		encodeNutrientPathValue(String(options.path?.[name] ?? '')),
	);
	const url = new URL(config.BASE + path);
	for (const [name, value] of Object.entries(options.query ?? {})) {
		for (const item of Array.isArray(value) ? value : [value]) {
			if (item != null) url.searchParams.append(name, String(item));
		}
	}
	const multipart = options.body instanceof FormData;
	if (options.body !== undefined && !multipart)
		headers.set('Content-Type', 'application/json');
	const init: RequestInit = {
		method: options.method,
		headers,
		body: multipart ? options.body : JSON.stringify(options.body),
		signal: AbortSignal.timeout(config.TIMEOUT),
		redirect: 'manual',
	};
	let target = url;
	let response = await fetch(target.toString(), init);
	for (let hop = 0; hop < 5 && [307, 308].includes(response.status); hop++) {
		const location = response.headers.get('Location');
		if (!location) break;
		const next = new URL(location, target);
		if (next.origin !== url.origin || next.username || next.password) break;
		await response.body?.cancel().catch(() => undefined);
		target = next;
		response = await fetch(target.toString(), init);
	}
	if (response.ok) {
		const usage = readNutrientRequestUsage(response.headers);
		if (usage) onUsage(usage);
		if (options.responseType === 'binary') {
			return {
				bytes: new Uint8Array(await response.arrayBuffer()),
				contentType: response.headers.get('Content-Type'),
			};
		}
		return response.json().catch(() => undefined);
	}
	const text = await response.text().catch(() => '');
	let body: unknown = text;
	try {
		body = JSON.parse(text);
	} catch {
		/* HTML or plain text error */
	}
	const after = response.headers.get('Retry-After');
	let retryAfter: number | undefined;
	if (after && /^\d+$/.test(after)) {
		const delay = Number(after) * 1000;
		if (Number.isSafeInteger(delay)) retryAfter = delay;
	} else if (after && /^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)/.test(after)) {
		const timestamp = Date.parse(after.includes(',') ? after : `${after} GMT`);
		if (Number.isFinite(timestamp))
			retryAfter = Math.max(0, timestamp - Date.now());
	}
	throw new ApiError(
		options,
		{
			url: target.toString(),
			ok: false,
			status: response.status,
			statusText: response.statusText,
			body,
		},
		response.statusText || 'Nutrient request failed',
		retryAfter === undefined ? {} : { retryAfter },
	);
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
				domain[0].toLowerCase() === 'nutrient.io' &&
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
 * Core keeps the sent body on `ApiError.request`. Nutrient requests can include customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Nutrient quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Nutrient's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = NUTRIENT_API_BASE,
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubContacts(scrubSent(withoutEchoedValues(error.body), sent));
	// A proxy can send its own reason phrase: it is scrubbed like the body.
	const scrubbedStatus = scrubContacts(scrubSent(error.statusText, sent));
	const statusText = typeof scrubbedStatus === 'string' ? scrubbedStatus : '';
	const message = nutrientErrorMessage(error.status, statusText, body);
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
		return (
			textOf(inner.message) ??
			textOf(inner.msg) ??
			textOf(inner.detail) ??
			textOf(inner.details) ??
			textOf(inner.description) ??
			textOf(inner.reason)
		);
	}
	if (Array.isArray(value)) {
		const parts = value
			.map((item) => {
				if (typeof item === 'string') return item;
				if (typeof item !== 'object' || item === null) return undefined;
				// `unknown` because a validation entry's fields are narrowed one by one.
				const entry = item as Record<string, unknown>;
				const text =
					textOf(entry.msg) ?? textOf(entry.message) ?? textOf(entry.details);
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
 * The reason in a Nutrient error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function nutrientErrorMessage(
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
		textOf(fields.errorMessage) ??
		textOf(fields.message) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details) ??
		textOf(fields.description);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const errorFields = recordOf(fields.error) ?? {};
	const errorDetails = recordOf(fields.errorDetails) ?? {};
	const code = textOf(
		fields.errorCode ??
			fields.error_code ??
			errorDetails.code ??
			errorFields.reason ??
			fields.reason,
	)?.slice(0, 80);
	const diagnostics = [
		code && code !== reason && `(${code})`,
		textOf(fields.failingPaths) ??
			textOf(errorDetails.failingPaths) ??
			textOf(errorFields.failingPaths),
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
	const text = `Nutrient ${status}: ${clipped}${suffix}`;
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
		schema.some((node) => node.type === 'string') &&
		[
			'model',
			'models',
			'model_id',
			'modelId',
			'field',
			'field_name',
			'operator',
		].includes(field)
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

// Preserve the input values used to build text and JSON multipart Blobs.
const multipartValues = new WeakMap<FormData, unknown[]>();

export function appendNutrientMultipartValue(
	form: FormData,
	name: string,
	value: unknown,
	part: Blob,
	filename: string,
): void {
	form.append(name, part, filename);
	const values = multipartValues.get(form);
	if (values) values.push(value);
	else multipartValues.set(form, [value]);
}

export function appendNutrientJsonPart(form: FormData, value: unknown): void {
	appendNutrientMultipartValue(
		form,
		'data',
		value,
		new Blob([JSON.stringify(value)], { type: 'application/json' }),
		'data.json',
	);
}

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
		typeof node.$ref === 'string' ? nutrientDefinitions[node.$ref] : undefined;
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
	const operation = nutrientOperations.find(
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
			text.length > 0 &&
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
			for (const part of multipartValues.get(value) ?? []) {
				visit(part, nodes, depth + 1, secret);
			}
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
				depth === 2 &&
				(operation?.id === 'runs.query' || operation?.id === 'batches.query') &&
				(key === 'path' || key === 'currencyPath')
			)
				continue;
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
	visit(request.body, root, 0, false);
	visit(request.formData, root, 0, false);
	for (const [header, value] of Object.entries(request.headers ?? {})) {
		const field = Object.keys(wireFields).find(
			(key) => key.toLowerCase() === header.toLowerCase(),
		);
		// A header the plugin sets itself (X-Nutrient-API-Version, Prefer) is
		// not caller text (Y98).
		if (field === undefined) continue;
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
				field === 'loc' && Array.isArray(child)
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
 * `<base>/account/abc/usage/abc?limit=5` → `<base>/account/{product}/usage/{request_id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = NUTRIENT_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/account/abc/usage/abc?query=…` → `https://…/account/abc/usage/abc?[REDACTED]`. */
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
