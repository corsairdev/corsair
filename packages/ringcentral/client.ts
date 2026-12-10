import { createHash } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * RingCentral's HTTP API (https://developers.ringcentral.com/api-reference). Every route takes an access token (minted
 * from a JWT credential or an OAuth sign-in) as a Bearer token in the `Authorization` header.
 */
export const RINGCENTRAL_API_BASE = 'https://platform.ringcentral.com';

/**
 * The host RingCentral serves recordings, greetings, prompts, profile images
 * and message attachments from (the spec's "Production Media entry point";
 * guide/basics/media). The same access token works there.
 */
export const RINGCENTRAL_MEDIA_BASE = 'https://media.ringcentral.com';

/** The operations the spec marks `x-media-api`: they go to the media host. */
export const RINGCENTRAL_MEDIA_OPERATIONS: ReadonlySet<string> = new Set([
	'callRecordings.download',
	'companyGreetings.download',
	'userGreetings.download',
	'profileImage.downloadScaled',
	'messages.downloadAttachment',
	'ivrPrompts.download',
]);

export const RINGCENTRAL_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const RINGCENTRAL_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type RingCentralCallContext = {
	key: string;
	options: object;
	/**
	 * Names the account behind `key` (set by the keyBuilder): its rate-limit
	 * penalties outlive a token refresh. Without it the token itself does.
	 */
	_ringcentralAccount?: string;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeRingCentralPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid RingCentral path value');
	}
	return encodeURIComponent(value);
}

export type RingCentralHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type RingCentralRequest = {
	method: RingCentralHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value or a multipart form. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** The content type of a raw body. */
	mediaType?: string;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	/** Sends the call to the media host instead of the API host. */
	media?: boolean;
	/**
	 * The call may be sent again after a 503 (a GET, or a POST that only
	 * queries: `RINGCENTRAL_RETRYABLE_POSTS`). Set per operation, apart from
	 * its risk level.
	 */
	retryable?: boolean;
	/**
	 * The route an error names instead of the one called: `media.download`
	 * calls a path taken from a link, which can name a recording or export.
	 */
	errorRoute?: string;
	/**
	 * Values the transport can't see and that have no field name: the parts
	 * of a `media.download` link. Scrubbed from error bodies like the values
	 * sent.
	 */
	sensitive?: string[];
	/**
	 * The fields of an upload's `request.json` part (core reads text parts
	 * and file names, not the JSON part's bytes), scrubbed by their names like
	 * a JSON body's.
	 */
	formJson?: Record<string, unknown>;
	/**
	 * Per input field, the values it only takes from a documented list (its
	 * enums, constants and default): never scrubbed from an error when sent
	 * under that field, since RingCentral's reason names the value it refused.
	 * The same value sent under any other field is scrubbed (Y81).
	 */
	documented?: ReadonlyMap<string, ReadonlySet<string>>;
	/**
	 * The route's rate-limit group (`Light`, `Medium`, `Heavy`, `Auth`): after
	 * a 429, every call in the group with the same token waits out the
	 * penalty instead of restarting it.
	 */
	rateGroup?: string;
};

function configFor(base: string, key: string) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeRingCentralPathValue,
		TIMEOUT: RINGCENTRAL_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core sleeps any `Retry-After` in full, however long, so it sends each
 * request once (`maxRetries: 0`) and `makeRingCentralRequest` retries a 429
 * itself, as RingCentral's "Rate limits" guide asks: after `Retry-After`
 * (seconds), or with no header after the group's penalty interval, since "the
 * original request should be retried in 30 seconds or later" and "every new
 * request during the penalty interval restarts the penalty" (60 seconds by
 * default). Three retries at most and a minute of waiting in all, counted
 * across core's own retries of the same call; a `Retry-After` past that fails
 * at once, so the 429 reaches the caller with its `retryAfter`. The penalty
 * holds every call in the route's rate-limit group with the same token
 * (`penalties`), so a second call doesn't restart it. A 503 with
 * `Retry-After` is retried the same way, but only on a call that may be sent
 * again (`retryable`). Other statuses are not retried here: a write such as
 * an SMS or fax may already have gone out (core's SERVER_ERROR handler
 * retries reads on other 5xx).
 */
export const RINGCENTRAL_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 60_000,
	backoffMultiplier: 1,
	headerNames: {
		retryAfter: 'retry-after',
		remaining: 'x-rate-limit-remaining',
		limit: 'x-rate-limit-limit',
	},
};

/** How many times a 429 is retried. */
export const RINGCENTRAL_MAX_RETRIES = 3;

/** The longest wait before a retry; a longer `Retry-After` fails at once. */
export const RINGCENTRAL_MAX_RETRY_WAIT_MS = 60_000;

/** RingCentral's default penalty interval, waited when a 429 has no `Retry-After`. */
export const RINGCENTRAL_PENALTY_MS = 60_000;

/** The longest total wait across every retry of one call, so a call never blocks for minutes. */
export const RINGCENTRAL_MAX_TOTAL_WAIT_MS = 60_000;

/**
 * POST routes that only query (a search or a fetch sent as POST, with no
 * job or record behind it), so sending one again is safe. Every GET is.
 */
export const RINGCENTRAL_RETRYABLE_POSTS: ReadonlySet<string> = new Set([
	'analytics.aggregateCalls',
	'analytics.callsTimeline',
	'auditTrail.search',
	'directory.search',
	'phoneNumbers.parse',
	'scimUsers.search',
	'switches.validateMany',
	'wirelessPoints.validateMany',
]);

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried. A 429 waits `Retry-After`, else the penalty interval. A 503 on a
 * call that may be sent again waits its `Retry-After` too: RingCentral's
 * errors guide asks clients to "retry in an indicated interval returned in
 * the `Retry-After` header" for both (a 503 without the header is left to
 * core's backoff for reads). Three retries at most, no single wait past a
 * minute, and no more than a minute in all (`waitedMs` so far).
 */
export function ringCentralRetryWaitMs(
	error: ApiError,
	attempt: number,
	options: { retryable?: boolean; waitedMs?: number } = {},
): number | undefined {
	if (attempt > RINGCENTRAL_MAX_RETRIES) return undefined;
	let wait: number;
	if (error.status === 429) {
		wait = error.retryAfter ?? RINGCENTRAL_PENALTY_MS;
	} else if (
		error.status === 503 &&
		options.retryable &&
		error.retryAfter !== undefined
	) {
		wait = error.retryAfter;
	} else {
		return undefined;
	}
	if (wait > RINGCENTRAL_MAX_RETRY_WAIT_MS) return undefined;
	if ((options.waitedMs ?? 0) + wait > RINGCENTRAL_MAX_TOTAL_WAIT_MS) {
		return undefined;
	}
	return wait;
}

/**
 * When each rate-limit group's penalty ends, per token (the token stands for
 * the app and user RingCentral counts against). The "Rate limits" guide:
 * "every new request during the penalty interval restarts the penalty", so
 * once a 429 names a wait, other calls in that group with the same token wait
 * it out too, or fail without being sent when the wait doesn't fit their
 * budget. Other groups and tokens are not held.
 */
const penalties = new Map<string, number>();

/** How many penalties are kept; ended ones go first, then the oldest. */
const MAX_PENALTIES = 1024;

/**
 * A penalty belongs to the account and the group. The account comes from the
 * keyBuilder (`_ringcentralAccount`), so a token refreshed after a 401 still
 * waits out the penalty its earlier token earned; a bare access token stands
 * for its own account.
 */
function penaltyBucket(
	ctx: RingCentralCallContext,
	group: string | undefined,
): string | undefined {
	if (!group) return undefined;
	const account =
		ctx._ringcentralAccount ??
		`token\n${createHash('sha256').update(ctx.key).digest('base64url')}`;
	return `${account}\n${group}`;
}

function holdBucket(bucket: string, waitMs: number): void {
	const until = Date.now() + waitMs;
	penalties.set(bucket, Math.max(penalties.get(bucket) ?? 0, until));
	if (penalties.size <= MAX_PENALTIES) return;
	const now = Date.now();
	for (const [name, end] of penalties) {
		if (end <= now) penalties.delete(name);
	}
	while (penalties.size > MAX_PENALTIES) {
		const oldest = penalties.keys().next().value;
		if (oldest === undefined) break;
		penalties.delete(oldest);
	}
}

/**
 * Retry waits a call has spent, kept on the call's ctx. Core runs the same
 * endpoint again with that ctx after a server error on a read, and with a
 * copy of it (`{ ...ctx, key }`) after a 401 refresh; the copy carries this
 * property along, so neither run starts a new minute (Y64).
 */
const SPENT_WAITS = Symbol('ringcentral.spentWaits');

function retryBudget(ctx: RingCentralCallContext): { waitedMs: number } {
	// `unknown` because the budget is a symbol-keyed property core never reads.
	const holder = ctx as unknown as Record<symbol, unknown>;
	const existing = holder[SPENT_WAITS];
	if (
		typeof existing === 'object' &&
		existing !== null &&
		'waitedMs' in existing
	) {
		return existing as { waitedMs: number };
	}
	const budget = { waitedMs: 0 };
	holder[SPENT_WAITS] = budget;
	return budget;
}

/** Clears the shared penalties (tests). */
export function resetRingCentralPenalties(): void {
	penalties.clear();
}

/**
 * Waits until the bucket's penalty ends, rechecking after each wait since
 * another call's 429 can move it. A wait that doesn't fit the call's budget
 * fails with a 429 that was never sent.
 */
async function waitOutPenalty(
	bucket: string,
	budget: { waitedMs: number },
	options: RingCentralRequest,
	base: string,
): Promise<void> {
	for (;;) {
		const until = penalties.get(bucket);
		if (until === undefined) return;
		const wait = until - Date.now();
		if (wait <= 0) {
			penalties.delete(bucket);
			return;
		}
		if (
			wait > RINGCENTRAL_MAX_RETRY_WAIT_MS ||
			budget.waitedMs + wait > RINGCENTRAL_MAX_TOTAL_WAIT_MS
		) {
			const seconds = Math.ceil(wait / 1000);
			throw new ApiError(
				{
					method: options.method,
					url: options.errorRoute ?? options.path,
					path: redactedValues(options.pathParameters),
					query: redactedValues(options.query),
				},
				{
					url: routeUrl(
						`${base}${options.path}`,
						options.errorRoute ?? options.path,
						base,
					),
					ok: false,
					status: 429,
					statusText: statusDescription(429),
					body: undefined,
				},
				`RingCentral 429: not sent; the ${options.rateGroup} rate-limit group is in its penalty interval for ${seconds} more seconds (a request now would restart it)`,
				{ retryAfter: wait },
			);
		}
		budget.waitedMs += wait;
		await new Promise((done) => setTimeout(done, wait));
	}
}

function mediaTypeFor(options: RingCentralRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	if (typeof FormData !== 'undefined' && body instanceof FormData) {
		return undefined;
	}
	return 'application/json';
}

/**
 * Sends one RingCentral call through core's transport; retries a 429 as
 * `ringCentralRetryWaitMs` allows and raises `ApiError` with the status.
 */
export async function makeRingCentralRequest(
	ctx: RingCentralCallContext,
	options: RingCentralRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('ringcentral', 'api_key');
	}
	const base = options.media ? RINGCENTRAL_MEDIA_BASE : RINGCENTRAL_API_BASE;
	const config = configFor(base, ctx.key);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType ? { responseType: options.responseType } : {}),
		// A 503 keeps its `Retry-After`, so a call that may be sent again waits it.
		includeServerRetryAfter: true,
	};
	const budget = retryBudget(ctx);
	const bucket = penaltyBucket(ctx, options.rateGroup);
	for (let attempt = 1; ; attempt++) {
		if (bucket) await waitOutPenalty(bucket, budget, options, base);
		try {
			return await request<unknown>(config, requestOptions, {
				rateLimitConfig: RINGCENTRAL_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			if (error instanceof ApiError && error.status === 429 && bucket) {
				holdBucket(bucket, error.retryAfter ?? RINGCENTRAL_PENALTY_MS);
			}
			const wait =
				error instanceof ApiError
					? ringCentralRetryWaitMs(error, attempt, {
							retryable: options.retryable,
							waitedMs: budget.waitedMs,
						})
					: undefined;
			if (wait !== undefined) {
				budget.waitedMs += wait;
				await new Promise((done) => setTimeout(done, wait));
				// The penalty this 429 set has ended; the check above sees a later one.
				continue;
			}
			if (error instanceof ApiError) {
				throw withoutRequestData(
					error,
					ctx.key,
					base,
					options.sensitive,
					options.documented,
					options.errorRoute,
					options.formJson,
				);
			}
			throw error;
		}
	}
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. RingCentral requests and responses carry private communications (messages, call logs, recordings, contacts and team chats) so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case RingCentral quotes them back, except values the input only
 * takes from a documented list (`documented`), which are not user data.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides RingCentral's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = RINGCENTRAL_API_BASE,
	sensitive: readonly string[] = [],
	documented: ReadonlyMap<string, ReadonlySet<string>> = new Map(),
	route: string | undefined = error.request.url,
	formJson?: Record<string, unknown>,
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		// The link parts the transport can't see; the same length rule as the
		// values it can (ids carry digits). They have no field, so no
		// documented value exempts them.
		...sensitive
			.filter(
				(text) =>
					HAS_WORD.test(text) &&
					(text.length >= SHORTEST_SCRUBBED || /\d/.test(text)),
			)
			.map((text) => ({
				text,
				wholeWord: text.length < WHOLE_WORD_BELOW,
			})),
		// A value stays only when every field it was sent under documents it:
		// `now` is `creationTimeTo`'s default, never a `pageToken`'s (Y81).
		...sentStrings(error.request, formJson)
			.filter(
				(entry) =>
					![...entry.fields].every((field) =>
						documented.get(field)?.has(entry.text),
					),
			)
			.map(({ text, wholeWord }) => ({ text, wholeWord })),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(error.body), sent);
	const message = ringcentralErrorMessage(
		error.status,
		statusDescription(error.status),
		body,
	);
	return new ApiError(
		{
			...error.request,
			url: route ?? error.request.url,
			body: error.request.body === undefined ? undefined : REDACTED,
			formData: undefined,
			headers: undefined,
			path: redactedValues(error.request.path),
			query: redactedValues(error.request.query),
		},
		{
			url: routeUrl(error.url, route, base),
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
	402: 'Payment Required',
	403: 'Forbidden',
	404: 'Not Found',
	405: 'Method Not Allowed',
	408: 'Request Timeout',
	409: 'Conflict',
	410: 'Gone',
	412: 'Precondition Failed',
	413: 'Payload Too Large',
	415: 'Unsupported Media Type',
	422: 'Unprocessable Entity',
	429: 'Too Many Requests',
	500: 'Internal Server Error',
	502: 'Bad Gateway',
	503: 'Service Unavailable',
	504: 'Gateway Timeout',
};

/** A fixed description of the status: the provider's status line can carry request data. */
export function statusDescription(status: number): string {
	return (
		STATUS_TEXT[status] ?? (status >= 500 ? 'Server Error' : 'Request Failed')
	);
}

/** A part of a validation entry's location: a field name or a list index. */
// `unknown` because the location list is untrusted provider JSON.
function isPathPart(part: unknown): part is string | number {
	return typeof part === 'string' || typeof part === 'number';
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
					? entry.loc
							.filter(isPathPart)
							.filter((part) => part !== 'body')
							.join('.')
					: typeof entry.path === 'string'
						? entry.path
						: Array.isArray(entry.path)
							? entry.path.filter(isPathPart).join('.')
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
 * Each listed error (guide/basics/errors: `{ errorCode, message, parameterName }`,
 * Engage Digital adds `details`) as `CODE message: details (parameter: name)`,
 * so a body with several errors keeps every code and the field each one names.
 */
// `unknown` because the list is untrusted provider JSON.
function listedErrors(value: unknown): string | undefined {
	if (!Array.isArray(value)) return undefined;
	const parts = value
		.map((item) => {
			if (typeof item === 'string') return item.trim() || undefined;
			if (typeof item !== 'object' || item === null) return undefined;
			// `unknown` because a listed error's fields are narrowed one by one.
			const entry = item as Record<string, unknown>;
			const code =
				typeof entry.errorCode === 'string' ? entry.errorCode : undefined;
			const message = textOf(entry.message) ?? textOf(entry.msg);
			if (!code && !message) return undefined;
			let text = [code, message].filter(Boolean).join(' ');
			const details = textOf(entry.details);
			if (details && details !== message) text += `: ${details}`;
			const parameter =
				typeof entry.parameterName === 'string'
					? entry.parameterName
					: undefined;
			if (parameter && !text.includes(parameter)) {
				text += ` (parameter: ${parameter})`;
			}
			return text;
		})
		.filter((part): part is string => typeof part === 'string')
		.slice(0, 5);
	return parts.length > 0 ? parts.join('; ') : undefined;
}

/** RingCentral's error code (`CMN-102`): top level, else the first listed error's. */
// `unknown` because an error body's fields are untrusted provider JSON.
function errorCodeOf(fields: Record<string, unknown>): string | undefined {
	const isCode = (value: unknown): value is string =>
		typeof value === 'string' && /^[A-Z]{2,5}-\d{2,4}$/.test(value);
	if (isCode(fields.errorCode)) return fields.errorCode;
	if (!Array.isArray(fields.errors)) return undefined;
	for (const entry of fields.errors) {
		if (typeof entry !== 'object' || entry === null) continue;
		// `unknown` because a listed error's fields are narrowed one by one.
		const code = (entry as Record<string, unknown>).errorCode;
		if (isCode(code)) return code;
	}
	return undefined;
}

/**
 * The reason in a RingCentral error body (guide/basics/errors): the `errors`
 * list of `{ errorCode, message, parameterName }` (every entry), else the
 * top-level `message`; the token endpoint adds OAuth's `error` and
 * `error_description`, and the OAuth `error` code is kept in brackets. The
 * first error code leads the reason, since RingCentral asks clients to act on
 * the code. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function ringcentralErrorMessage(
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
		listedErrors(fields.errors) ??
		textOf(fields.message) ??
		textOf(fields.error_description) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const oauth = typeof fields.error === 'string' ? fields.error.trim() : '';
	if (reason && /^[a-z_]+$/.test(oauth) && !reason.includes(oauth)) {
		reason = `${reason} (${oauth})`;
	}
	const code = errorCodeOf(fields);
	const detail = reason || statusText || 'request failed';
	const text = `RingCentral ${status}: ${code && !detail.startsWith(code) ? `${code} ` : ''}${detail}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/**
 * Strings shorter than this are matched as whole words only, down to one
 * character (a last name `Q`), so they can't take out letters or digits
 * inside other words.
 */
const WHOLE_WORD_BELOW = 6;

/**
 * Sent strings shorter than this stay in an error unless they were sent as
 * an id or in the path: `a`, `is` and `US` are words of RingCentral's own
 * reason far more often than user data.
 */
const SHORTEST_SCRUBBED = 3;

/** A field name's segments, lower case: `phoneNumber` → phone, number; `api_key` → api, key. */
function segmentsOf(name: string): string[] {
	return name
		.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
		.replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
		.split(/[^A-Za-z0-9]+/)
		.filter(Boolean)
		.map((part) => part.toLowerCase());
}

/** Segments that make a field secret or personal wherever they appear. */
const SECRET_SEGMENTS: ReadonlySet<string> = new Set([
	'pass',
	'password',
	'passcode',
	'pin',
	'secret',
	'token',
	'credential',
	'credentials',
	'otp',
	'key',
	'phone',
	'email',
	'address',
	'to',
	'from',
]);

/** `…Number` names that count things rather than name a phone, fax or account. */
const COUNTING_NUMBERS: ReadonlySet<string> = new Set([
	'page',
	'per',
	'record',
	'records',
	'sequence',
	'version',
	'revision',
	'total',
	'max',
	'min',
	'row',
	'column',
	'port',
]);

/**
 * Field names whose numbers are scrubbed at any size (a phone number, a
 * code). Matched on whole name segments, so `apiKey`, `accessToken`,
 * `phoneNumber` and `verificationCode` count, and `keyword`, `perPage`,
 * `pageNumber`, `countryCode` and `maxTokens` don't.
 */
export function isRingCentralSecretField(name: string): boolean {
	const segments = segmentsOf(name);
	const last = segments.at(-1);
	const before = segments.at(-2);
	if (last === 'tokens' && before === 'max') return false;
	if (segments.some((part) => SECRET_SEGMENTS.has(part))) return true;
	if (last === 'number') return !before || !COUNTING_NUMBERS.has(before);
	if (last === 'code') {
		return (
			before === 'verification' ||
			before === 'verify' ||
			before === 'auth' ||
			before === 'security' ||
			before === 'access'
		);
	}
	return false;
}

/** An id field: `id`, `ids` or a name ending in `Id`/`_id`/`Ids`. */
function isIdField(name: string): boolean {
	const last = segmentsOf(name).at(-1);
	return last === 'id' || last === 'ids';
}

type SentString = { text: string; wholeWord: boolean };

/**
 * A value with no letter or digit (`' '`, `-`, `""`) is never matched: it
 * appears all over RingCentral's own reason and would garble it (Y91, Y106).
 */
const HAS_WORD = /[\p{L}\p{N}]/u;

/**
 * Every string this call sent (JSON body, an upload's `request.json` fields,
 * query values, path values), longest first, so a message that quotes one
 * back loses it while keeping its reason. Any of them can be user data (a
 * note, a name), so length doesn't exempt one, except values of one or two
 * characters outside ids and the path; short ones are matched as whole
 * words, so they can't take out letters or digits inside other words. Each
 * keeps the field names it was sent under, for the documented-value check.
 */
function sentStrings(
	request: ApiError['request'],
	formJson?: Record<string, unknown>,
): Array<SentString & { fields: Set<string> }> {
	const found = new Map<string, { wholeWord: boolean; fields: Set<string> }>();
	const add = (text: string, wholeWord: boolean, field: string | undefined) => {
		const entry = found.get(text) ?? { wholeWord, fields: new Set<string>() };
		// A value sent without a field name is never exempt.
		entry.fields.add(field ?? '');
		found.set(text, entry);
	};
	// `unknown` because the sent values are any validated JSON.
	const visit = (
		value: unknown,
		depth: number,
		secret: boolean,
		field?: string,
		idField = false,
	) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			const kept = value.length < SHORTEST_SCRUBBED && !idField && !secret;
			if (HAS_WORD.test(value) && !kept) {
				add(value, value.length < WHOLE_WORD_BELOW, field);
			}
			return;
		}
		// A number is scrubbed only as an identifier or a secret (`messageId`,
		// `pin`, `phoneNumber`); durations, amounts and page sizes are not, so
		// RingCentral's reason keeps "40,000" whole instead of "[REDACTED],000" (Y98).
		if (typeof value === 'number' && (secret || idField)) {
			add(String(value), true, field);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) {
				visit(item, depth + 1, secret, field, idField);
			}
			return;
		}
		if (typeof FormData !== 'undefined' && value instanceof FormData) {
			// Text fields and file names; file contents are never read. The
			// `request.json` part's fields come in through `formJson`.
			value.forEach((entry, name) => {
				const partSecret = secret || isRingCentralSecretField(name);
				if (typeof entry === 'string') {
					visit(entry, depth + 1, partSecret, name, isIdField(name));
				} else if (typeof File !== 'undefined' && entry instanceof File) {
					visit(entry.name, depth + 1, partSecret);
				}
			});
			return;
		}
		if (value instanceof Uint8Array || value instanceof ArrayBuffer) return;
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				visit(
					inner,
					depth + 1,
					secret || isRingCentralSecretField(key),
					key,
					isIdField(key),
				);
			}
		}
	};
	visit(request.body, 0, false);
	visit(formJson, 0, false);
	visit(request.query, 0, false);
	// Path values by their names, like body fields: an id (`messageId`) or a
	// secret (`pin`) at any length, anything else from three characters.
	visit(request.path, 0, false);
	return [...found]
		.map(([text, { wholeWord, fields }]) => ({ text, wholeWord, fields }))
		.sort((a, b) => b.text.length - a.text.length);
}

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * An email address: a provider's error text can name a person the call never
 * sent. The lookbehind starts a match only at the start of a local part, so a
 * long run of letters with no `@` is scanned once, not from every position.
 */
const EMAIL =
	/(?<![A-Za-z0-9._%+-])[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;

/**
 * A phone number: `+` and 7 to 15 digits, or ten digits written
 * `(415) 555-0142`, `415-555-0142`, `415 555 0142` or `415.555.0142`. A
 * provider's error text can quote a number the call never sent (a matched
 * contact's phone). Each step takes one digit, so a long run of digits is
 * scanned once.
 */
const PHONE =
	/(?<![\w+])\+\d(?:[ .()-]{0,2}\d){6,14}(?!\d)|(?<![\w.-])(?:\(\d{3}\) ?|\d{3}[ .-])\d{3}[ .-]\d{4}(?![\w])/g;

/**
 * Patterns replaced whether the call sent them or not. When a pattern has a
 * capture group, the text it captured stays (a URL's host and path).
 */
const UNSENT: readonly (readonly [RegExp, string])[] = [
	[EMAIL, '[email]'],
	[PHONE, '[phone]'],
];

/**
 * Marks every sent string and every UNSENT match on the text as it came
 * back, then replaces each run of overlapping marks once, with the label of
 * its outermost mark. A sent value that holds an email still matches in
 * full, and an email that holds a sent value still goes whole.
 */
function scrubText(text: string, sent: SentString[]): string {
	const marks: { start: number; end: number; label: string }[] = [];
	for (const [pattern, label] of UNSENT) {
		for (const match of text.matchAll(pattern)) {
			const at = match.index ?? 0;
			marks.push({
				start: at + (match[1]?.length ?? 0),
				end: at + match[0].length,
				label,
			});
		}
	}
	for (const item of sent) {
		// An empty string matches at every index and never advances (Y91); a
		// value with no letter or digit would garble RingCentral's reason (Y106).
		if (!HAS_WORD.test(item.text)) continue;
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
	// Earliest first, and the longest of those, so a run starts on its outermost mark.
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

/**
 * Replaces every sent string inside an error body with [REDACTED], and every
 * email address and phone number with [email] / [phone], sent or not.
 */
// `unknown` because the error body is untrusted provider JSON.
function scrubSent(value: unknown, sent: SentString[], depth = 0): unknown {
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (typeof value === 'string') return scrubText(value, sent);
	if (Array.isArray(value)) {
		return value.map((item) => scrubSent(item, sent, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field is scrubbed by its own type.
		const result: Record<string, unknown> = {};
		let renamed = 0;
		for (const [key, inner] of Object.entries(value)) {
			// A key can be caller data too (a field error keyed by an email). A
			// changed key becomes `[REDACTED]#n`, counted per object; a key that
			// already looks like one is renamed too, so none overwrites another.
			const name = scrubSent(key, sent, depth + 1) as string;
			const kept = name === key && !key.startsWith(`${REDACTED}#`);
			result[kept ? key : `${REDACTED}#${renamed++}`] = scrubSent(
				inner,
				sent,
				depth + 1,
			);
		}
		return result;
	}
	// A number the call sent (a phone number, an account id) can come back as a number.
	if (typeof value === 'number') {
		return sent.some((item) => item.text === String(value)) ? REDACTED : value;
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
 * `<base>/restapi/v1.0/account/4821?page_size=5` → `<base>/restapi/v1.0/account/{accountId}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = RINGCENTRAL_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/team-messaging/v1/chats?page_size=5` → `https://…/team-messaging/v1/chats?[REDACTED]`. */
export function withoutQuery(url: string): string {
	const mark = url.indexOf('?');
	return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
}

/** Fields an error body may use to echo back what was sent. */
const ECHO_KEYS = new Set(['value', 'values', 'input', 'received', 'params']);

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
