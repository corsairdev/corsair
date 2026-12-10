import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	BinaryResponse,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * The Microsoft Fabric REST API (learn.microsoft.com/rest/api/fabric): every
 * route lives under `https://api.fabric.microsoft.com/v1` (admin routes under
 * `/v1/admin`) and takes a Microsoft Entra access token as a Bearer token.
 */
export const MICROSOFTFABRIC_API_BASE = 'https://api.fabric.microsoft.com';

/**
 * The longest one call waits. Fabric documents no time limit for a call;
 * slow work (item definitions, deployments, jobs) runs in the background and
 * answers 202 at once, so two minutes is generous for the rest.
 */
export const MICROSOFTFABRIC_TIMEOUT_MS = 120_000;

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
export type MicrosoftFabricCallContext = { key: string };

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked. A shortcut or file path is one value too.
 */
export function encodeMicrosoftFabricPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Fabric path value');
	}
	return encodeURIComponent(value);
}

export type MicrosoftFabricHttpMethod =
	| 'GET'
	| 'POST'
	| 'PUT'
	| 'PATCH'
	| 'DELETE';

export type MicrosoftFabricRequest = {
	method: MicrosoftFabricHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value, text, or a Blob for a file upload. */
	// `unknown` because a JSON body is any validated value.
	body?: unknown;
	/** The content type of a raw body. */
	mediaType?: string;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	/**
	 * The header a 202 Accepted answer carries (`x-ms-operation-id`, or
	 * `location` for a job instance): when present it is returned instead of
	 * the body.
	 */
	acceptedHeader?: string;
	/**
	 * Values the input only takes from a documented list (enums): never
	 * scrubbed from an error, since Fabric's reason may name the value it
	 * refused.
	 */
	documented?: ReadonlySet<string>;
};

export type MicrosoftFabricAnswer = {
	/** The body of a 2xx (empty for 202 and 204). */
	body?: BinaryResponse;
	/** The `acceptedHeader` value of a 202. */
	accepted?: string;
};

function configFor(key: string) {
	return {
		BASE: MICROSOFTFABRIC_API_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeMicrosoftFabricPathValue,
		TIMEOUT: MICROSOFTFABRIC_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core sleeps any `Retry-After` in full, however long, so it sends each
 * request once (`maxRetries: 0`) and `makeMicrosoftFabricRequest` retries a
 * 429 itself. Fabric's throttling guide: a 429 comes with `Retry-After` in
 * seconds, and the client "should wait for the specified period of time"
 * before retrying. Three retries at most and a minute of waiting in all (Y64);
 * a `Retry-After` that would take the wait past a minute fails at once, so the
 * 429 reaches the caller with its `retryAfter`. A 429 is refused before Fabric
 * runs the request, so writes are retried too (R8).
 */
export const MICROSOFTFABRIC_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 30_000,
	backoffMultiplier: 1,
	headerNames: {
		retryAfter: 'retry-after',
	},
};

export const MICROSOFTFABRIC_MAX_RETRIES = 3;
export const MICROSOFTFABRIC_MAX_TOTAL_WAIT_MS = 60_000;
/** The wait when a 429 has no `Retry-After` (Fabric documents one on every 429). */
export const MICROSOFTFABRIC_DEFAULT_WAIT_MS = 30_000;

/**
 * The wait before retrying, or undefined when the call must not be retried:
 * not a 429, out of retries, or past the minute of waiting a call may spend.
 */
export function microsoftFabricRetryWaitMs(
	error: ApiError,
	attempt: number,
	waited: number,
): number | undefined {
	if (error.status !== 429 || attempt > MICROSOFTFABRIC_MAX_RETRIES)
		return undefined;
	const wait = error.retryAfter ?? MICROSOFTFABRIC_DEFAULT_WAIT_MS;
	return waited + wait > MICROSOFTFABRIC_MAX_TOTAL_WAIT_MS ? undefined : wait;
}

function mediaTypeFor(options: MicrosoftFabricRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	if (options.body === undefined) return undefined;
	if (typeof Blob !== 'undefined' && options.body instanceof Blob) {
		return 'application/octet-stream';
	}
	return 'application/json';
}

// `unknown` because the value came from core's transport.
function isBinaryResponse(value: unknown): value is BinaryResponse {
	return (
		typeof value === 'object' &&
		value !== null &&
		'bytes' in value &&
		value.bytes instanceof Uint8Array
	);
}

/**
 * Sends one Fabric call through core's transport and returns the 2xx body as
 * bytes, or the 202's accepted header. Retries a 429 as
 * `microsoftFabricRetryWaitMs` allows and raises `ApiError` with the status
 * and Fabric's reason.
 */
export async function makeMicrosoftFabricRequest(
	ctx: MicrosoftFabricCallContext,
	options: MicrosoftFabricRequest,
): Promise<MicrosoftFabricAnswer> {
	if (!ctx.key) throw new AuthMissingError('microsoftfabric', 'api_key');
	const config = configFor(ctx.key);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
		responseType: 'binary',
		...(options.acceptedHeader
			? { responseHeader: options.acceptedHeader }
			: {}),
	};
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		try {
			const answer = await request<unknown>(config, requestOptions, {
				rateLimitConfig: MICROSOFTFABRIC_RATE_LIMIT_CONFIG,
			});
			if (typeof answer === 'string' && answer.length > 0) {
				return { accepted: answer };
			}
			return isBinaryResponse(answer) ? { body: answer } : {};
		} catch (error) {
			const wait =
				error instanceof ApiError
					? microsoftFabricRetryWaitMs(error, attempt, waited)
					: undefined;
			if (wait !== undefined) {
				waited += wait;
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			if (error instanceof ApiError) {
				throw withoutRequestData(error, ctx.key, options.documented);
			}
			throw error;
		}
	}
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Fabric bodies carry the
 * account's data (item definitions, connection credentials, queries), so the
 * error is rebuilt without it, without request headers (the access token) and
 * without path and query values, keeping the status and rate-limit fields the
 * error handlers read. Text the call sent is scrubbed from the error body when
 * Fabric quotes it back, except short values, numbers and the values an input
 * takes from a documented list: they are not secrets and the reason needs them
 * (Y49).
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	documented: ReadonlySet<string> = new Set(),
): ApiError {
	const sent: SentString[] = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sentStrings(error.request).filter((item) => !documented.has(item.text)),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(error.body, sent);
	const message = microsoftFabricErrorMessage(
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
			url: routeUrl(error.url, error.request.url),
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
 * The reason in a Fabric error body (the `ErrorResponse` every route
 * documents): `errorCode` and `message`, then each of `moreDetails` (its own
 * code and message), the related resource, whether Fabric says a retry can
 * work (`isRetriable`) and the `requestId` support asks for. An OAuth-style
 * body (`error`, `error_description`) and plain text count too, unless the
 * text is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function microsoftFabricErrorMessage(
	status: number,
	statusText: string,
	body: unknown,
): string {
	const fields = recordOf(body) ?? {};
	const code = textOf(fields.errorCode) ?? textOf(fields.error);
	let reason =
		textOf(fields.message) ??
		textOf(fields.error_description) ??
		textOf(fields.Message);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const extra: string[] = [];
	if (Array.isArray(fields.moreDetails)) {
		for (const item of fields.moreDetails.slice(0, 5)) {
			const detail = recordOf(item);
			const detailText = [textOf(detail?.errorCode), textOf(detail?.message)]
				.filter(Boolean)
				.join(' ');
			if (detailText) extra.push(detailText);
		}
	}
	const related = recordOf(fields.relatedResource);
	if (related) {
		const resource = [textOf(related.resourceType), textOf(related.resourceId)]
			.filter(Boolean)
			.join(' ');
		if (resource) extra.push(`resource: ${resource}`);
	}
	if (typeof fields.isRetriable === 'boolean') {
		extra.push(fields.isRetriable ? 'retriable' : 'not retriable');
	}
	const requestId = textOf(fields.requestId);
	if (requestId) extra.push(`request id ${requestId}`);
	const detail = reason || statusText || 'request failed';
	const text = `Fabric ${status}: ${code && !detail.startsWith(code) ? `${code} ` : ''}${detail}${
		extra.length > 0 ? ` (${extra.join('; ')})` : ''
	}`;
	return text.length > 700 ? `${text.slice(0, 697)}...` : text;
}

/** Strings shorter than this are matched as whole words only. */
const WHOLE_WORD_BELOW = 6;
/** Values this short are never scrubbed (Y49 addendum: not secrets, and the reason needs them). */
const MIN_SCRUB_LENGTH = 3;
/** Key words that name a secret on their own (`password`, `clientSecret`, `accessToken`). */
const SECRET_WORDS = new Set([
	'password',
	'passwd',
	'passphrase',
	'passcode',
	'secret',
	'secrets',
	'token',
	'credential',
	'credentials',
	'signature',
	'sas',
	'otp',
	'pin',
]);
/** Words before `key` that make it a secret (`apiKey`, `accountKey`), unlike `partitionKey`. */
const SECRET_KEY_OWNERS = new Set([
	'api',
	'access',
	'account',
	'shared',
	'private',
	'storage',
	'subscription',
	'master',
	'primary',
	'secondary',
]);
/** A last word that names a label of a secret, not the secret (`credentialType`, `tokenExpiry`). */
const LABEL_WORDS = new Set([
	'type',
	'kind',
	'name',
	'id',
	'enabled',
	'expiry',
	'expires',
	'expiration',
	'count',
	'length',
	'format',
	'version',
]);
/** Words that make a `token` a pagination cursor, not a credential (`continuationToken`). */
const CURSOR_WORDS = new Set(['continuation', 'next', 'page', 'skip', 'max']);

function keyWords(key: string): string[] {
	return key
		.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
		.replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter(Boolean);
}

/** A key that labels a secret (type, name, expiry): its value is never scrubbed as a secret. */
function isLabelKey(key: string): boolean {
	const words = keyWords(key);
	return words.length > 1 && LABEL_WORDS.has(words[words.length - 1] ?? '');
}

/**
 * Whether a key's value is a secret, matched on whole key words (Y78):
 * `clientSecret`, `access_token`, `apiKey`, `connectionString` are; `max_tokens`,
 * `continuationToken`, `partitionKey`, `keyword`, `credentialType` are not.
 */
export function isSecretKey(key: string): boolean {
	const words = keyWords(key);
	if (words.length === 0 || isLabelKey(key)) return false;
	if (words.some((word) => CURSOR_WORDS.has(word))) return false;
	if (words.some((word) => SECRET_WORDS.has(word))) return true;
	const last = words.length - 1;
	if (words[last] === 'key' && SECRET_KEY_OWNERS.has(words[last - 1] ?? ''))
		return true;
	if (words[last] === 'apikey' || words[last] === 'accesskey') return true;
	return words.includes('connection') && words[last] === 'string';
}

type SentString = { text: string; wholeWord: boolean };

/**
 * The strings the call sent (JSON body and query values), longest first. Keys
 * and numbers are never scrubbed (field names and limits are what a reason
 * quotes); a string under a secret-looking key is scrubbed at any length.
 */
function sentStrings(request: ApiError['request']): SentString[] {
	const found = new Map<string, boolean>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (value: unknown, depth: number, secret: boolean) => {
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			if ((secret || value.length >= MIN_SCRUB_LENGTH) && !found.has(value)) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, secret);
			return;
		}
		if (typeof Blob !== 'undefined' && value instanceof Blob) return;
		if (value instanceof Uint8Array || value instanceof ArrayBuffer) return;
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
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
			// A text body (markdown) is sent as is.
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

function scrubText(text: string, sent: readonly SentString[]): string {
	const marks: { start: number; end: number; label: string }[] = [];
	for (const match of text.matchAll(EMAIL)) {
		const at = match.index ?? 0;
		marks.push({ start: at, end: at + match[0].length, label: '[email]' });
	}
	for (const item of sent) {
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
 * `.../v1/workspaces/{workspaceId}/items?[REDACTED]`.
 */
export function routeUrl(url: string, route: string | undefined): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		const mark = url.indexOf('?');
		return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
	}
	return `${MICROSOFTFABRIC_API_BASE}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}
