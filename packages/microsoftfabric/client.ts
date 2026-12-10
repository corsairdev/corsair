import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, BinaryResponse } from 'corsair/http';
import { ApiError } from 'corsair/http';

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

/**
 * A path value that spans segments (`dags/example_dag.py`,
 * `Files/folder/name`): each segment is encoded and the `/` kept, as Fabric's
 * own samples send it (Y85). An empty, `.` or `..` segment is refused, so a
 * value can't climb to another route.
 */
export function encodeMicrosoftFabricPathSegments(value: string): string {
	return value
		.split('/')
		.map((segment) => encodeMicrosoftFabricPathValue(segment))
		.join('/');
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
	/** Path values that span segments (see `encodeMicrosoftFabricPathSegments`). */
	segmentParameters?: ReadonlySet<string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value, text, or a Blob for a file upload. */
	// `unknown` because a JSON body is any validated value.
	body?: unknown;
	/** The content type of a raw body. */
	mediaType?: string;
	/**
	 * Values the input only takes from a documented list (enums): never
	 * scrubbed from an error, since Fabric's reason may name the value it
	 * refused.
	 */
	documented?: ReadonlySet<string>;
};

export type MicrosoftFabricAnswer = {
	status: number;
	/** The 2xx body as bytes (empty for most 202s and every 204). */
	body: BinaryResponse;
	/** `x-ms-operation-id`: the long-running operation a 202 started. */
	operationId?: string;
	/** `Location`: the operation state or job instance a 202 points at. */
	location?: string;
	/** `Retry-After` in seconds: how long a 202 asks to wait before polling. */
	retryAfterSeconds?: number;
	/** `ETag`: the version the matching `If-Match` input takes. */
	etag?: string;
};

/**
 * Fabric throttles per caller and API and answers 429 with `Retry-After` in
 * seconds; the client "should wait for the specified period of time" before
 * retrying. Three retries at most and a minute of waiting in all (Y64); a
 * `Retry-After` that would take the wait past a minute fails at once, so the
 * 429 reaches the caller with its `retryAfter`. A 429 is refused before Fabric
 * runs the request, so writes are retried too (R8).
 */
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
export function microsoftFabricQueryString(
	query: Record<string, unknown> | undefined,
): string {
	const parts: string[] = [];
	const add = (key: string, value: unknown) => {
		if (value === undefined || value === null) return;
		if (Array.isArray(value)) {
			for (const item of value) add(key, item);
		} else if (typeof value === 'object') {
			for (const [inner, item] of Object.entries(value))
				add(`${key}[${inner}]`, item);
		} else {
			parts.push(
				`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`,
			);
		}
	};
	for (const [key, value] of Object.entries(query ?? {})) add(key, value);
	return parts.length > 0 ? `?${parts.join('&')}` : '';
}

/** The full URL: the route filled with its encoded path values, then the query. */
export function microsoftFabricUrl(options: MicrosoftFabricRequest): string {
	const path = options.path.replace(/\{([^}]+)\}/g, (_, name: string) => {
		const value = options.pathParameters?.[name];
		if (value === undefined)
			throw new Error(`Fabric path value ${name} is missing`);
		return options.segmentParameters?.has(name)
			? encodeMicrosoftFabricPathSegments(value)
			: encodeMicrosoftFabricPathValue(value);
	});
	return `${MICROSOFTFABRIC_API_BASE}${path}${microsoftFabricQueryString(options.query)}`;
}

/** The request body and its content type, as core would send them. */
function bodyFor(options: MicrosoftFabricRequest): {
	body?: string | Blob;
	type?: string;
} {
	if (options.body === undefined) return {};
	if (typeof Blob !== 'undefined' && options.body instanceof Blob) {
		return {
			body: options.body,
			type: options.mediaType ?? 'application/octet-stream',
		};
	}
	if (
		typeof options.body === 'string' &&
		options.mediaType &&
		!options.mediaType.includes('json')
	) {
		return { body: options.body, type: options.mediaType };
	}
	return { body: JSON.stringify(options.body), type: 'application/json' };
}

/**
 * Sends one Fabric call and returns the 2xx status, body and the headers the
 * caller needs (a 202's `x-ms-operation-id`, `Location` and `Retry-After`,
 * and `ETag`). Core's `request()` returns one header in place of the body on
 * any 2xx and no status, so a quick 200 from a long-running route would lose
 * its body; this call reads the answer itself. Retries a 429 as
 * `microsoftFabricRetryWaitMs` allows and raises `ApiError` with the status
 * and Fabric's reason, without the call's data.
 */
export async function makeMicrosoftFabricRequest(
	ctx: MicrosoftFabricCallContext,
	options: MicrosoftFabricRequest,
): Promise<MicrosoftFabricAnswer> {
	if (!ctx.key) throw new AuthMissingError('microsoftfabric', 'api_key');
	const url = microsoftFabricUrl(options);
	const { body, type } = bodyFor(options);
	const headers: Record<string, string> = {
		Accept: 'application/json',
		...(type ? { 'Content-Type': type } : {}),
		...options.headers,
		Authorization: `Bearer ${ctx.key}`,
	};
	// What the error keeps of the call: the route template, never its values.
	const sentRequest: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		body: options.body,
	};
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(url, {
			method: options.method,
			headers,
			body,
			redirect: 'error',
			signal: AbortSignal.timeout(MICROSOFTFABRIC_TIMEOUT_MS),
		}).catch((error: unknown) => {
			// The transport's own reason (DNS, TLS, refused), never the URL.
			throw new Error(
				error instanceof Error && error.name === 'TimeoutError'
					? `Fabric ${options.method} timed out after ${MICROSOFTFABRIC_TIMEOUT_MS / 1000} s`
					: `Could not reach the Fabric API: ${error instanceof Error ? error.message : String(error)}`,
			);
		});
		const header = (name: string) => response.headers.get(name) ?? undefined;
		if (response.ok) {
			const retry = retryAfterSeconds(response.headers.get('retry-after'));
			return {
				status: response.status,
				body: {
					bytes: new Uint8Array(await response.arrayBuffer()),
					contentType: response.headers.get('content-type'),
				},
				...(header('x-ms-operation-id')
					? { operationId: header('x-ms-operation-id') }
					: {}),
				...(header('location') ? { location: header('location') } : {}),
				...(retry !== undefined ? { retryAfterSeconds: retry } : {}),
				...(header('etag') ? { etag: header('etag') } : {}),
			};
		}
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
			`Fabric ${response.status}`,
			retry !== undefined ? { retryAfter: retry * 1000 } : undefined,
		);
		const wait = microsoftFabricRetryWaitMs(error, attempt, waited);
		if (wait !== undefined) {
			waited += wait;
			await new Promise((done) => setTimeout(done, wait));
			continue;
		}
		throw withoutRequestData(error, ctx.key, options.documented);
	}
}

const REDACTED = '[REDACTED]';

/**
 * Keys whose values Fabric issues as credentials, beyond what `isSecretKey`
 * finds by name: an eventstream connection's `accessKeys` (Event Hubs SAS
 * keys), `*ConnectionString` (`Endpoint=sb://…;SharedAccessKey=…`) and Kafka's
 * `saslJaasConfig`, which embeds the same connection string.
 */
const VENDOR_SECRET_KEY = /^(accessKeys|saslJaasConfig)$|ConnectionString$/i;

/** A request header that carries a credential (`Authorization`, `x-api-key`, `*token*`). */
const SECRET_HEADER =
	/^(authorization|proxy-authorization|cookie)$|key$|token|secret|password|signature/i;

/**
 * What a Fabric answer never hands the caller (Y84): the keys and connection
 * strings above, any value under a secret-looking key (`isSecretKey`), and the
 * value of a secret header in an HTTP source's `requestHeaders`. Each keeps
 * its key with `[REDACTED]`, so the answer still matches its schema.
 */
// `unknown` because the answer is untrusted JSON until its schema parses it.
export function redactMicrosoftFabricOutput(
	value: unknown,
	depth = 0,
	inSecret = false,
): unknown {
	if (depth > 64 || typeof value !== 'object' || value === null) return value;
	if (Array.isArray(value)) {
		return value.map((item) =>
			redactMicrosoftFabricOutput(item, depth + 1, inSecret),
		);
	}
	// `unknown` because each field keeps its own type.
	const result: Record<string, unknown> = {};
	for (const [key, inner] of Object.entries(value)) {
		const label = isLabelKey(key);
		const secret =
			!label && (inSecret || VENDOR_SECRET_KEY.test(key) || isSecretKey(key));
		if (typeof inner === 'string') {
			result[key] = secret ? REDACTED : inner;
		} else if (key === 'requestHeaders' && Array.isArray(inner)) {
			result[key] = inner.map((header) => {
				const name = (header as { key?: unknown })?.key;
				return typeof name === 'string' && SECRET_HEADER.test(name)
					? { ...(header as Record<string, unknown>), value: REDACTED }
					: redactMicrosoftFabricOutput(header, depth + 1, inSecret);
			});
		} else if (Array.isArray(inner) && secret) {
			result[key] = redactStrings(inner);
		} else {
			// A secret container (`accessKeys`, `credentials`) hides the strings
			// it holds, except its labels; a reference object keeps its ids.
			result[key] = redactMicrosoftFabricOutput(inner, depth + 1, secret);
		}
	}
	return result;
}

/** Every string in a secret value becomes `[REDACTED]`; its shape stays. */
// `unknown` because a secret can be a string or a map of them.
function redactStrings(value: unknown): unknown {
	if (typeof value === 'string') return REDACTED;
	if (Array.isArray(value)) return value.map(redactStrings);
	if (typeof value === 'object' && value !== null) {
		return Object.fromEntries(
			Object.entries(value).map(([key, inner]) => [key, redactStrings(inner)]),
		);
	}
	return value;
}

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
	'types',
	'time',
	'date',
	'encryption',
	'reference',
]);
/**
 * Words that make a key ordinary: a pagination cursor (`continuationToken`),
 * an ML model's input or output signature (`inputSignature`).
 */
const CURSOR_WORDS = new Set([
	'continuation',
	'next',
	'page',
	'skip',
	'max',
	'input',
	'output',
]);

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
	return (
		words.length > 1 &&
		(LABEL_WORDS.has(words[words.length - 1] ?? '') || words.includes('types'))
	);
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
/**
 * Fields whose values are Fabric's own vocabulary (`Lakehouse`, `ipynb`,
 * `DefaultJob`), quoted back by its reasons: never scrubbed (Y49, Y81), even
 * where the spec types them as plain strings.
 */
const VOCABULARY_KEYS = new Set(['type', 'format', 'jobType', 'itemType']);

/** OneLake's two roots, which every shortcut path starts with and reasons name. */
const KEPT_VALUES = new Set(['Files', 'Tables']);

function sentStrings(request: ApiError['request']): SentString[] {
	const found = new Map<string, boolean>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (value: unknown, depth: number, secret: boolean) => {
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			// Never an empty string: it would match everywhere (Y91).
			if (
				value.length > 0 &&
				(secret || value.length >= MIN_SCRUB_LENGTH) &&
				!KEPT_VALUES.has(value) &&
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
		if (typeof Blob !== 'undefined' && value instanceof Blob) return;
		if (value instanceof Uint8Array || value instanceof ArrayBuffer) return;
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				// An item type, definition format or job type is vocabulary, not data.
				if (VOCABULARY_KEYS.has(key)) continue;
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

/** Microsoft's own addresses and hosts (`support@microsoft.com`): kept, whatever the call sent (Y97). */
const VENDOR_ADDRESS =
	/(?:[A-Za-z0-9._%+-]+@)?(?:[A-Za-z0-9-]+\.)*(?:microsoft|fabric\.microsoft|powerbi)\.com\b/g;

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
		if (!item.text) continue;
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
 * `.../v1/workspaces/{workspaceId}/items?[REDACTED]`.
 */
export function routeUrl(url: string, route: string | undefined): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		const mark = url.indexOf('?');
		return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
	}
	return `${MICROSOFTFABRIC_API_BASE}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}
