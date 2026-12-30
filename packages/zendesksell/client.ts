import { AuthMissingError } from 'corsair/core';
import { ApiError, downloadPublicFile, toFileOutput } from 'corsair/http';
import { zendesksellOperations } from './endpoints/manifest';

/**
 * Zendesk Sell's HTTP API (https://developer.zendesk.com/api-reference/sales-crm/resources/introduction/). Every route takes a Sell access token in
 * the `Authorization` header.
 */
export const ZENDESKSELL_API_BASE = 'https://api.getbase.com';

export const ZENDESKSELL_DEFAULT_TIMEOUT_MS = 60_000;
const RECORDING_DOWNLOAD_LIMIT_BYTES = 20 * 1024 * 1024;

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
export type ZendeskSellCallContext = {
	key: string;
	tenantId?: string;
	options: { baseUrl?: string };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeZendeskSellPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid ZendeskSell path value');
	}
	return encodeURIComponent(value);
}

export type ZendeskSellHttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

export type ZendeskSellRequest = {
	method: ZendeskSellHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	/** A JSON value. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	file?: boolean;
};

/** The API base: the plugin's `baseUrl` option (a proxy), else ZendeskSell's own. */
export function baseUrlOf(ctx: ZendeskSellCallContext): string {
	const configured =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.baseUrl?.trim()
			: undefined;
	if (!configured) return ZENDESKSELL_API_BASE;
	const url = new URL(configured);
	if (
		url.username ||
		url.password ||
		url.href.includes('?') ||
		url.href.includes('#')
	) {
		throw new Error(
			'ZendeskSell baseUrl cannot include credentials, a query or a fragment',
		);
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'ZendeskSell baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	return configured.replace(/\/+$/, '');
}

/** Sell documents an hourly quota. Return 429 to the caller with its reset hint. */
export async function makeZendeskSellRequest(
	ctx: ZendeskSellCallContext,
	options: ZendeskSellRequest,
): Promise<{ status: number; body: unknown }> {
	if (!ctx.key) throw new AuthMissingError('zendesksell', 'api_key');
	const base = baseUrlOf(ctx);
	const path = options.path.replace(/\{([^}]+)\}/g, (_, name: string) => {
		const value = options.pathParameters?.[name];
		if (value === undefined)
			throw new Error('Missing Zendesk Sell path parameter');
		return encodeZendeskSellPathValue(value);
	});
	const url = new URL(base + path);
	for (const [name, value] of Object.entries(options.query ?? {})) {
		const map = recordOf(value);
		if (map) {
			for (const [key, item] of Object.entries(map))
				url.searchParams.set(name + '[' + key + ']', String(item));
		} else url.searchParams.set(name, String(value));
	}
	const headers = new Headers({
		Accept: options.file ? 'audio/mpeg' : 'application/json',
		Authorization: 'Bearer ' + ctx.key,
	});
	if (options.body !== undefined)
		headers.set('Content-Type', 'application/json');
	const response = await fetch(url.toString(), {
		method: options.method,
		headers,
		body: options.body === undefined ? undefined : JSON.stringify(options.body),
		redirect: 'manual',
		signal: AbortSignal.timeout(ZENDESKSELL_DEFAULT_TIMEOUT_MS),
	});
	if (options.file && response.ok) {
		const reader = response.body?.getReader();
		const chunks: Uint8Array[] = [];
		let bytes = 0;
		if (reader) {
			try {
				for (;;) {
					const chunk = await reader.read();
					if (chunk.done) break;
					bytes += chunk.value.byteLength;
					if (bytes > RECORDING_DOWNLOAD_LIMIT_BYTES) {
						await reader.cancel();
						throw new Error(
							'Zendesk Sell recording exceeds the file size limit',
						);
					}
					chunks.push(chunk.value);
				}
			} finally {
				reader.releaseLock();
			}
		}
		return {
			status: response.status,
			body: toFileOutput(
				Buffer.concat(chunks),
				response.headers.get('Content-Type'),
				{ filename: 'recording.mp3' },
			),
		};
	}
	const text = await response.text().catch(() => {
		if (!response.ok || options.method !== 'GET') return '';
		throw new Error('Could not read the Zendesk Sell response');
	});
	let body: unknown = text || undefined;
	if (text) {
		try {
			body = JSON.parse(text);
		} catch {
			/* A gateway can send text. */
		}
	}
	if (!response.ok) {
		const retryAfter = response.headers.get('Retry-After');
		const seconds = retryAfter === null ? NaN : Number(retryAfter);
		const when = retryAfter === null ? NaN : Date.parse(retryAfter);
		const retryAfterMs =
			Number.isFinite(seconds) && seconds >= 0
				? seconds * 1_000
				: Number.isFinite(when)
					? Math.max(0, when - Date.now())
					: undefined;
		const error = new ApiError(
			{
				method: options.method,
				url: options.path,
				path: options.pathParameters,
				query: options.query,
				body: options.body,
			},
			{
				url: url.toString(),
				ok: false,
				status: response.status,
				statusText: response.statusText,
				body,
			},
			'Zendesk Sell request failed',
			{ retryAfter: retryAfterMs },
		);
		throw withoutRequestData(error, ctx.key, base);
	}
	return { status: response.status, body };
}

const REDACTED = '[REDACTED]';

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
 * Core keeps the sent body on `ApiError.request`. Zendesk Sell requests can include customer data, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case ZendeskSell quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides ZendeskSell's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = ZENDESKSELL_API_BASE,
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubContacts(scrubSent(withoutEchoedValues(error.body), sent));
	// A proxy can send its own reason phrase: it is scrubbed like the body.
	const scrubbedStatus = scrubContacts(scrubSent(error.statusText, sent));
	const statusText = typeof scrubbedStatus === 'string' ? scrubbedStatus : '';
	const message = zendesksellErrorMessage(error.status, statusText, body);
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
				const vendor = recordOf(entry.error);
				if (vendor) {
					const code = textOf(vendor.code);
					return [
						textOf(vendor.resource),
						textOf(vendor.field),
						textOf(vendor.message),
						textOf(vendor.details),
						code && '(' + code + ')',
					]
						.filter(Boolean)
						.join(' ');
				}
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
 * The reason in a ZendeskSell error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function zendesksellErrorMessage(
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
		textOf(fields.error_description) ??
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
		fields.code ??
			fields.error_code ??
			(fields.error_description ? fields.error : undefined),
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
	const text = `ZendeskSell ${status}: ${clipped}${suffix}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

const IDENTIFIER =
	/(?:^|_)(?:id|email|phone|mobile|fax|password|secret|token|api_key|credential|otp|pin)(?:_|$)/i;
const TEXT_VALUE = /[\p{L}\p{N}]/u;
type SentString = { text: string; wholeWord: boolean };
type WireSchema = Record<string, unknown>;

function recordOf(value: unknown): WireSchema | undefined {
	return value !== null && typeof value === 'object' && !Array.isArray(value)
		? (value as WireSchema)
		: undefined;
}

function sentStrings(request: ApiError['request']): SentString[] {
	const operation = zendesksellOperations.find(
		(item) => item.method === request.method && item.path === request.url,
	);
	const found = new Map<string, boolean>();
	function visit(value: unknown, schema: unknown, field: string): void {
		const spec = recordOf(schema);
		const identifier =
			IDENTIFIER.test(field) ||
			/^(?:first_name|last_name|middle_name|name)$/.test(field);
		if (
			typeof value === 'string' ||
			(typeof value === 'number' && identifier)
		) {
			const text = String(value);
			if (!TEXT_VALUE.test(text) || text.length < (identifier ? 1 : 3)) return;
			if (Array.isArray(spec?.enum) && spec.enum.includes(value)) return;
			if (field === 'sort_by') return;
			found.set(
				text,
				text.length < 6 || (identifier && typeof value === 'number'),
			);
			return;
		}
		if (Array.isArray(value)) {
			for (const child of value) visit(child, spec?.items, field);
			return;
		}
		const record = recordOf(value);
		if (record) {
			for (const [key, child] of Object.entries(record)) {
				visit(
					child,
					recordOf(spec?.properties)?.[key] ?? spec?.additionalProperties,
					key,
				);
			}
		}
	}
	for (const values of [request.body, request.path, request.query])
		visit(values, operation?.input, '');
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
		const protectedSpans = [
			...value.matchAll(
				/(?<![\w.-])(?:support@)?(?:[a-z0-9-]+\.)*(?:zendesk\.com|getbase\.com)(?![\w.-])/gi,
			),
		];
		const redactions = new Uint8Array(value.length);
		for (const item of sent) {
			if (!TEXT_VALUE.test(item.text)) continue;
			const term = escapeRegExp(item.text);
			const pattern = new RegExp(
				item.wholeWord
					? '(?<![\\p{L}\\p{N}_])' + term + '(?![\\p{L}\\p{N}_])'
					: term,
				'gu',
			);
			for (const match of value.matchAll(pattern)) {
				redactions.fill(1, match.index, match.index + match[0].length);
			}
		}
		for (const match of protectedSpans)
			redactions.fill(0, match.index, match.index + match[0].length);
		let output = '';
		for (let index = 0; index < value.length; index++) {
			if (!redactions[index]) output += value[index];
			else if (index === 0 || !redactions[index - 1]) output += REDACTED;
		}
		return output;
	}
	if (Array.isArray(value)) {
		return value.map((item) => scrubSent(item, sent, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		return Object.fromEntries(
			Object.entries(value).map(([field, child]) => [
				field,
				['loc', 'resource', 'field', 'code'].includes(field)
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
 * `<base>/v2/deals/abc/associated_contacts?limit=5` → `<base>/v2/deals/{deal_id}/associated_contacts?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = ZENDESKSELL_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/v2/deals/abc/associated_contacts?query=…` → `https://…/v2/deals/abc/associated_contacts?[REDACTED]`. */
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

export async function downloadZendeskSellDocument(body: unknown) {
	const data = recordOf(recordOf(body)?.data);
	const href = data?.download_url;
	if (typeof href !== 'string')
		throw new Error('Zendesk Sell did not provide a document download link');
	const download = await downloadPublicFile(href);
	return toFileOutput(download.bytes, download.contentType, {
		filename: typeof data?.name === 'string' ? data.name : download.filename,
	});
}
