import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, BinaryResponse } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { forgetSageIntacctToken } from './auth';
import {
	isLabelKey,
	isScrubbable,
	isSecretKey,
	REDACTED,
	redactCredentials,
} from './credentials';
import { sageintacctDefinitions } from './endpoints/manifest';

export { isSecretKey } from './credentials';

/**
 * The Sage Intacct REST API (developer.sage.com/intacct): every route lives
 * under `https://api.intacct.com/ia/api/v1` (objects, workflows and
 * services) and takes an OAuth 2.0 access token (a JWT naming the company
 * and user) as a Bearer token.
 */
export const SAGEINTACCT_API_BASE = 'https://api.intacct.com';

/**
 * The longest one call waits. Intacct documents no time limit; long work
 * (reports, bulk jobs) answers 202 at once and runs in the background.
 */
export const SAGEINTACCT_TIMEOUT_MS = 120_000;

const NO_DEK_ERROR_PATTERN = /no dek found/i;

/**
 * Reads a stored value. `ctx.keys.get_*()` throws, rather than returning
 * null, when the account has no DEK at all: a valid state for an account that
 * passes its values in plugin options. Anything else thrown is a real failure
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
export type SageIntacctCallContext = { key: string };

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked. A shortcut or file path is one value too.
 */
export function encodeSageIntacctPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Intacct path value');
	}
	return encodeURIComponent(value);
}

export type SageIntacctHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type SageIntacctRequest = {
	method: SageIntacctHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	/** The JSON body. */
	// `unknown` because a JSON body is any validated value.
	body?: unknown;
	/**
	 * Values the input only takes from a documented list (enums): never
	 * scrubbed from an error, since Intacct's reason may name the value it
	 * refused.
	 */
	documented?: ReadonlySet<string>;
};

export type SageIntacctAnswer = {
	status: number;
	/** The 2xx body as bytes (empty for a 204). */
	body: BinaryResponse;
	/** `Retry-After` in seconds: when a 202's report or job is worth polling. */
	retryAfterSeconds?: number;
};

/**
 * Intacct answers 429 when a rate or concurrency limit is reached (HTTP
 * headers: "The HTTP status codes that indicate limits reached for CPU or
 * throttling are 429 and 503") and says when to retry in
 * `X-IA-Throttle-Limit-Retry-After` and `X-IA-TENANT-Throttle-Limit-Retry-After`
 * (seconds), or `X-IA-Hour-Rate-Limit-Retry-After` for the hourly limit.
 * Three retries at most and a minute of waiting in all (Y64): a wait past a
 * minute (the hourly limit) fails at once with `retryAfter`. A 429 is refused
 * before Intacct runs the request, so writes are retried too (R8); a 503 is
 * not (it may have run), and core retries GETs on a 5xx.
 */
export const SAGEINTACCT_MAX_RETRIES = 3;
export const SAGEINTACCT_MAX_TOTAL_WAIT_MS = 60_000;
/** The wait when a 429 names no wait. */
export const SAGEINTACCT_DEFAULT_WAIT_MS = 10_000;

/**
 * The wait before retrying, or undefined when the call must not be retried:
 * not a 429, out of retries, or past the minute of waiting a call may spend.
 */
export function sageIntacctRetryWaitMs(
	error: ApiError,
	attempt: number,
	waited: number,
): number | undefined {
	if (error.status !== 429 || attempt > SAGEINTACCT_MAX_RETRIES)
		return undefined;
	const wait = error.retryAfter ?? SAGEINTACCT_DEFAULT_WAIT_MS;
	return waited + wait > SAGEINTACCT_MAX_TOTAL_WAIT_MS ? undefined : wait;
}

/** `Retry-After` as seconds: a number of seconds or an HTTP date (Y72). */
export function retryAfterSeconds(header: string | null): number | undefined {
	if (!header) return undefined;
	const seconds = Number(header);
	if (Number.isFinite(seconds) && seconds >= 0) return seconds;
	const date = Date.parse(header);
	if (Number.isNaN(date)) return undefined;
	return Math.max(0, Math.round((date - Date.now()) / 1000));
}

/** The query string: a list repeats its key, a map goes out as `name[key]=value`. */
// `unknown` because query values are validated scalars, lists or maps.
export function sageIntacctQueryString(
	query: Record<string, unknown> | undefined,
): string {
	const parts: string[] = [];
	const add = (key: string, value: unknown) => {
		if (value === undefined || value === null) return;
		if (Array.isArray(value)) {
			for (const item of value) add(key, item);
		} else if (typeof value === 'object') {
			for (const [inner, item] of Object.entries(value)) {
				add(`${key}[${inner}]`, item);
			}
		} else {
			parts.push(
				`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`,
			);
		}
	};
	for (const [key, value] of Object.entries(query ?? {})) add(key, value);
	return parts.length > 0 ? `?${parts.join('&')}` : '';
}

/** The longest wait an Intacct 429 names, in seconds: `Retry-After` or its `X-IA-*-Retry-After` headers. */
export function sageIntacctRetryAfter(headers: Headers): number | undefined {
	const waits = [
		retryAfterSeconds(headers.get('retry-after')),
		retryAfterSeconds(headers.get('x-ia-throttle-limit-retry-after')),
		retryAfterSeconds(headers.get('x-ia-tenant-throttle-limit-retry-after')),
		retryAfterSeconds(headers.get('x-ia-hour-rate-limit-retry-after')),
	].filter((wait): wait is number => wait !== undefined);
	return waits.length > 0 ? Math.max(...waits) : undefined;
}

/** The route with its path values encoded, as the URL takes them. */
function encodedPath(
	route: string,
	values: Record<string, string> | undefined,
): string {
	return route.replace(/\{([^}]+)\}/g, (_, name: string) => {
		const value = values?.[name];
		if (value === undefined) {
			throw new Error(`Intacct path value ${name} is missing`);
		}
		return encodeSageIntacctPathValue(value);
	});
}

/**
 * Sends one Intacct call and returns the 2xx status, body and `Retry-After`
 * (a 202's report or job is polled after it). Retries a 429 as
 * `sageIntacctRetryWaitMs` allows and raises `ApiError` with the status and
 * Intacct's reason, without the call's data.
 */
export async function makeSageIntacctRequest(
	ctx: SageIntacctCallContext,
	options: SageIntacctRequest,
): Promise<SageIntacctAnswer> {
	if (!ctx.key) throw new AuthMissingError('sageintacct', 'api_key');
	const url = `${SAGEINTACCT_API_BASE}${encodedPath(options.path, options.pathParameters)}${sageIntacctQueryString(options.query)}`;
	const sendsBody = options.body !== undefined;
	// What the error keeps of the call: the route template, never its values.
	const sentRequest: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		...(sendsBody ? { body: options.body } : {}),
	};
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(url, {
			method: options.method,
			headers: {
				Accept: 'application/json',
				...(sendsBody ? { 'Content-Type': 'application/json' } : {}),
				Authorization: `Bearer ${ctx.key}`,
			},
			...(sendsBody ? { body: JSON.stringify(options.body) } : {}),
			redirect: 'error',
			signal: AbortSignal.timeout(SAGEINTACCT_TIMEOUT_MS),
		}).catch((error: unknown) => {
			// The transport's own reason (DNS, TLS, refused), never the URL.
			throw new Error(
				error instanceof Error && error.name === 'TimeoutError'
					? `Intacct ${options.method} timed out after ${SAGEINTACCT_TIMEOUT_MS / 1000} s`
					: `Could not reach Sage Intacct: ${error instanceof Error ? error.message : String(error)}`,
			);
		});
		if (response.ok) {
			const retry = retryAfterSeconds(response.headers.get('retry-after'));
			return {
				status: response.status,
				body: {
					bytes: new Uint8Array(await response.arrayBuffer()),
					contentType: response.headers.get('content-type'),
				},
				...(retry !== undefined ? { retryAfterSeconds: retry } : {}),
			};
		}
		// A token Intacct refuses (revoked, a rotated secret) is dropped, so the
		// next call signs in again (Y63).
		if (response.status === 401) forgetSageIntacctToken(ctx.key);
		const text = await response.text().catch(() => '');
		// `unknown` because the error body is untrusted provider JSON or text.
		let errorBody: unknown = text;
		try {
			errorBody = JSON.parse(text);
		} catch {
			// Plain text or an HTML page: kept as text.
		}
		const retry = sageIntacctRetryAfter(response.headers);
		const error = new ApiError(
			sentRequest,
			{
				url,
				ok: false,
				status: response.status,
				statusText: response.statusText,
				body: errorBody,
			},
			`Intacct ${response.status}`,
			retry !== undefined ? { retryAfter: retry * 1000 } : undefined,
		);
		const wait = sageIntacctRetryWaitMs(error, attempt, waited);
		if (wait !== undefined) {
			waited += wait;
			await new Promise((done) => setTimeout(done, wait));
			continue;
		}
		throw withoutRequestData(error, ctx.key, options.documented, options.path);
	}
}

/**
 * Personal and bank identifiers that leave no answer, whatever the object
 * (batch decision on personal data, Y100): social security numbers, tax ids
 * and VAT numbers, bank account and routing numbers, sort codes. Names that
 * mean something else elsewhere (`accountNumber` of a GL report, `number`,
 * `entityId`) are dropped only where the spec describes them as one
 * (`x-corsair-identifier` in the manifest). Query and export answers, whose
 * fields the caller picks, are checked by these names.
 */
const IDENTIFIER_NAMES = new Set([
	'accountcardname',
	'ssn',
	'taxid',
	'federalid',
	'internationaltaxid',
	'bankaccountnumber',
	'bankroutingnumber',
	'routingnumber',
	'sortcode',
	'immediatedestinationid',
	'immediateoriginid',
]);

/**
 * Bank and card numbers under a payment-details object (review 7): a query
 * or view row names them by path (`ach.accountNumber`), a nested answer by
 * the parent object. `accountNumber` and `number` alone mean GL accounts and
 * document numbers elsewhere, so only these paths are dropped.
 */
const ACCOUNT_DETAIL_PATHS = new Set([
	'ach.accountnumber',
	'bankaccountdetails.accountnumber',
	'accountdetails.number',
]);

function isAccountDetail(key: string, parent: string): boolean {
	const lower = key.toLowerCase();
	const path = lower.includes('.')
		? lower.split('.').slice(-2).join('.')
		: `${parent.toLowerCase()}.${lower}`;
	return ACCOUNT_DETAIL_PATHS.has(path);
}

/** A field name, or the last part of a query field path (`contact.taxId`). */
function bareName(key: string): string {
	return (key.split('.').pop() ?? key).toLowerCase();
}

/**
 * What an Intacct answer never hands the caller: the identifiers above are
 * left out at any depth (by name, or where the spec describes one,
 * `x-corsair-identifier`), and credentials come back as `[REDACTED]` (Y84,
 * Y101): stored ones the spec marks (`x-corsair-secret`: a cloud storage
 * delivery's password, an HTTP storage address with a signed key), secret key
 * names, the credential entries of any headers map, and signed URL
 * parameters (`credentials.ts`). The schema is the operation's output.
 */
// `unknown` because the answer is untrusted JSON until its schema parses it.
export function redactSageIntacctOutput(
	value: unknown,
	schema?: unknown,
): unknown {
	return redactCredentials(value, schema, {
		definitions: (name) => sageintacctDefinitions[name],
		drop: (key, parent, property) =>
			IDENTIFIER_NAMES.has(bareName(key)) ||
			isAccountDetail(key, parent) ||
			property?.['x-corsair-identifier'] === true,
	});
}

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Intacct bodies carry the
 * company's books (vendors, bills, payments, employees), so the error is
 * rebuilt without it, without request headers (the access token) and without
 * path and query values, keeping the status and rate-limit fields the error
 * handlers read. Text the call sent is scrubbed from the error body when
 * Intacct quotes it back, except short values, numbers and the values an
 * input takes from a documented list: they are not secrets and the reason
 * needs them (Y49). Record keys in the path stay.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	documented: ReadonlySet<string> = new Set(),
	route?: string,
): ApiError {
	const sent: SentString[] = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sentStrings(error.request).filter((item) => !documented.has(item.text)),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(error.body, sent);
	const message = sageIntacctErrorMessage(
		error.status,
		statusDescription(error.status),
		body,
	);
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
			url: routeUrl(error.url, route ?? error.request.url),
			ok: false,
			status: error.status,
			statusText: statusDescription(error.status),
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

const STATUS_TEXT: Record<number, string> = {
	400: 'Bad Request',
	401: 'Unauthorized',
	403: 'Forbidden',
	404: 'Not Found',
	405: 'Method Not Allowed',
	409: 'Conflict',
	411: 'Length Required',
	412: 'Precondition Failed',
	413: 'Payload Too Large',
	415: 'Unsupported Media Type',
	429: 'Too Many Requests',
	500: 'Internal Server Error',
	502: 'Bad Gateway',
	503: 'Service Unavailable',
	504: 'Gateway Timeout',
};

/** A fixed description of the status: the status line can carry request data. */
export function statusDescription(status: number): string {
	return (
		STATUS_TEXT[status] ?? (status >= 500 ? 'Server Error' : 'Request Failed')
	);
}

// `unknown` because error bodies are untrusted provider JSON, narrowed below.
function textOf(value: unknown): string | undefined {
	return typeof value === 'string' && value.trim().length > 0
		? value.trim()
		: undefined;
}

// `unknown` because error bodies are untrusted provider JSON, narrowed below.
function recordOf(value: unknown): Record<string, unknown> | undefined {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

/**
 * The reason in an Intacct error body (error-handling, "Error response
 * payload"): `ia::error` at the top level or under `ia::result`, with its
 * `code` (`invalidRequest`, `operationFailed`, a gateway code `GW-0011`),
 * `message`, `errorId`, each of `details` (its own code, message and field),
 * and the `supportId` (or gateway `requestId`) support asks for. An
 * OAuth-style body (`error`, `error_description`) and plain text count too,
 * unless the text is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function sageIntacctErrorMessage(
	status: number,
	statusText: string,
	body: unknown,
): string {
	const outer = recordOf(body) ?? {};
	const fields =
		recordOf(outer['ia::error']) ??
		recordOf(recordOf(outer['ia::result'])?.['ia::error']) ??
		outer;
	const code =
		textOf(fields.code) ??
		(typeof outer.error === 'string' ? outer.error : undefined);
	let reason =
		textOf(fields.message) ??
		textOf(outer.error_description) ??
		textOf(fields.Message);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const extra: string[] = [];
	const errorId = textOf(fields.errorId);
	if (errorId) extra.push(errorId);
	const details = Array.isArray(fields.details) ? fields.details : [];
	for (const item of details.slice(0, 5)) {
		const detail = recordOf(item);
		const detailText = [
			textOf(detail?.code) ?? textOf(detail?.errorId),
			textOf(detail?.target) ? `(${textOf(detail?.target)})` : undefined,
			textOf(detail?.message),
		]
			.filter(Boolean)
			.join(' ');
		if (detailText) extra.push(detailText);
	}
	const support =
		textOf(fields.supportId) ?? textOf(recordOf(fields.details)?.requestId);
	if (support) extra.push(`support id ${support}`);
	const detail = reason || statusText || 'request failed';
	const text = `Intacct ${status}: ${code && !detail.startsWith(code) ? `${code} ` : ''}${detail}${
		extra.length > 0 ? ` (${extra.join('; ')})` : ''
	}`;
	return text.length > 700 ? `${text.slice(0, 697)}...` : text;
}

/** Strings shorter than this are matched as whole words only. */
const WHOLE_WORD_BELOW = 6;
/** Values this short are never scrubbed (Y49 addendum: not secrets, and the reason needs them). */
const MIN_SCRUB_LENGTH = 3;
type SentString = { text: string; wholeWord: boolean };

/**
 * The strings the call sent (JSON body and query values), longest first. Keys
 * and numbers are never scrubbed (field names and limits are what a reason
 * quotes); a string under a secret-looking key is scrubbed at any length.
 */
/** Keys whose values name a record: kept in reasons. */
const RECORD_REFERENCE_KEYS = new Set(['id', 'key']);

function sentStrings(request: ApiError['request']): SentString[] {
	const found = new Map<string, boolean>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (value: unknown, depth: number, secret: boolean) => {
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			// Never a value without a letter or digit, which would match all over
			// the reason (Y91, Y106), nor a duration.
			if (
				isScrubbable(value) &&
				(secret || value.length >= MIN_SCRUB_LENGTH) &&
				!found.has(value)
			) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, secret);
			return;
		}
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				// A record's `id` or `key` is a reference the reason quotes ("Employee
				// E100 already exists"), not data to hide.
				if (RECORD_REFERENCE_KEYS.has(key)) continue;
				// A secret container (`credentials`) hides what it holds, except its labels.
				visit(
					inner,
					depth + 1,
					!isLabelKey(key) && (secret || isSecretKey(key)),
				);
			}
		}
	};
	let body: unknown = request.body;
	if (typeof body === 'string') {
		try {
			body = JSON.parse(body);
		} catch {
			// Core sent the body as JSON; anything else is left as it is.
		}
	}
	visit(body, 0, false);
	visit(request.query, 0, false);
	return [...found].map(([text, wholeWord]) => ({ text, wholeWord }));
}

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** An email address: a reason can name a person the call never sent. */
const EMAIL =
	/(?<![A-Za-z0-9._%+-])[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;

/** Sage's own addresses and hosts (`support@sage.com`, `api.intacct.com`): kept (Y97). */
const VENDOR_ADDRESS =
	/(?:[A-Za-z0-9._%+-]+@)?(?:[A-Za-z0-9-]+\.)*(?:sage|intacct)\.com\b/g;

function scrubText(text: string, sent: readonly SentString[]): string {
	// The vendor's own addresses are protected first, so neither the email
	// pattern nor a value the call sent can take them out (Y97).
	const vendor = [...text.matchAll(VENDOR_ADDRESS)].map((match) => ({
		start: match.index ?? 0,
		end: (match.index ?? 0) + match[0].length,
	}));
	const isKept = (start: number, end: number) =>
		vendor.some((range) => start < range.end && end > range.start);
	const marks: { start: number; end: number; label: string }[] = [];
	for (const match of text.matchAll(EMAIL)) {
		const at = match.index ?? 0;
		if (isKept(at, at + match[0].length)) continue;
		marks.push({ start: at, end: at + match[0].length, label: '[email]' });
	}
	for (const item of sent) {
		// An empty string matches everywhere and never advances the search (Y91).
		if (!isScrubbable(item.text)) continue;
		if (item.wholeWord) {
			const pattern = new RegExp(
				`(?<![A-Za-z0-9])${escapeRegExp(item.text)}(?![A-Za-z0-9])`,
				'g',
			);
			for (const match of text.matchAll(pattern)) {
				const at = match.index ?? 0;
				if (isKept(at, at + match[0].length)) continue;
				marks.push({ start: at, end: at + match[0].length, label: REDACTED });
			}
			continue;
		}
		for (
			let at = text.indexOf(item.text);
			at !== -1;
			at = text.indexOf(item.text, at + item.text.length)
		) {
			if (isKept(at, at + item.text.length)) continue;
			marks.push({ start: at, end: at + item.text.length, label: REDACTED });
		}
	}
	const [first, ...rest] = marks.sort(
		(a, b) => a.start - b.start || b.end - a.end,
	);
	if (!first) return text;
	let result = '';
	let kept = 0;
	let run = { ...first };
	for (const mark of rest) {
		if (mark.start < run.end) {
			run.end = Math.max(run.end, mark.end);
			continue;
		}
		result += text.slice(kept, run.start) + run.label;
		kept = run.end;
		run = { ...mark };
	}
	return result + text.slice(kept, run.start) + run.label + text.slice(run.end);
}

// `unknown` because the error body is untrusted provider JSON.
function scrubSent(
	value: unknown,
	sent: readonly SentString[],
	depth = 0,
): unknown {
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (typeof value === 'string') return scrubText(value, sent);
	if (Array.isArray(value)) {
		return value.map((item) => scrubSent(item, sent, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field is scrubbed by its own type.
		const result: Record<string, unknown> = {};
		for (const [name, inner] of Object.entries(value)) {
			result[name] = scrubSent(inner, sent, depth + 1);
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
 * `.../workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/incidents?[REDACTED]`.
 */
export function routeUrl(url: string, route: string | undefined): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		const mark = url.indexOf('?');
		return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
	}
	return `${SAGEINTACCT_API_BASE}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}
