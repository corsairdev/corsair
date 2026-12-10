import { AuthMissingError, asRecord } from 'corsair/core';
import type {
	ApiRequestOptions,
	BinaryResponse,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * ZeroBounce serves its API from three families of hosts:
 *
 * - The main host answers account, validation, scoring, activity, finder and
 *   filter calls. `api.zerobounce.net` is the default; `api-us` and `api-eu`
 *   keep processing in the United States or the EU. All three share one
 *   account, key and credit balance.
 * - `bulkapi.zerobounce.net` holds every file job, the list evaluator and the
 *   Inbox Placement Tester. It has no regional variant.
 *
 * Reference: https://www.zerobounce.net/docs/api-dashboard/api-endpoints
 */
export const ZEROBOUNCE_API_BASE = 'https://api.zerobounce.net';
export const ZEROBOUNCE_US_API_BASE = 'https://api-us.zerobounce.net';
export const ZEROBOUNCE_EU_API_BASE = 'https://api-eu.zerobounce.net';
export const ZEROBOUNCE_BULK_BASE = 'https://bulkapi.zerobounce.net';
/**
 * The Warmup API (ZeroBounce ONE only). It takes its own team key in an
 * `API-Key` header, not the validation key.
 * Reference: https://www.zerobounce.net/docs/warmup-api/authentication
 */
export const ZEROBOUNCE_WARMUP_BASE = 'https://warmup-api.zerobounce.net';
export const WARMUP_PATH = '/api/v1/warmup';

export type ZeroBounceRegion = 'default' | 'us' | 'eu';

const NO_DEK_ERROR_PATTERN = /no dek found/i;

/**
 * Reads a stored credential. An account that never saved any credential has
 * no data key, and the getter throws "No DEK found"; that reads as no key.
 * Any other failure (a broken database, a bad KEK) still throws.
 */
export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined> | undefined,
): Promise<string | undefined> {
	try {
		const value = (await getter())?.trim();
		return value ? value : undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

/** The main host for a region. The bulk host has no regional variant. */
export function mainBase(region: ZeroBounceRegion | undefined): string {
	if (region === 'us') return ZEROBOUNCE_US_API_BASE;
	if (region === 'eu') return ZEROBOUNCE_EU_API_BASE;
	return ZEROBOUNCE_API_BASE;
}

// A single validation can take up to 60 seconds (the `timeout` ceiling), and
// `await=true` adds up to 30 more for the domain checks; a batch takes up to
// its own `timeout` ceiling of 120 seconds. The HTTP timeout leaves room above those, so an answer ZeroBounce
// has already charged for is not cut off.
export const DEFAULT_TIMEOUT_MS = 30_000;
export const VALIDATE_TIMEOUT_MS = 100_000;
export const BATCH_TIMEOUT_MS = 150_000;
export const UPLOAD_TIMEOUT_MS = 120_000;

/**
 * ZeroBounce publishes its limits as blocks: going over one stops the key for
 * a minute (validate), ten minutes (batch), an hour (most endpoints) or a day
 * (getcredits), and sends no Retry-After. A retry a few seconds later lands
 * inside the same block, so a 429 is not retried here.
 * Reference: https://www.zerobounce.net/docs/api-dashboard/api-rate-limits
 */
const ZEROBOUNCE_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

/** What a failure reports about itself, read from a ZeroBounce body. */
export type ZeroBounceFailure = {
	message: string;
	code: ZeroBounceErrorCode;
};

/**
 * - `INVALID_KEY_OR_NO_CREDITS`: ZeroBounce sends one message for a refused
 *   key and for a spent balance ("Invalid API Key or your account ran out of
 *   credits"), so the two cannot be told apart. Neither is fixed by a retry.
 * - `INVALID_INPUT`: a missing or malformed parameter.
 * - `NOT_FOUND`: an unknown file or test id.
 * - `REQUEST_FAILED`: any other failure ZeroBounce described.
 */
export type ZeroBounceErrorCode =
	| 'INVALID_KEY_OR_NO_CREDITS'
	| 'INVALID_INPUT'
	| 'NOT_FOUND'
	| 'REQUEST_FAILED';

const KEY_OR_CREDITS = /invalid api key|ran out of credits|missing api.?key/i;
// The bulk host's 404s read "No ListEvaluatorUploads matches the given query.";
// the literal tail is enough, and an unanchored `no .*` prefix is slow on long
// input.
const NOT_FOUND = /cannot be found|not found|matches the given query/i;
const INVALID_INPUT =
	/missing param|invalid date|allowed values|bad (email|domain) syntax|invalid request format|valid email address|please provide|must be|invalid/i;

export function classify(message: string): ZeroBounceErrorCode {
	if (KEY_OR_CREDITS.test(message)) return 'INVALID_KEY_OR_NO_CREDITS';
	if (NOT_FOUND.test(message)) return 'NOT_FOUND';
	if (INVALID_INPUT.test(message)) return 'INVALID_INPUT';
	return 'REQUEST_FAILED';
}

// unknown: a field read off an untyped body.
function text(value: unknown): string | undefined {
	if (typeof value === 'string' && value.trim().length > 0) return value.trim();
	if (Array.isArray(value)) {
		const parts = value.filter(
			(part): part is string => typeof part === 'string' && part.length > 0,
		);
		return parts.length > 0 ? parts.join('; ') : undefined;
	}
	return undefined;
}

/**
 * ZeroBounce answers most failures with HTTP 200 and a body whose shape
 * differs per endpoint:
 *
 * - `{"error": "..."}` or `{"Error": "..."}` on the main host;
 * - `{"Credits": -1}` (or `"-1"`) from getcredits for a refused key;
 * - `{"Message": "Invalid API key or your account ran out of credits"}` from
 *   the finder. Filters also answer with `Message`, but for results such as
 *   "Filter successfully added", so only a key/credits message counts here;
 * - `{"email_batch": [], "errors": [{"email_address": "all", ...}]}` from a
 *   batch the whole of which was refused;
 * - `{"success": false | "False", "message" | "error_message": ...}` on the
 *   bulk host, where `message` may be a list.
 *
 * Returns undefined when the body is not one of these.
 */
// unknown: the body is untyped JSON until the endpoint's schema parses it.
export function readFailure(body: unknown): ZeroBounceFailure | undefined {
	if (Array.isArray(body)) return undefined;
	const record = asRecord(body);
	if (!record) return undefined;

	const credits = record.Credits;
	if (credits === -1 || credits === '-1') {
		return {
			message: 'Invalid API key',
			code: 'INVALID_KEY_OR_NO_CREDITS',
		};
	}

	const errorText = text(record.error) ?? text(record.Error);
	if (errorText) return { message: errorText, code: classify(errorText) };

	const message = text(record.Message);
	if (message && KEY_OR_CREDITS.test(message)) {
		return { message, code: 'INVALID_KEY_OR_NO_CREDITS' };
	}

	if (record.success === false || record.success === 'False') {
		const reason =
			text(record.message) ??
			text(record.error_message) ??
			'ZeroBounce refused the request';
		return { message: reason, code: classify(reason) };
	}

	const batch = record.email_batch;
	const errors = record.errors;
	if (Array.isArray(batch) && batch.length === 0 && Array.isArray(errors)) {
		const all = errors
			.map((entry) => asRecord(entry))
			.find((entry) => entry?.email_address === 'all');
		const reason = text(all?.error);
		if (reason) return { message: reason, code: classify(reason) };
	}

	return undefined;
}

/**
 * A ZeroBounce failure that is not an HTTP error (a `200` whose body says the
 * call failed) or a request that got no answer. An HTTP error stays core's
 * `ApiError` (see `sanitizeApiError`).
 */
export class ZeroBounceAPIError extends Error {
	readonly status?: number;
	readonly code?: ZeroBounceErrorCode;
	readonly method?: string;
	readonly transport: boolean;
	readonly timedOut: boolean;
	/**
	 * True when the call spends credits. A paid call that failed in transit may
	 * still have been charged, so it is never replayed.
	 */
	readonly paid: boolean;
	/**
	 * True when the call is free and changes nothing, so a transport failure or
	 * 5xx can be replayed. Filter add and delete are free but are writes.
	 */
	readonly replayable: boolean;

	constructor(
		message: string,
		options: {
			cause?: Error;
			status?: number;
			code?: ZeroBounceErrorCode;
			method?: string;
			transport?: boolean;
			timedOut?: boolean;
			paid?: boolean;
			replayable?: boolean;
		} = {},
	) {
		super(message, options.cause ? { cause: options.cause } : undefined);
		this.name = 'ZeroBounceAPIError';
		this.status = options.status;
		this.code = options.code;
		this.method = options.method;
		this.transport = options.transport ?? false;
		this.timedOut = options.timedOut ?? false;
		this.paid = options.paid ?? false;
		this.replayable = options.replayable ?? false;
	}

	get isAuthOrCreditsError(): boolean {
		return this.code === 'INVALID_KEY_OR_NO_CREDITS' || this.status === 401;
	}

	get isValidationError(): boolean {
		return this.code === 'INVALID_INPUT';
	}

	get isNotFound(): boolean {
		return this.code === 'NOT_FOUND';
	}
}

/**
 * Paths that never spend credits. Anything else may already have been charged
 * when its response is lost. Free is not the same as safe to replay: filter
 * add and delete are free writes (see WRITE_PATHS).
 */
const FREE_PATHS = new Set([
	'/v2/getcredits',
	'/v2/getapiusage',
	'/v2/filters/list',
	'/v2/filters/add',
	'/v2/filters/delete',
	'/v2/filestatus',
	'/v2/getfile',
	'/v2/scoring/filestatus',
	'/v2/scoring/getfile',
	'/email-finder/filestatus',
	'/email-finder/getfile',
	'/domain-search/filestatus',
	'/domain-search/getfile',
	'/api/ipt/tests',
	'/api/ipt/providers',
	'/api/ipt/test-types',
	'/api/ipt/webhook',
	'/listS3files',
	'/exportS3file',
	'/exportSFTPfile',
]);

/** Free paths that change account state, so they are never replayed. */
const WRITE_PATHS = new Set([
	'/v2/filters/add',
	'/v2/filters/delete',
	'/exportS3file',
	'/exportSFTPfile',
]);

/**
 * True when a lost response on this request can be retried safely: a free
 * call that only reads. The main host's free reads are form POSTs, so a POST
 * on a free path counts unless it is a listed write; elsewhere only a GET
 * does (Warmup writes and the inbox test webhook PUT are free but change
 * state).
 */
export function isReplayablePath(method: string, path: string): boolean {
	if (isPaidPath(method, path) || WRITE_PATHS.has(path)) return false;
	return method === 'GET' || (method === 'POST' && FREE_PATHS.has(path));
}

/** True when a request to this path and method may spend credits. */
export function isPaidPath(method: string, path: string): boolean {
	if (FREE_PATHS.has(path)) return false;
	// The Warmup API is part of the ZeroBounce ONE subscription, not credits.
	if (path.startsWith(`${WARMUP_PATH}/`)) return false;
	// Reading a list-evaluator result or an inbox test is free.
	if (method === 'GET' && /^\/v2\/listevaluator\/[^/]+\/$/.test(path)) {
		return false;
	}
	if (method === 'GET' && /^\/api\/ipt\/test\/[^/]+$/.test(path)) return false;
	return true;
}

/** The status and ZeroBounce's code on an error of either kind. */
// unknown: handlers pass whatever was thrown.
export function zeroBounceErrorStatus(error: unknown): number | undefined {
	if (error instanceof ApiError || error instanceof ZeroBounceAPIError) {
		return error.status;
	}
	return undefined;
}

// unknown: any thrown value.
export function zeroBounceErrorCode(
	error: unknown,
): ZeroBounceErrorCode | undefined {
	if (error instanceof ZeroBounceAPIError) return error.code;
	if (error instanceof ApiError) return readFailure(error.body)?.code;
	return undefined;
}

/** A refused key or a spent balance: ZeroBounce reports both the same way. */
// unknown: error handlers pass the raw thrown value.
export function isZeroBounceAuthOrCreditsError(error: unknown): boolean {
	return (
		zeroBounceErrorCode(error) === 'INVALID_KEY_OR_NO_CREDITS' ||
		zeroBounceErrorStatus(error) === 401
	);
}

/** True when the failed request may have spent credits. */
// unknown: error handlers pass the raw thrown value.
export function isPaidZeroBounceRequest(error: unknown): boolean {
	if (error instanceof ZeroBounceAPIError) return error.paid;
	if (error instanceof ApiError) {
		const path = error.request.url.split('?')[0] ?? '';
		return isPaidPath(error.request.method, path);
	}
	return false;
}

/**
 * True when the failed request was a free read, so a 5xx, timeout or dropped
 * connection can be replayed. Paid calls and writes are not.
 */
// unknown: error handlers pass the raw thrown value.
export function isReplayableZeroBounceRequest(error: unknown): boolean {
	if (error instanceof ZeroBounceAPIError) return error.replayable;
	if (error instanceof ApiError) {
		const path = error.request.url.split('?')[0] ?? '';
		return isReplayablePath(error.request.method, path);
	}
	return false;
}

/**
 * The reason in an HTTP error body: one of the shapes `readFailure` knows, the
 * Inbox Placement Tester's `{"detail": "..."}` or list of messages, or a
 * `message` field. An HTML page (ZeroBounce's firewall) gives undefined.
 */
// unknown: an HTTP error body is untyped.
export function httpErrorText(body: unknown): string | undefined {
	const known = readFailure(body)?.message;
	if (known) return known;
	if (Array.isArray(body)) return text(body);
	const record = asRecord(body);
	return (
		text(record?.detail) ??
		validationDetail(record?.detail) ??
		text(record?.message) ??
		text(record?.Message)
	);
}

/**
 * The Warmup API answers a malformed body with a 422 whose `detail` is a list
 * of `{loc, msg}` objects. Only the field path and message are kept.
 */
// unknown: the detail list is untyped.
// Splits text into words, keeping the separators. One character class, so it
// runs in linear time on any provider text.
const WORD_SEPARATORS = /([\s/"'<>]+)/;

/** A word with text on both sides of an `@`, plain or URL-encoded as `%40`. */
function looksLikeAddress(word: string): boolean {
	const at = word.indexOf('@');
	if (at >= 0) return at > 0 && at < word.length - 1;
	const encoded = word.toLowerCase().indexOf('%40');
	return encoded > 0 && encoded < word.length - 3;
}

/** Replaces addresses in provider text, so an echoed input never reaches an error. */
export function redactAddresses(value: string): string {
	return value
		.split(WORD_SEPARATORS)
		.map((word, index) =>
			index % 2 === 0 && looksLikeAddress(word) ? '[address]' : word,
		)
		.join('');
}

function validationDetail(detail: unknown): string | undefined {
	if (!Array.isArray(detail)) return undefined;
	const parts = detail
		.map((entry) => {
			const item = asRecord(entry);
			const msg = typeof item?.msg === 'string' ? item.msg : undefined;
			if (!msg) return undefined;
			const loc = Array.isArray(item?.loc)
				? item.loc.filter((part) => part !== 'body').join('.')
				: '';
			const safe = redactAddresses(msg);
			return loc ? `${loc}: ${safe}` : safe;
		})
		.filter((part): part is string => Boolean(part));
	return parts.length > 0 ? parts.join('; ') : undefined;
}

/**
 * Core's `ApiError` keeps the request it was given, and ZeroBounce takes the
 * key in the form, JSON or multipart body, which core does not redact; a
 * request also carries the addresses being checked. The error is rebuilt with
 * the same status and rate-limit fields, a request of method and path only,
 * and a body cut to the failure message. A firewall's HTML page (a 403 from
 * ZeroBounce's API Shield) becomes a one-line message.
 */
function sanitizeApiError(error: ApiError): ApiError {
	// A path segment can hold an address (`/custom-engagement/{c_from}`).
	const path = redactAddresses(error.request.url.split('?')[0] ?? '');
	const reason = httpErrorText(error.body);
	const body = reason ? { error: reason } : {};
	const fallback =
		error.status === 403
			? 'refused by ZeroBounce’s firewall (API Shield); check the path, method and required parameters'
			: error.statusText || 'request failed';
	const url = redactAddresses(error.url.split('?')[0] ?? error.url);
	return new ApiError(
		{ method: error.request.method, url: path },
		{
			url,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body,
		},
		`ZeroBounce ${error.status}: ${reason ?? fallback}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

export type ZeroBounceValue = string | number | boolean;

/**
 * How a request carries its parameters. The key always travels the way the
 * endpoint documents it:
 *
 * - `query`: a GET with `api_key` in the query string.
 * - `form`: a POST with `application/x-www-form-urlencoded`; the key and the
 *   address stay out of the URL. ZeroBounce accepts this form on the main host
 *   since 2026-09-03.
 * - `json`: a POST with the key inside the JSON body (`/v2/validatebatch`).
 * - `multipart`: a file upload with the key as a form field.
 * - `bearer`: the Inbox Placement Tester, `Authorization: Bearer <key>`.
 * - `warmup`: the Warmup API, its own key in an `API-Key` header and JSON
 *   bodies. The path is relative to `/api/v1/warmup`.
 */
export type ZeroBounceRequest =
	| {
			kind: 'query' | 'form';
			base: string;
			path: string;
			params?: Record<string, ZeroBounceValue | undefined>;
			timeoutMs?: number;
	  }
	| {
			kind: 'json';
			base: string;
			path: string;
			// unknown: each endpoint builds its own JSON body; the endpoint's zod input schema already checked it.
			body: Record<string, unknown>;
			timeoutMs?: number;
	  }
	| {
			kind: 'multipart';
			base: string;
			path: string;
			fields: Record<string, ZeroBounceValue | Blob | undefined>;
			timeoutMs?: number;
	  }
	| {
			kind: 'bearer';
			method: 'GET' | 'POST' | 'PUT' | 'DELETE';
			base: string;
			path: string;
			query?: Record<string, ZeroBounceValue | undefined>;
			// unknown: the inbox test body is built from the endpoint's zod-checked input.
			body?: Record<string, unknown>;
			/** The route answers 200 with no documented body. */
			emptyOk?: boolean;
			timeoutMs?: number;
	  }
	| {
			kind: 'warmup';
			method: HttpMethod;
			path: string;
			query?: Record<string, ZeroBounceValue | undefined>;
			// unknown: the Warmup body is built from the endpoint's zod-checked input.
			body?: Record<string, unknown>;
			/** The route answers 200 with an empty body. */
			emptyOk?: boolean;
			timeoutMs?: number;
	  };

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

/** Drops keys whose value is undefined, so a request carries only what was asked for. */
export function defined<T>(
	record: Record<string, T | undefined>,
): Record<string, T> {
	return Object.fromEntries(
		Object.entries(record).filter(
			(entry): entry is [string, T] => entry[1] !== undefined,
		),
	);
}

function formBody(params: Record<string, ZeroBounceValue>): string {
	const search = new URLSearchParams();
	for (const [key, value] of Object.entries(params)) {
		search.append(key, String(value));
	}
	return search.toString();
}

function methodOf(req: ZeroBounceRequest): HttpMethod {
	if (req.kind === 'bearer' || req.kind === 'warmup') return req.method;
	return req.kind === 'query' ? 'GET' : 'POST';
}

function toRequestOptions(
	apiKey: string,
	req: ZeroBounceRequest,
	binary: boolean,
): { options: ApiRequestOptions; token?: string } {
	const responseType = binary ? ({ responseType: 'binary' } as const) : {};
	switch (req.kind) {
		case 'query':
			return {
				options: {
					method: 'GET',
					url: req.path,
					query: { api_key: apiKey, ...defined(req.params ?? {}) },
					...responseType,
				},
			};
		case 'form':
			return {
				options: {
					method: 'POST',
					url: req.path,
					body: formBody({ api_key: apiKey, ...defined(req.params ?? {}) }),
					mediaType: 'application/x-www-form-urlencoded',
				},
			};
		case 'json':
			return {
				options: {
					method: 'POST',
					url: req.path,
					body: { api_key: apiKey, ...req.body },
					mediaType: 'application/json',
				},
			};
		case 'multipart': {
			const formData: Record<string, string | Blob> = { api_key: apiKey };
			for (const [key, value] of Object.entries(req.fields)) {
				if (value === undefined) continue;
				formData[key] = value instanceof Blob ? value : String(value);
			}
			return { options: { method: 'POST', url: req.path, formData } };
		}
		case 'bearer':
			return {
				token: apiKey,
				options: {
					method: req.method,
					url: req.path,
					// The tester answers JSON or 204, so a truncated 200 fails
					// instead of reading as an empty success. Routes that may
					// answer an empty 200 are read as bytes (see readEmptyOk).
					...(binary ? responseType : { requireJsonResponse: true }),
					...(req.query ? { query: defined(req.query) } : {}),
					...(req.body
						? { body: req.body, mediaType: 'application/json' }
						: {}),
				},
			};
		case 'warmup':
			return {
				options: {
					method: req.method,
					url: pathOf(req),
					headers: { 'API-Key': apiKey },
					// A truncated 200 fails instead of reading as an empty
					// success; a 204 (a delete) still comes back as undefined.
					...(binary ? responseType : { requireJsonResponse: true }),
					...(req.query ? { query: defined(req.query) } : {}),
					...(req.body
						? { body: req.body, mediaType: 'application/json' }
						: {}),
				},
			};
	}
}

function baseOf(req: ZeroBounceRequest): string {
	return req.kind === 'warmup' ? ZEROBOUNCE_WARMUP_BASE : req.base;
}

/** The full request path, the one the paid and replay rules read. */
function pathOf(req: ZeroBounceRequest): string {
	return req.kind === 'warmup' ? `${WARMUP_PATH}${req.path}` : req.path;
}

async function send<T>(
	apiKey: string,
	req: ZeroBounceRequest,
	binary: boolean,
): Promise<T> {
	if (!apiKey) {
		// The keyBuilder lets an account connect with only one of its two keys
		// (the validation key or the Warmup key), so the other one can be
		// missing here.
		throw new AuthMissingError(
			'zerobounce',
			'api_key',
			req.kind === 'warmup'
				? 'ZeroBounce: Warmup operations need the Warmup API key (ZeroBounce ONE, team settings). Add it as warmup_api_key on the connection.'
				: 'ZeroBounce: this operation needs the ZeroBounce API key. Connect one to use it.',
		);
	}
	const { options, token } = toRequestOptions(apiKey, req, binary);
	const config: OpenAPIConfig = {
		BASE: baseOf(req),
		VERSION: '2',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: req.timeoutMs ?? DEFAULT_TIMEOUT_MS,
		HEADERS: { Accept: 'application/json' },
		...(token ? { TOKEN: token } : {}),
	};
	const method = methodOf(req);
	const paid = isPaidPath(method, pathOf(req));
	const replayable = isReplayablePath(method, pathOf(req));
	try {
		return await request<T>(config, options, {
			rateLimitConfig: ZEROBOUNCE_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) throw sanitizeApiError(error);
		// DOMException (fetch timeouts) can fail instanceof Error across realms.
		if (error instanceof Error || error instanceof DOMException) {
			// A transport failure never had a response body. Its message is
			// fetch's own, which carries no key or address.
			throw new ZeroBounceAPIError(`ZeroBounce: ${error.message}`, {
				method,
				transport: true,
				timedOut: error.name === 'TimeoutError',
				paid,
				replayable,
			});
		}
		throw new ZeroBounceAPIError('ZeroBounce: unknown error', {
			method,
			transport: true,
			paid,
			replayable,
		});
	}
}

/**
 * Sends one request and returns the parsed body. A `200` whose body says the
 * call failed throws `ZeroBounceAPIError`, so a refusal never reaches a caller
 * as a result with every field missing.
 */
// unknown: callers parse the body with the endpoint's zod output schema.
export async function makeZeroBounceRequest(
	apiKey: string,
	req: ZeroBounceRequest,
): Promise<unknown> {
	if ((req.kind === 'bearer' || req.kind === 'warmup') && req.emptyOk) {
		return readEmptyOk(apiKey, req);
	}
	// unknown: the endpoint's zod output schema parses the body.
	const body = await send<unknown>(apiKey, req, false);
	// The Warmup API reports every failure with an HTTP status, and a success
	// such as `{"message": "Test email sent."}` must not be read as one.
	if (req.kind === 'warmup') return body;
	const failure = readFailure(body);
	if (failure) {
		throw new ZeroBounceAPIError(`ZeroBounce: ${failure.message}`, {
			status: 200,
			code: failure.code,
			method: methodOf(req),
			paid: isPaidPath(methodOf(req), pathOf(req)),
		});
	}
	return body;
}

const decoder = new TextDecoder();

/**
 * Checks the answer of a write route that documents an empty body. Nothing, or
 * an object that doesn't say `success: false`, confirms the change. Null, a
 * list, a bare value or a refusal throws instead of reading as a success.
 */
// unknown: the raw answer of the write route.
export function confirmedChange(
	body: unknown,
	method: string,
): Record<string, unknown> {
	if (body === undefined) return {};
	const record = asRecord(body);
	if (record && record.success !== false) return record;
	const reason = httpErrorText(body);
	throw new ZeroBounceAPIError(
		`ZeroBounce: the change was not confirmed${reason ? ` (${redactAddresses(reason)})` : ''}; it may or may not have been saved`,
		{ status: 200, code: 'REQUEST_FAILED', method },
	);
}

/**
 * A route that may answer an empty 200 is read as bytes: no bytes is an empty
 * answer (undefined), and anything else, whitespace included, must be JSON. Core reads both an empty
 * and a cut-off body as undefined, which would turn a truncated answer into a
 * success. These are writes, so the error is not replayable.
 */
// unknown: the endpoint's zod output schema parses the body.
async function readEmptyOk(
	apiKey: string,
	req: Extract<ZeroBounceRequest, { kind: 'bearer' | 'warmup' }>,
): Promise<unknown> {
	const file = await send<BinaryResponse>(apiKey, req, true);
	// Only a body with no bytes is empty; whitespace is a body that must parse.
	if (file.bytes.length === 0) return undefined;
	try {
		return JSON.parse(decoder.decode(file.bytes));
	} catch {
		throw new ZeroBounceAPIError(
			'ZeroBounce: the response was not valid JSON; the change may or may not have been saved',
			{ status: 200, code: 'REQUEST_FAILED', method: methodOf(req) },
		);
	}
}

/**
 * Downloads a results file. ZeroBounce sends the file as
 * `application/octet-stream`, and a failure as JSON, often still with HTTP
 * 200, so a JSON body is read as an error rather than returned as a file.
 */
export async function downloadZeroBounceFile(
	apiKey: string,
	req:
		| {
				base: string;
				path: string;
				params?: Record<string, ZeroBounceValue | undefined>;
		  }
		| Extract<ZeroBounceRequest, { kind: 'warmup' }>,
): Promise<BinaryResponse> {
	const file = await send<BinaryResponse>(
		apiKey,
		'kind' in req ? req : { kind: 'query', ...req },
		true,
	);
	const type = (file.contentType ?? '').toLowerCase();
	if (type.includes('json')) {
		// unknown: a JSON error body of any shape; readFailure inspects it.
		let parsed: unknown;
		try {
			parsed = JSON.parse(decoder.decode(file.bytes));
		} catch {
			parsed = undefined;
		}
		const failure = readFailure(parsed) ?? {
			message: 'the file is not ready or cannot be found',
			code: 'REQUEST_FAILED' as const,
		};
		throw new ZeroBounceAPIError(`ZeroBounce: ${failure.message}`, {
			status: 200,
			code: failure.code,
			method: 'GET',
			paid: false,
		});
	}
	return file;
}
