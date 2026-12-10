import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	BinaryResponse,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { forgetDataverseToken } from './auth';
import { isScrubbable } from './credentials';

/**
 * The Dataverse Web API (learn.microsoft.com/power-apps/developer/data-platform/webapi/overview):
 * OData v4 at `<environment-url>/api/data/v9.2`, a Bearer token from Microsoft
 * Entra ID in the `Authorization` header.
 */

/**
 * The longest a call waits. Dataverse documents no Web API time limit; its own
 * .NET clients wait two minutes (`CrmServiceClient`) and four
 * (`ServiceClient`, used for bulk operations), so single-row calls wait two
 * minutes and bulk operations and actions four (bulk-operations: "The default
 * timeout set by using ServiceClient is four minutes").
 */
export const DATAVERSE_TIMEOUT_MS = 120_000;
export const DATAVERSE_LONG_TIMEOUT_MS = 240_000;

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

export type DataverseHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

/** One query option: the name is sent as is (`$select`), the value URL-encoded. */
export type DataverseQuery = ReadonlyArray<readonly [string, string]>;

export type DataverseRequest = {
	method: DataverseHttpMethod;
	/** The path after the environment origin, already encoded: `/api/data/v9.2/accounts(…)`. */
	path: string;
	/** The route with placeholders, shown in errors instead of the caller's values. */
	route: string;
	query?: DataverseQuery;
	headers?: Record<string, string>;
	/** A JSON value, or a Blob for a file upload. */
	// `unknown` because a JSON body is any validated value.
	body?: unknown;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	timeoutMs?: number;
	/**
	 * Values from the call that can be customer data (column values, filter
	 * literals, key values, search text). Dataverse may quote them back in an
	 * error; they are scrubbed. Table, column and action names are not data and
	 * stay, so the reason still says which one was wrong.
	 */
	sensitive?: readonly string[];
};

export type DataverseCallContext = {
	key: string;
	/** `https://contoso.crm.dynamics.com` */
	environmentOrigin: string;
};

/**
 * Dataverse needs the `$` of a system query option as is, so the query string
 * is written here: names unencoded, values with encodeURIComponent.
 */
export function queryString(query: DataverseQuery | undefined): string {
	if (!query || query.length === 0) return '';
	return `?${query
		.map(([name, value]) => `${name}=${encodeURIComponent(value)}`)
		.join('&')}`;
}

function configFor(base: string, key: string, timeoutMs: number) {
	return {
		BASE: base,
		VERSION: '9.2',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: timeoutMs,
		HEADERS: {
			Accept: 'application/json',
			'OData-MaxVersion': '4.0',
			'OData-Version': '4.0',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core sleeps any `Retry-After` in full, however long, so it sends each
 * request once (`maxRetries: 0`) and `makeDataverseRequest` retries a 429
 * itself. Dataverse's service protection limits (api-limits) are per user per
 * web server over a five-minute window, and every 429 carries `Retry-After` in
 * seconds: "Wait for a period of time before trying again, as specified in
 * Retry-After." Three retries at most and a minute of waiting in all; a
 * `Retry-After` that would take the wait past a minute fails at once, so that
 * 429 reaches the caller with its `retryAfter`.
 */
export const DATAVERSE_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 5_000,
	backoffMultiplier: 1,
	headerNames: {
		retryAfter: 'retry-after',
		remaining: 'x-ms-ratelimit-burst-remaining-xrm-requests',
	},
};

/** How many times a 429 is retried. */
export const DATAVERSE_MAX_RETRIES = 3;

/** The longest wait before a retry; a longer `Retry-After` fails at once. */
export const DATAVERSE_MAX_RETRY_WAIT_MS = 60_000;

/** The wait when a 429 has no `Retry-After` (Dataverse always sends one). */
export const DATAVERSE_DEFAULT_WAIT_MS = 5_000;

/**
 * The most a call waits across all its retries (Y64): a retry whose wait would
 * take the total past a minute is not made, and the 429 reaches the caller.
 */
export const DATAVERSE_MAX_TOTAL_WAIT_MS = 60_000;

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: not a 429, out of retries, a wait past a minute. A 429 is refused
 * before Dataverse runs the request, so writes are retried too (R8).
 */
export function dataverseRetryWaitMs(
	error: ApiError,
	attempt: number,
): number | undefined {
	if (error.status !== 429 || attempt > DATAVERSE_MAX_RETRIES) return undefined;
	const wait = error.retryAfter ?? DATAVERSE_DEFAULT_WAIT_MS;
	return wait > DATAVERSE_MAX_RETRY_WAIT_MS ? undefined : wait;
}

/**
 * The longest URL Dataverse takes: "The length of a URL in a GET request is
 * limited to 32 KB (32,768 characters)" (fetchxml/retrieve-data). A long
 * filter or FetchXML grows about threefold once percent-encoded.
 */
export const DATAVERSE_MAX_URL_LENGTH = 32_768;

/** Refuses a URL past Dataverse's limit before anything is sent. */
export function checkUrlLength(url: string): void {
	if (url.length > DATAVERSE_MAX_URL_LENGTH) {
		throw new Error(
			`The request URL is ${url.length.toLocaleString('en-US')} characters once encoded; Dataverse takes ${DATAVERSE_MAX_URL_LENGTH.toLocaleString('en-US')} at most. Shorten the filter or FetchXML (fewer conditions, an \`in\` list split over calls).`,
		);
	}
}

/**
 * Sends one Dataverse call through core's transport; retries a 429 as
 * `dataverseRetryWaitMs` allows and raises `ApiError` with the status and
 * Dataverse's reason.
 */
export async function makeDataverseRequest(
	ctx: DataverseCallContext,
	options: DataverseRequest,
): Promise<unknown> {
	if (!ctx.key) throw new AuthMissingError('microsoftdataverse', 'api_key');
	const config = configFor(
		ctx.environmentOrigin,
		ctx.key,
		options.timeoutMs ?? DATAVERSE_TIMEOUT_MS,
	);
	checkUrlLength(
		`${ctx.environmentOrigin}${options.path}${queryString(options.query)}`,
	);
	const isFile = typeof Blob !== 'undefined' && options.body instanceof Blob;
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: `${options.path}${queryString(options.query)}`,
		headers: options.headers,
		body: options.body,
		...(options.body === undefined
			? {}
			: {
					mediaType: isFile
						? 'application/octet-stream'
						: 'application/json; charset=utf-8',
				}),
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		try {
			return await request<unknown>(config, requestOptions, {
				rateLimitConfig: DATAVERSE_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			const wait =
				error instanceof ApiError
					? dataverseRetryWaitMs(error, attempt)
					: undefined;
			if (wait !== undefined && waited + wait <= DATAVERSE_MAX_TOTAL_WAIT_MS) {
				waited += wait;
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			// A token Dataverse refuses (revoked, a rotated secret) is dropped, so
			// the next call signs in again (Y63).
			if (error instanceof ApiError && error.status === 401) {
				forgetDataverseToken(ctx.key);
			}
			if (error instanceof ApiError) {
				throw withoutRequestData(error, {
					key: ctx.key,
					origin: ctx.environmentOrigin,
					route: options.route,
					sensitive: options.sensitive,
				});
			}
			throw error;
		}
	}
}

/** A file column's bytes with the name and type Dataverse answers with. */
export type DataverseFile = BinaryResponse & {
	/** `x-ms-file-name`: the name the file was uploaded with. */
	fileName?: string;
};

/**
 * Downloads a file or image column (`GET …/<column>/$value`). Core's binary
 * answer has only the body and `Content-Type`, and Dataverse names the file in
 * `x-ms-file-name` and its type in `mimetype` (file-column-data, "Download a
 * file in a single request"), so this call reads the answer itself. Same
 * origin, token, 429 policy and error scrubbing as `makeDataverseRequest`.
 */
export async function downloadDataverseFile(
	ctx: DataverseCallContext,
	options: DataverseRequest,
): Promise<DataverseFile> {
	if (!ctx.key) throw new AuthMissingError('microsoftdataverse', 'api_key');
	const url = `${ctx.environmentOrigin}${options.path}${queryString(options.query)}`;
	checkUrlLength(url);
	const requestOptions: ApiRequestOptions = { method: 'GET', url };
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(url, {
			method: 'GET',
			headers: {
				Accept: '*/*',
				'OData-MaxVersion': '4.0',
				'OData-Version': '4.0',
				Authorization: `Bearer ${ctx.key}`,
			},
			redirect: 'error',
			signal: AbortSignal.timeout(options.timeoutMs ?? DATAVERSE_TIMEOUT_MS),
		});
		if (response.ok) {
			const fileName = response.headers.get('x-ms-file-name') ?? undefined;
			return {
				bytes: new Uint8Array(await response.arrayBuffer()),
				contentType:
					response.headers.get('mimetype') ??
					response.headers.get('content-type'),
				...(fileName ? { fileName } : {}),
			};
		}
		const text = await response.text().catch(() => '');
		// `unknown` because the error body is untrusted provider JSON or text.
		let body: unknown = text;
		try {
			body = JSON.parse(text);
		} catch {
			// Plain text or an HTML page: kept as text.
		}
		const seconds = Number(response.headers.get('retry-after'));
		const error = new ApiError(
			requestOptions,
			{
				url,
				ok: false,
				status: response.status,
				statusText: response.statusText,
				body,
			},
			`Dataverse ${response.status}`,
			Number.isFinite(seconds) && seconds >= 0
				? { retryAfter: seconds * 1000 }
				: undefined,
		);
		const wait = dataverseRetryWaitMs(error, attempt);
		if (wait !== undefined && waited + wait <= DATAVERSE_MAX_TOTAL_WAIT_MS) {
			waited += wait;
			await new Promise((done) => setTimeout(done, wait));
			continue;
		}
		throw withoutRequestData(error, {
			key: ctx.key,
			origin: ctx.environmentOrigin,
			route: options.route,
			sensitive: options.sensitive,
		});
	}
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Error annotations that can carry customer data or code: the plug-in trace
 * (`TraceText`, written by the customer's plug-ins) and the inner message.
 * Dataverse sends them only when asked (`Prefer:
 * odata.include-annotations`); they are dropped in case a proxy adds them.
 */
const DROPPED_ANNOTATIONS =
	/^@Microsoft\.PowerApps\.CDS\.(TraceText|InnerError\.Message|ErrorDetails\.InnerError\.Message)$/;

/**
 * Core keeps the sent body on `ApiError.request`. Dataverse rows are customer
 * data (contacts, accounts, cases, emails), so the error is rebuilt without
 * it, without request headers (the access token) and without the query
 * values, keeping the status and rate-limit fields the error handlers and
 * core's retries read. Text the call sent that can be data is scrubbed from
 * the error body, and so are email addresses and phone numbers. Numbers stay
 * (choice, status and state values are numbers, and Dataverse's range errors
 * list the accepted ones), and so does text under three characters (Y49, Y81):
 * neither is a secret, and the reason needs them.
 */
export function withoutRequestData(
	error: ApiError,
	input: {
		key?: string;
		origin?: string;
		route?: string;
		sensitive?: readonly string[];
	} = {},
): ApiError {
	const sent: SentString[] = [
		...(input.key ? [{ text: input.key, wholeWord: false }] : []),
		...(input.sensitive ?? [])
			.filter((text) => text.length >= MIN_SCRUB_LENGTH && isScrubbable(text))
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutAnnotations(error.body), sent);
	const message = dataverseErrorMessage(
		error.status,
		statusDescription(error.status),
		body,
	);
	return new ApiError(
		{
			...error.request,
			url: input.route ?? error.request.url,
			body: error.request.body === undefined ? undefined : REDACTED,
			formData: undefined,
			headers: undefined,
			path: undefined,
			query: undefined,
		},
		{
			url: `${input.origin ?? ''}${input.route ?? ''}`,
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
	412: 'Precondition Failed',
	413: 'Payload Too Large',
	415: 'Unsupported Media Type',
	429: 'Too Many Requests',
	500: 'Internal Server Error',
	501: 'Not Implemented',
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
 * The reason in a Dataverse error body (compose-http-requests-handle-errors):
 * `{ "error": { "code": "0x80040217", "message": "…" } }`, with the
 * `@Microsoft.PowerApps.CDS.ErrorDetails.SubErrorCode`, `OperationStatus` and
 * `HelpLink` annotations when present. The code leads the reason (Dataverse
 * documents what each hex code means); an OAuth-style body
 * (`{ error, error_description }`) and a plain text body count too, unless
 * it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function dataverseErrorMessage(
	status: number,
	statusText: string,
	body: unknown,
): string {
	const fields = recordOf(body) ?? {};
	const inner = recordOf(fields.error);
	let reason: string | undefined;
	let code: string | undefined;
	const extra: string[] = [];
	if (inner) {
		reason = textOf(inner.message);
		code = textOf(inner.code);
		const sub = inner['@Microsoft.PowerApps.CDS.ErrorDetails.SubErrorCode'];
		if (typeof sub === 'string' || typeof sub === 'number') {
			extra.push(`sub-error ${sub}`);
		}
		const help = textOf(inner['@Microsoft.PowerApps.CDS.HelpLink']);
		if (help) extra.push(`help: ${help}`);
	} else {
		reason =
			textOf(fields.error_description) ??
			textOf(fields.message) ??
			textOf(fields.Message) ??
			textOf(fields.error);
		const oauth = textOf(fields.error);
		if (oauth && reason !== oauth && /^[a-z_]+$/.test(oauth)) code = oauth;
	}
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const detail = reason || statusText || 'request failed';
	const text = `Dataverse ${status}: ${code ? `${code} ` : ''}${detail}${
		extra.length > 0 ? ` (${extra.join('; ')})` : ''
	}`;
	return text.length > 600 ? `${text.slice(0, 597)}...` : text;
}

// `unknown` because the error body is untrusted provider JSON.
function withoutAnnotations(body: unknown, depth = 0): unknown {
	if (typeof body !== 'object' || body === null) return body;
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (Array.isArray(body)) {
		return body.map((item) => withoutAnnotations(item, depth + 1));
	}
	// `unknown` because each field keeps its own type.
	const result: Record<string, unknown> = {};
	for (const [key, value] of Object.entries(body)) {
		if (DROPPED_ANNOTATIONS.test(key)) continue;
		result[key] = withoutAnnotations(value, depth + 1);
	}
	return result;
}

/**
 * Strings shorter than this are matched as whole words only, so a short value
 * (`Qtr`, `Ltd`) can't take out letters inside other words.
 */
const WHOLE_WORD_BELOW = 6;

/** Sent text shorter than this is never scrubbed (Y49): `US`, `is`, `NY`. */
const MIN_SCRUB_LENGTH = 3;

type SentString = { text: string; wholeWord: boolean };

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * An email address: an error can name a person the call never sent (a
 * duplicate contact). The lookbehind starts a match only at the start of a
 * local part.
 */
const EMAIL =
	/(?<![A-Za-z0-9._%+-])[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;

/** A phone number: `+` and 7 to 15 digits, or ten digits written as in North America. */
const PHONE =
	/(?<![\w+])\+\d(?:[ .()-]{0,2}\d){6,14}(?!\d)|(?<![\w.-])(?:\(\d{3}\) ?|\d{3}[ .-])\d{3}[ .-]\d{4}(?![\w])/g;

const UNSENT: readonly (readonly [RegExp, string])[] = [
	[EMAIL, '[email]'],
	[PHONE, '[phone]'],
];

/**
 * Marks every sent string and every email or phone number in the text, then
 * replaces each run of overlapping marks once, with its outermost mark's label.
 */
function scrubText(text: string, sent: readonly SentString[]): string {
	const marks: { start: number; end: number; label: string }[] = [];
	for (const [pattern, label] of UNSENT) {
		for (const match of text.matchAll(pattern)) {
			const at = match.index ?? 0;
			marks.push({ start: at, end: at + match[0].length, label });
		}
	}
	for (const item of sent) {
		// A value with no letter or digit (an empty string, a space, `-`) matches
		// all over the reason and garbles it (Y91, Y106).
		if (!isScrubbable(item.text)) continue;
		if (item.wholeWord) {
			const pattern = new RegExp(
				`(?<![A-Za-z0-9])${escapeRegExp(item.text)}(?![A-Za-z0-9])`,
				'g',
			);
			for (const match of text.matchAll(pattern)) {
				const at = match.index ?? 0;
				marks.push({ start: at, end: at + match[0].length, label: REDACTED });
			}
			continue;
		}
		for (
			let at = text.indexOf(item.text);
			at !== -1;
			at = text.indexOf(item.text, at + item.text.length)
		) {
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
		for (const [key, inner] of Object.entries(value)) {
			result[key] = scrubSent(inner, sent, depth + 1);
		}
		return result;
	}
	return value;
}

/**
 * Every string in a value (never its keys or numbers): the column text of a
 * row the call sent, for the error scrubber. OData annotations that name a
 * table (`@odata.type`) and lookups (`…@odata.bind`, a table and a row id)
 * are kept, since they are not data and Dataverse's reasons quote them.
 */
// `unknown` because a row holds any validated JSON values.
export function leafValues(value: unknown, depth = 0, key = ''): string[] {
	if (depth > 32 || value === null || value === undefined) return [];
	if (key === '@odata.type' || key.endsWith('@odata.bind')) return [];
	if (typeof value === 'string') return isScrubbable(value) ? [value] : [];
	if (Array.isArray(value)) {
		return value.flatMap((item) => leafValues(item, depth + 1, key));
	}
	if (typeof value === 'object') {
		return Object.entries(value).flatMap(([name, item]) =>
			leafValues(item, depth + 1, name),
		);
	}
	return [];
}

/**
 * The quoted strings inside an OData `$filter` a caller compares columns with
 * (`name eq 'Contoso'`). Column and function names and numbers stay.
 */
export function literalsIn(expression: string | undefined): string[] {
	if (!expression) return [];
	const found: string[] = [];
	for (const match of expression.matchAll(/'((?:[^']|'')*)'/g)) {
		const text = (match[1] ?? '').replaceAll("''", "'");
		if (text) found.push(text);
	}
	return found;
}
