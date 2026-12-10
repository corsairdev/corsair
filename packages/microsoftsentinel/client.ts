import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, BinaryResponse } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { forgetMicrosoftSentinelToken } from './auth';
import {
	isLabelKey,
	isScrubbable,
	isSecretKey,
	REDACTED,
	redactAll,
	redactCredentials,
} from './credentials';
import { microsoftsentinelDefinitions } from './endpoints/manifest';

export { isSecretKey } from './credentials';

/**
 * The Microsoft Sentinel REST API (learn.microsoft.com/rest/api/securityinsights)
 * is an Azure Resource Manager provider: every route lives under
 * `https://management.azure.com/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/`
 * and takes a Microsoft Entra access token for ARM as a Bearer token.
 */
export const MICROSOFTSENTINEL_API_BASE = 'https://management.azure.com';

/**
 * The longest one call waits. ARM itself gives up on a request after 60 s
 * (its gateway timeout), and slow work (watchlist uploads, deletes, rule
 * runs) answers 202 and runs in the background.
 */
export const MICROSOFTSENTINEL_TIMEOUT_MS = 90_000;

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
export type MicrosoftSentinelCallContext = { key: string };

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked. A shortcut or file path is one value too.
 */
export function encodeMicrosoftSentinelPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Microsoft Sentinel path value');
	}
	return encodeURIComponent(value);
}

export type MicrosoftSentinelHttpMethod =
	| 'GET'
	| 'POST'
	| 'PUT'
	| 'PATCH'
	| 'DELETE';

export type MicrosoftSentinelRequest = {
	method: MicrosoftSentinelHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	/** The JSON body. */
	// `unknown` because a JSON body is any validated value.
	body?: unknown;
	/**
	 * The `nextLink` of a list answer: the call reads that page instead of
	 * building the URL from `path` and `query` (the link carries both). It
	 * must be this route on ARM's own host (`nextLinkTarget`).
	 */
	nextLink?: string;
	/**
	 * Values the input only takes from a documented list (enums): never
	 * scrubbed from an error, since ARM's reason may name the value it
	 * refused.
	 */
	documented?: ReadonlySet<string>;
};

export type MicrosoftSentinelAnswer = {
	status: number;
	/** The 2xx body as bytes (empty for most 202s and every 204). */
	body: BinaryResponse;
	/** `Location`, else `Azure-AsyncOperation`: the status URL a 202 points at. */
	location?: string;
	/** `Azure-AsyncOperation`: where a long-running create (a 201) reports its progress. */
	asyncOperation?: string;
	/** `Retry-After` in seconds: how long a 202 asks to wait before polling. */
	retryAfterSeconds?: number;
};

/**
 * ARM's throttling guide: a 429 "includes a Retry-After value, which
 * specifies the number of seconds your application should wait (or sleep)
 * before sending the next request". Three retries at most and a minute of
 * waiting in all (Y64); a `Retry-After` that would take the wait past a
 * minute fails at once, so the 429 reaches the caller with its `retryAfter`.
 * ARM refuses a throttled request before the provider runs it, so writes are
 * retried too (R8).
 */
export const MICROSOFTSENTINEL_MAX_RETRIES = 3;
export const MICROSOFTSENTINEL_MAX_TOTAL_WAIT_MS = 60_000;
/** The wait when a 429 has no `Retry-After` (ARM documents one on every 429). */
export const MICROSOFTSENTINEL_DEFAULT_WAIT_MS = 30_000;

/**
 * The wait before retrying, or undefined when the call must not be retried:
 * not a 429, out of retries, or past the minute of waiting a call may spend.
 */
export function microsoftSentinelRetryWaitMs(
	error: ApiError,
	attempt: number,
	waited: number,
): number | undefined {
	if (error.status !== 429 || attempt > MICROSOFTSENTINEL_MAX_RETRIES)
		return undefined;
	const wait = error.retryAfter ?? MICROSOFTSENTINEL_DEFAULT_WAIT_MS;
	return waited + wait > MICROSOFTSENTINEL_MAX_TOTAL_WAIT_MS ? undefined : wait;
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
export function microsoftSentinelQueryString(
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

/** The route with its path values encoded, as the URL takes them. */
function encodedPath(
	route: string,
	values: Record<string, string> | undefined,
): string {
	return route.replace(/\{([^}]+)\}/g, (_, name: string) => {
		const value = values?.[name];
		if (value === undefined) {
			throw new Error(`Sentinel path value ${name} is missing`);
		}
		return encodeMicrosoftSentinelPathValue(value);
	});
}

/** The route's path with its values filled in, as ARM names it. */
function filledPath(
	route: string,
	values: Record<string, string> | undefined,
): string {
	return route.replace(
		/\{([^}]+)\}/g,
		(_, name: string) => values?.[name] ?? '',
	);
}

/**
 * Where a `nextLink` points, checked before the access token goes anywhere:
 * an https URL on ARM's own host whose path is this route with this call's
 * values (ARM paths are case-insensitive). Anything else is refused, so a link
 * can neither reach another host nor turn a list into another operation.
 */
export function nextLinkTarget(
	link: string,
	route: string,
	values: Record<string, string> | undefined,
): { url: string; query: Record<string, string> } {
	let parsed: URL;
	try {
		parsed = new URL(link);
	} catch {
		throw new Error(
			'nextLink is not a URL: pass the nextLink of the previous page as it came',
		);
	}
	if (
		parsed.origin !== MICROSOFTSENTINEL_API_BASE ||
		parsed.username !== '' ||
		parsed.password !== ''
	) {
		throw new Error(`nextLink must be a ${MICROSOFTSENTINEL_API_BASE} link`);
	}
	let path: string;
	try {
		path = decodeURIComponent(parsed.pathname);
	} catch {
		throw new Error('nextLink has a malformed path');
	}
	const expected = filledPath(route, values);
	if (path.replace(/\/+$/, '').toLowerCase() !== expected.toLowerCase()) {
		throw new Error(
			'nextLink is a page of another route: pass the nextLink this operation answered with',
		);
	}
	// Keys repeat at most once in ARM's links; the last value wins.
	const query = Object.fromEntries(parsed.searchParams.entries());
	return { url: parsed.pathname, query };
}

/**
 * Sends one Sentinel call and returns the 2xx status, body and the headers a
 * 202 carries (`Location`, `Retry-After`). Core's `request()` returns one
 * header in place of the body on any 2xx and no status, so a 200 from a
 * route that can answer 202 would lose its body; this call reads the answer
 * itself. A `nextLink` is checked (`nextLinkTarget`) before the token goes
 * anywhere and read with a GET. Retries a 429 as `microsoftSentinelRetryWaitMs`
 * allows and raises `ApiError` with the status and ARM's reason, without the
 * call's data.
 */
export async function makeMicrosoftSentinelRequest(
	ctx: MicrosoftSentinelCallContext,
	options: MicrosoftSentinelRequest,
): Promise<MicrosoftSentinelAnswer> {
	if (!ctx.key) throw new AuthMissingError('microsoftsentinel', 'api_key');
	const page = options.nextLink
		? nextLinkTarget(options.nextLink, options.path, options.pathParameters)
		: undefined;
	// A next page is always a GET of the link, a POST list's too.
	const method = page ? 'GET' : options.method;
	const url = page
		? `${MICROSOFTSENTINEL_API_BASE}${page.url}${microsoftSentinelQueryString({ ...pickApiVersion(options.query), ...page.query })}`
		: `${MICROSOFTSENTINEL_API_BASE}${encodedPath(options.path, options.pathParameters)}${microsoftSentinelQueryString(options.query)}`;
	const sendsBody = !page && options.body !== undefined;
	// What the error keeps of the call: the route template, never its values.
	const sentRequest: ApiRequestOptions = {
		method,
		url: options.path,
		path: options.pathParameters,
		query: page ? page.query : options.query,
		...(sendsBody ? { body: options.body } : {}),
	};
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(url, {
			method,
			headers: {
				Accept: 'application/json',
				...(sendsBody ? { 'Content-Type': 'application/json' } : {}),
				Authorization: `Bearer ${ctx.key}`,
			},
			...(sendsBody ? { body: JSON.stringify(options.body) } : {}),
			redirect: 'error',
			signal: AbortSignal.timeout(MICROSOFTSENTINEL_TIMEOUT_MS),
		}).catch((error: unknown) => {
			// The transport's own reason (DNS, TLS, refused), never the URL.
			throw new Error(
				error instanceof Error && error.name === 'TimeoutError'
					? `Sentinel ${method} timed out after ${MICROSOFTSENTINEL_TIMEOUT_MS / 1000} s`
					: `Could not reach Azure Resource Manager: ${error instanceof Error ? error.message : String(error)}`,
			);
		});
		if (response.ok) {
			const retry = retryAfterSeconds(response.headers.get('retry-after'));
			const asyncOperation =
				response.headers.get('azure-asyncoperation') ?? undefined;
			// ARM's long-running routes name the status URL in either header.
			const location =
				response.headers.get('location') ?? asyncOperation ?? undefined;
			return {
				status: response.status,
				body: {
					bytes: new Uint8Array(await response.arrayBuffer()),
					contentType: response.headers.get('content-type'),
				},
				...(location ? { location } : {}),
				...(asyncOperation ? { asyncOperation } : {}),
				...(retry !== undefined ? { retryAfterSeconds: retry } : {}),
			};
		}
		// A token ARM refuses (revoked by continuous access evaluation, a deleted
		// secret) is dropped, so the next call signs in again (Y63).
		if (response.status === 401) forgetMicrosoftSentinelToken(ctx.key);
		const text = await response.text().catch(() => '');
		// `unknown` because the error body is untrusted provider JSON or text.
		let errorBody: unknown = text;
		try {
			errorBody = JSON.parse(text);
		} catch {
			// Plain text or an HTML page: kept as text.
		}
		const retry = retryAfterSeconds(response.headers.get('retry-after'));
		const error = new ApiError(
			sentRequest,
			{
				url,
				ok: false,
				status: response.status,
				statusText: response.statusText,
				body: errorBody,
			},
			`Sentinel ${response.status}`,
			retry !== undefined ? { retryAfter: retry * 1000 } : undefined,
		);
		const wait = microsoftSentinelRetryWaitMs(error, attempt, waited);
		if (wait !== undefined) {
			waited += wait;
			await new Promise((done) => setTimeout(done, wait));
			continue;
		}
		throw withoutRequestData(error, ctx.key, options.documented, options.path);
	}
}

// `unknown` because query values are validated scalars or lists.
function pickApiVersion(query: Record<string, unknown> | undefined) {
	const version = query?.['api-version'];
	return typeof version === 'string' ? { 'api-version': version } : {};
}

/** Maps of headers or query parameters inside a connector's `auth`: wholly secret there. */
const AUTH_MAP = /^(?:.*Headers|headers|.*QueryParameters|queryParameters)$/;

/**
 * What a Sentinel answer never hands the caller (Y20, Y27, Y101): every
 * credential the shared rules find (`credentials.ts`: secret key names such
 * as `apiKey`, `password`, `clientSecret`, `pemFile`; fields the spec
 * describes as one; `Authorization` and other credential entries of any
 * headers map, a connector's `request.headers` included; `sig`, `code` and
 * `token` entries of query maps and URLs), header or query maps under a
 * connector's `auth` whole, a source control's access `token` and OAuth
 * `code`, its `webhookUrl` (whoever has it can trigger deployments), and the
 * signed storage links of file imports (`fileContentUri`, which the plugin
 * uses itself: fileImports.create uploads through it and
 * fileImports.downloadErrorFile downloads through it). A secret keeps its key
 * with `[REDACTED]`, so the answer still matches its schema; a link is left
 * out. A field whose values the spec lists (`elevationToken`: `Full`) is not
 * a secret.
 */
// `unknown` because the answer is untrusted JSON until its schema parses it.
export function redactMicrosoftSentinelOutput(
	value: unknown,
	schema?: unknown,
): unknown {
	return redactCredentials(value, schema, {
		definitions: (name) => microsoftsentinelDefinitions[name],
		drop: (key) => key === 'fileContentUri',
		secret: (key, parent, path) => {
			const lower = key.toLowerCase();
			return (
				lower === 'webhookurl' ||
				(parent.toLowerCase() === 'repositoryaccess' &&
					(lower === 'code' || lower === 'token')) ||
				(path.some((part) => part.toLowerCase() === 'auth') &&
					AUTH_MAP.test(key))
			);
		},
	});
}

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Sentinel bodies carry the
 * account's data (incidents, watchlist rows, KQL queries, connector
 * credentials), so the error is rebuilt without it, without request headers
 * (the access token) and without path and query values, keeping the status
 * and rate-limit fields the error handlers read. Text the call sent is
 * scrubbed from the error body when ARM quotes it back, except short values,
 * numbers, the api-version and the values an input takes from a documented
 * list: they are not secrets and the reason needs them (Y49). Resource names
 * in the path stay: ARM's "not found" reasons name them.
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
	const message = microsoftSentinelErrorMessage(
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
 * The reason in an ARM error body (`ErrorResponse` from Azure's common types:
 * `{ error: { code, message, target, details[], additionalInfo[] } }`, also
 * sent without the `error` wrapper by some routes): the code and message, then
 * the target and each of `details` (its own code, target and message). An
 * OAuth-style body (`error`, `error_description`) and plain text count too,
 * unless the text is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function microsoftSentinelErrorMessage(
	status: number,
	statusText: string,
	body: unknown,
): string {
	const outer = recordOf(body) ?? {};
	const fields = recordOf(outer.error) ?? outer;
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
	const target = textOf(fields.target);
	if (target) extra.push(`target ${target}`);
	if (Array.isArray(fields.details)) {
		for (const item of fields.details.slice(0, 5)) {
			const detail = recordOf(item);
			const detailText = [
				textOf(detail?.code),
				textOf(detail?.target) ? `(${textOf(detail?.target)})` : undefined,
				textOf(detail?.message),
			]
				.filter(Boolean)
				.join(' ');
			if (detailText) extra.push(detailText);
		}
	}
	const detail = reason || statusText || 'request failed';
	const text = `Sentinel ${status}: ${code && !detail.startsWith(code) ? `${code} ` : ''}${detail}${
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
 * Inputs whose values are column names of a query or a watchlist: Sentinel's
 * reasons name them ("column 'UserPrincipalName' is not in the query
 * results"), and the agent needs them to fix the KQL. `customDetails` maps a
 * detail to a column, so its values are columns too.
 */
const COLUMN_KEYS = new Set([
	'itemsSearchKey',
	'columnName',
	'alertSeverityColumnName',
	'alertTacticsColumnName',
	'customDetails',
	'groupByCustomDetails',
]);

/**
 * The strings the call sent (JSON body and query values), longest first. Keys
 * and numbers are never scrubbed (field names and limits are what a reason
 * quotes); a string under a secret-looking key is scrubbed at any length.
 */
function sentStrings(request: ApiError['request']): SentString[] {
	const found = new Map<string, boolean>();
	const add = (value: string, secret: boolean) => {
		// Never a value without a letter or digit, which would match all over
		// the reason (Y91, Y106), nor a duration (`PT5H`): no secret, and the
		// reason needs it.
		if (
			isScrubbable(value) &&
			(secret || value.length >= MIN_SCRUB_LENGTH) &&
			!found.has(value)
		) {
			found.set(value, value.length < WHOLE_WORD_BELOW);
		}
	};
	// `unknown` because the sent values are any validated JSON.
	const visit = (value: unknown, depth: number, secret: boolean) => {
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			add(value, secret);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, secret);
			return;
		}
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				const isSecret = !isLabelKey(key) && (secret || isSecretKey(key));
				// Column names are what a rule or watchlist reason is about (Y49).
				if (!isSecret && COLUMN_KEYS.has(key)) continue;
				// A watchlist's CSV: its header line names columns, the rows are data.
				if (!isSecret && key === 'rawContent' && typeof inner === 'string') {
					for (const line of inner.split(/\r?\n/).slice(1)) add(line, false);
					continue;
				}
				// A secret container (`credentials`) hides what it holds, except its labels.
				visit(inner, depth + 1, isSecret);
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
	// The api-version is the plugin's own, not data the caller sent.
	const { 'api-version': _version, ...query } = request.query ?? {};
	visit(query, 0, false);
	return [...found].map(([text, wholeWord]) => ({ text, wholeWord }));
}

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** An email address: a reason can name a person the call never sent. */
const EMAIL =
	/(?<![A-Za-z0-9._%+-])[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;

/** Microsoft's own addresses and hosts (`support@microsoft.com`, `management.azure.com`): kept (Y97). */
const VENDOR_ADDRESS =
	/(?:[A-Za-z0-9._%+-]+@)?(?:[A-Za-z0-9-]+\.)*(?:microsoft|azure|windows)\.(?:com|net)\b/g;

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
	return `${MICROSOFTSENTINEL_API_BASE}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}
