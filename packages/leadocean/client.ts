import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import {
	leadoceanDefinitions,
	leadoceanOperations,
} from './endpoints/manifest';
import { safeOutput } from './privacy';

/**
 * Leadocean's HTTP API (https://leadocean.io/docs). Every route takes the account's API key in
 * the `x-api-key` header.
 */
export const LEADOCEAN_API_BASE = 'https://api.leadocean.io';

export const LEADOCEAN_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const LEADOCEAN_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type LeadoceanCallContext = {
	key: string;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeLeadoceanPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Leadocean path value');
	}
	return encodeURIComponent(value);
}

export type LeadoceanHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type LeadoceanRequest = {
	method: LeadoceanHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON request body. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	timeoutMs?: number;
};

function configFor(base: string, key: string, timeoutMs?: number) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeLeadoceanPathValue,
		TIMEOUT: Math.ceil(timeoutMs ?? LEADOCEAN_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			'x-api-key': `${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * A 429 is retried three times by withCappedRateLimitWaits: after `Retry-After` in seconds when it is a minute or less, with a backoff of 1, 2 and 4 seconds when the header is missing; a longer `Retry-After` fails at once.
 */
export const LEADOCEAN_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

// Provider error bodies can be non-JSON or vary by route. Inspect the code when present.
function isQuotaPaced(body: unknown): boolean {
	const root = recordOf(body);
	const code = recordOf(root?.error)?.code ?? root?.code;
	return (
		code === 'key_quota' ||
		code === 'fair_use_paced' ||
		code === 'limit_reached' ||
		code === 'export_limit_daily' ||
		code === 'export_limit_monthly' ||
		code === 'export_limit_week'
	);
}

function mediaTypeFor(options: LeadoceanRequest): string | undefined {
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

/**
 * Sends one Leadocean call through core's transport (a 429 is retried by
 * withCappedRateLimitWaits) and raises `ApiError` with the status.
 */
export async function makeLeadoceanRequest(
	ctx: LeadoceanCallContext,
	options: LeadoceanRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('leadocean', 'api_key');
	}
	const key = ctx.key.replace(/^[ \t]+|[ \t]+$/g, '');
	if (!key || /[^!-~]/.test(key)) {
		throw new Error('API key contains invalid header characters');
	}
	const base = LEADOCEAN_API_BASE;
	const config = configFor(base, key, options.timeoutMs);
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
		const rateLimit = LEADOCEAN_RATE_LIMIT_CONFIG;
		const result = await withCappedRateLimitWaits(
			() =>
				request<unknown>(config, requestOptions, {
					rateLimitConfig: { ...rateLimit, maxRetries: 0 },
				}),
			rateLimit,
		);
		if (options.responseType === 'binary') return result;
		return safeOutput(result, key);
	} catch (error) {
		if (error instanceof ApiError) {
			throw withoutRequestData(error, key, base);
		}
		throw error;
	}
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
				isQuotaPaced(error.body)
			) {
				throw error;
			}
			const wait =
				error.retryAfter ??
				rateLimit.initialRetryDelay * rateLimit.backoffMultiplier ** attempt;
			if (waited + wait > MAX_RATE_LIMIT_WAIT_MS) throw error;
			waited += wait;
			await new Promise((resolve) => setTimeout(resolve, wait));
		}
	}
}

const REDACTED = '[REDACTED]';

// Scan from each @ with fixed RFC-sized bounds, as in the Batch AA client scrubber.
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

function scrubContacts(value: string): string {
	return withoutEmailAddresses(value).replace(PHONE, REDACTED);
}

/**
 * Core keeps the sent body on `ApiError.request`. Leadocean requests can include customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Leadocean quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Leadocean's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = LEADOCEAN_API_BASE,
): ApiError {
	const sent = [
		...(key
			? [
					{ text: key, wholeWord: false, credential: true },
					...[new URLSearchParams({ v: key }).toString().slice(2)]
						.filter((value) => value !== key)
						.map((text) => ({ text, wholeWord: false, credential: true })),
				]
			: []),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubErrorEnvelope(error.body, sent);
	// A proxy can send its own reason phrase: it is scrubbed like the body.
	const scrubbedStatus = diagnosticText(error.statusText, sent);
	const statusText = typeof scrubbedStatus === 'string' ? scrubbedStatus : '';
	const message = leadoceanErrorMessage(error.status, statusText, body);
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

const SECRET_LINK =
	/https?:\/\/[^\s"'<>]*(?:[?&](?:token|access_key|signature|x-amz-signature|code|t)=)[^\s"'<>]*/gi;
const VENDOR =
	/(?<![\w.@-])(?:support@leadocean\.io|(?:api\.|www\.)?leadocean\.io)(?![\w-]|\.[\w-])/gi;

function diagnosticText(
	value: unknown,
	sent: readonly SentString[],
): string | undefined {
	if (typeof value !== 'string' || value.length > 16_384 || /^\s*</.test(value))
		return;
	const vendor = [...value.matchAll(VENDOR)];
	const privateText = (part: string) =>
		String(
			scrubContacts(
				scrubSent(
					part,
					sent.filter((item) => !item.credential),
				),
			),
		);
	let start = 0;
	let text = '';
	for (const match of vendor) {
		text += privateText(value.slice(start, match.index)) + match[0];
		start = match.index + match[0].length;
	}
	text += privateText(value.slice(start));
	return scrubSent(
		text.replace(SECRET_LINK, REDACTED),
		sent.filter((item) => item.credential),
	);
}

function scrubErrorEnvelope(body: unknown, sent: readonly SentString[]) {
	const root = recordOf(body);
	const error = recordOf(root?.error) ?? root;
	const detail = recordOf(error?.detail ?? error?.details);
	const rawIssues = detail?.errors ?? error?.errors ?? error?.detail;
	const issues = Array.isArray(rawIssues)
		? rawIssues.slice(0, 5).flatMap((issue) => {
				const entry = recordOf(issue);
				const message = diagnosticText(
					entry?.msg ?? entry?.message ?? issue,
					sent,
				);
				if (!message) return [];
				const loc = Array.isArray(entry?.loc)
					? entry.loc.filter(
							(part): part is string | number =>
								typeof part === 'string' || typeof part === 'number',
						)
					: [];
				return [
					{
						loc: loc.map((part) =>
							typeof part === 'string' ? diagnosticText(part, sent) : part,
						),
						msg: message,
						type: diagnosticText(entry?.type, sent),
					},
				];
			})
		: [];
	return {
		code: diagnosticText(error?.code, sent),
		message: diagnosticText(
			error?.message ??
				(typeof root?.error === 'string' ? root.error : undefined) ??
				(typeof body === 'string' ? body : undefined),
			sent,
		),
		errors: issues,
		requiredPlan: diagnosticText(detail?.required_plan, sent),
		upgradeTo: diagnosticText(detail?.upgrade_to, sent),
		retryAfter:
			typeof detail?.retry_after === 'number' ? detail.retry_after : undefined,
		window: diagnosticText(detail?.window, sent),
		resetsAt: diagnosticText(detail?.resetsAt, sent),
	};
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
 * The reason in a Leadocean error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function leadoceanErrorMessage(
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
	const code = textOf(
		fields.code ?? fields.error_code ?? recordOf(fields.error)?.code,
	)?.slice(0, 80);
	const diagnostics = [
		code && code !== reason && `(${code})`,
		textOf(fields.errors),
		textOf(fields.resetsAt) && `Resets at ${textOf(fields.resetsAt)}.`,
		textOf(fields.requiredPlan) &&
			`Required plan: ${textOf(fields.requiredPlan)}.`,
		textOf(fields.upgradeTo) && `Upgrade to ${textOf(fields.upgradeTo)}.`,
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
	const text = `LeadOcean ${status}: ${clipped}${suffix}`;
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
	/^(?:password|secret|token|api[-_]?key|access[-_]?token|refresh[-_]?token|client[-_]?secret|authorization|idempotency[-_]?key|phone|email|address)$/i;

type SentString = { text: string; wholeWord: boolean; credential?: boolean };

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
		typeof node.$ref === 'string' ? leadoceanDefinitions[node.$ref] : undefined;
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
	const operation = leadoceanOperations.find(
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
			for (const item of value)
				visit(item, items, depth + 1, secret, callerMap);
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
	visit(request.headers, root, 0, true);
	visit(request.query, root, 0, false);
	visit(request.path, root, 0, true);
	return [...found].map(([text, wholeWord]) => ({ text, wholeWord }));
}

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function scrubSent(value: string, sent: readonly SentString[]): string {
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
			: text.replaceAll(item.text, REDACTED);
	}
	return text;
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
 * `<base>/monitors/activity-watchers/abc/cancel?limit=5` → `<base>/monitors/activity-watchers/{watcher_id}/cancel?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = LEADOCEAN_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/monitors/activity-watchers/abc/cancel?query=…` → `https://…/monitors/activity-watchers/abc/cancel?[REDACTED]`. */
export function withoutQuery(url: string): string {
	const mark = url.indexOf('?');
	return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
}
