import { createPrivateKey, sign } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import type { RateLimitConfig } from 'corsair/http';
import { ApiError } from 'corsair/http';
import {
	revolutbusinessDefinitions,
	revolutbusinessOperations,
} from './endpoints/manifest';

/**
 * RevolutBusiness's HTTP API (https://developer.revolut.com/docs/api/business). Every route takes the account's API key in
 * the `Authorization` header.
 */
export const REVOLUTBUSINESS_API_BASE = 'https://b2b.revolut.com';

export const REVOLUTBUSINESS_DEFAULT_TIMEOUT_MS = 60_000;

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
export type RevolutBusinessCallContext = {
	key: string;
	credentialSource?: 'account';
	tenantId?: string;
	options: { sandbox?: boolean; signingPrivateKey?: string };
	keys?: {
		get_environment?: () => Promise<string | null>;
		get_signing_private_key?: () => Promise<string | null>;
	};
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeRevolutBusinessPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid RevolutBusiness path value');
	}
	return encodeURIComponent(value);
}

export type RevolutBusinessHttpMethod =
	| 'GET'
	| 'POST'
	| 'PUT'
	| 'PATCH'
	| 'DELETE';

export type RevolutBusinessRequest = {
	method: RevolutBusinessHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
};

export const SANDBOX_API_BASE = 'https://sandbox-b2b.revolut.com';

async function accountOptions(ctx: RevolutBusinessCallContext) {
	const isDefault = (ctx.tenantId ?? 'default') === 'default';
	const useStored = ctx.credentialSource === 'account' || !isDefault;
	const [storedEnvironment, storedSigningKey] = useStored
		? await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_environment?.()),
				tryGetStoredKey(() => ctx.keys?.get_signing_private_key?.()),
			])
		: [undefined, undefined];
	const signingPrivateKey =
		storedSigningKey || (isDefault ? ctx.options.signingPrivateKey : undefined);
	const environment =
		storedEnvironment ||
		(isDefault && ctx.options.sandbox ? 'sandbox' : 'production');

	if (
		environment &&
		environment !== 'sandbox' &&
		environment !== 'production'
	) {
		throw new Error(
			'Revolut Business environment must be sandbox or production',
		);
	}
	return {
		base:
			environment === 'sandbox' ? SANDBOX_API_BASE : REVOLUTBUSINESS_API_BASE,
		signingPrivateKey,
	};
}

function requestUrl(base: string, request: RevolutBusinessRequest) {
	const path = request.path.replace(/\{([^}]+)\}/g, (_, field: string) => {
		const value = request.pathParameters?.[field];
		if (value === undefined)
			throw new Error(`Missing Revolut Business path field ${field}`);
		return encodeRevolutBusinessPathValue(value);
	});
	const url = new URL(path, base);
	for (const [name, value] of Object.entries(request.query ?? {})) {
		for (const item of Array.isArray(value) ? value : [value]) {
			if (item !== null && item !== undefined) {
				url.searchParams.append(name, String(item));
			}
		}
	}
	return url;
}

function signingHeaders(
	privateKey: string | undefined,
	url: URL,
	method: string,
	body?: string,
) {
	if (!privateKey) return {};
	try {
		const key = createPrivateKey(privateKey);
		if (key.asymmetricKeyType !== 'ed25519')
			throw new Error('Expected Ed25519');
		const timestamp = String(Date.now());
		// Sign the exact encoded query and serialized body sent to Revolut.
		// https://developer.revolut.com/docs/guides/api-console/make-a-request#message-construction
		const message =
			timestamp + method + url.pathname + url.search.slice(1) + (body ?? '');
		return {
			'Revolut-Api-Timestamp': timestamp,
			'Revolut-Api-Signature': sign(null, Buffer.from(message), key).toString(
				'base64',
			),
		};
	} catch {
		throw new Error(
			'Revolut Business request signing requires an Ed25519 private key in PEM format',
		);
	}
}

/**
 * A 429 is retried three times by withCappedRateLimitWaits: after `Retry-After` in seconds when it is a minute or less, with a backoff of 1, 2 and 4 seconds when the header is missing; a longer `Retry-After` fails at once.
 */
export const REVOLUTBUSINESS_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'Retry-After' },
};

export async function makeRevolutBusinessRequest(
	ctx: RevolutBusinessCallContext,
	request: RevolutBusinessRequest,
): Promise<{ status: number; body: unknown }> {
	if (!ctx.key) throw new AuthMissingError('revolutbusiness', 'api_key');
	const { base, signingPrivateKey } = await accountOptions(ctx);
	if (request.path.includes('/sandbox/') && base !== SANDBOX_API_BASE) {
		throw new Error('Revolut Business simulation requires the sandbox');
	}
	if (
		request.path.startsWith('/api/1.0/expenses') &&
		base === SANDBOX_API_BASE
	) {
		throw new Error('Revolut Business expenses require the production API');
	}
	const url = requestUrl(base, request);
	const body =
		request.body === undefined ? undefined : JSON.stringify(request.body);
	return withCappedRateLimitWaits(
		async () => {
			const response = await fetch(url.href, {
				method: request.method,
				redirect: 'error',
				signal: AbortSignal.timeout(REVOLUTBUSINESS_DEFAULT_TIMEOUT_MS),
				headers: {
					Accept: 'application/json',
					Authorization: `Bearer ${ctx.key}`,
					...(body === undefined
						? {}
						: {
								'Content-Type':
									request.method === 'PATCH' &&
									/^\/api\/1\.0\/suppliers\/[^/]+$/.test(url.pathname)
										? 'application/merge-patch+json'
										: 'application/json',
							}),
					...request.headers,
					...signingHeaders(signingPrivateKey, url, request.method, body),
				},
				body,
			});
			let content: unknown;
			try {
				const plain = await response.text();
				if (plain.trim()) {
					try {
						content = JSON.parse(plain);
					} catch {
						if (!response.ok) content = plain;
					}
				}
			} catch (error) {
				if (!response.ok) throw error;
			}
			if (response.ok) return { status: response.status, body: content };
			const delay = response.headers.get('Retry-After');
			const result = {
				url: url.href,
				ok: false,
				status: response.status,
				statusText: response.statusText,
				body: content,
			};
			throw withoutRequestData(
				new ApiError(
					{
						method: request.method,
						url: request.path,
						path: request.pathParameters,
						query: request.query,
						headers: request.headers,
						body: request.body,
					},
					result,
					`Revolut Business HTTP ${response.status}`,
					{
						retryAfter:
							delay && /^\d+$/.test(delay) ? Number(delay) * 1000 : undefined,
					},
				),
				ctx.key,
				base,
			);
		},
		request.path.endsWith('/account-name-validation')
			? { ...REVOLUTBUSINESS_RATE_LIMIT_CONFIG, maxRetries: 0 }
			: REVOLUTBUSINESS_RATE_LIMIT_CONFIG,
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
 * Core keeps the sent body on `ApiError.request`. Revolut Business requests can include customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case RevolutBusiness quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides RevolutBusiness's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = REVOLUTBUSINESS_API_BASE,
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubContacts(scrubSent(withoutEchoedValues(error.body), sent));
	// A proxy can send its own reason phrase: it is scrubbed like the body.
	const scrubbedStatus = scrubContacts(scrubSent(error.statusText, sent));
	const statusText = typeof scrubbedStatus === 'string' ? scrubbedStatus : '';
	const message = revolutbusinessErrorMessage(error.status, statusText, body);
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
 * The reason in a RevolutBusiness error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function revolutbusinessErrorMessage(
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
		textOf(fields.error_description) ??
		textOf(fields.description);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const rawCode = fields.code ?? fields.error_code;
	const code =
		typeof rawCode === 'number'
			? String(rawCode)
			: textOf(rawCode)?.slice(0, 80);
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
	const text = `RevolutBusiness ${status}: ${clipped}${suffix}`;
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
	/(?:^|_)(?:password|secret|token|credential|otp|pin|phone|email|address|name|first_?name|last_?name|display_?name|company_?name|iban|bic|account_no|sort_code|id|idempotency_key)(?:_|$)/i;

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
			? revolutbusinessDefinitions[node.$ref]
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
	const operation = revolutbusinessOperations.find(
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
			/[\p{L}\p{N}]/u.test(text) &&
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
	visit(request.path, root, 0, false);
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
		const result: Record<string, unknown> = Object.create(null);
		let renamed = 0;
		for (const [field, child] of Object.entries(value)) {
			const masked = scrubSent(field, sent, depth + 1);
			const name =
				masked === field
					? field
					: replacementKey(result, value, () => renamed++);
			result[name] = scrubSent(child, sent, depth + 1);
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
 * `<base>/api/1.0/accounting-categories/abc?limit=5` → `<base>/api/1.0/accounting-categories/{accounting_category_id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = REVOLUTBUSINESS_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/api/1.0/accounting-categories/abc?query=…` → `https://…/api/1.0/accounting-categories/abc?[REDACTED]`. */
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
	return Object.fromEntries(
		Object.entries(body)
			.filter(([key]) => !ECHO_KEYS.has(key) && !SECRET_KEY.test(key))
			.map(([key, value]) => [key, withoutEchoedValues(value, depth + 1)]),
	);
}
