import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	BinaryResponse,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { forgetLarkTenantToken, LARK_RATE_LIMIT_CODES } from './auth';

/**
 * Lark's server API (open.larksuite.com/document/server-docs/api-call-guide/calling-process/overview):
 * every route takes a tenant or user access token as a Bearer token, and
 * every JSON answer is the envelope `{ code, msg, data }`, where `code` 0 is
 * success. The host depends on the region (auth.ts).
 */
export const LARK_DEFAULT_TIMEOUT_MS = 60_000;

/**
 * Largest file the upload routes send: Lark's own limits are 20 MB for a
 * one-shot Drive upload (`files.upload`, `media.upload`), 10 MB for a message
 * image and 30 MB for a message file; bigger Drive files go in 4 MB parts
 * (`files.uploadPrepare`, `files.uploadPart`, `files.uploadFinish`).
 */
export const LARK_UPLOAD_MAX_BYTES = 30 * 1024 * 1024;

export { tryGetStoredKey } from './auth';

/** What a call needs: the access token and the region's API host. */
export type LarkCallContext = {
	key: string;
	base: string;
	/**
	 * Core's `_refreshAuth`: a new token after Lark refused this one. Lark's
	 * user-token refresh ends the old access token a minute later, so a call
	 * made with it gets one refresh and one replay, on any method (Y94).
	 */
	refresh?: () => Promise<string>;
};

/**
 * Path values are ids and tokens. Core's default encodeURI keeps `/` and
 * `..`, so a value like `../members` would reach a different route than the
 * one whose permission was checked.
 */
export function encodeLarkPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Lark path value');
	}
	return encodeURIComponent(value);
}

export type LarkHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type LarkRequest = {
	method: LarkHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	/** A JSON value or a multipart form. */
	// `unknown` because a JSON body is any validated value.
	body?: unknown;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	/** The route's own timeout (uploads); else LARK_DEFAULT_TIMEOUT_MS. */
	timeout?: number;
	/**
	 * Values the input only takes from a documented list (enums): never
	 * scrubbed from an error, since Lark's reason can name the value it
	 * refused (`receive_id_type`, `user_id_type`).
	 */
	documented?: ReadonlySet<string>;
	/**
	 * A write: once Lark answers it with a 2xx it has landed, so an answer
	 * without the envelope (no body, an HTML page) comes back as it came
	 * instead of as an error that invites the agent to send it again (Y90).
	 */
	write?: boolean;
};

function configFor(base: string, key: string, timeout?: number) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeLarkPathValue,
		TIMEOUT: Math.ceil(timeout ?? LARK_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Lark's frequency control (server-docs/api-call-guide/frequency-control):
 * over the limit, a call answers HTTP 429 (older routes HTTP 400) with code
 * 99991400 "request trigger frequency limit" (or a product's own code, see
 * LARK_RATE_LIMIT_CODES), and `x-ogw-ratelimit-reset` gives the seconds until
 * the window resets ("retry after the reset time").
 * Core sleeps a reset in full, however long, so it sends each request once
 * (`maxRetries: 0`) and `makeLarkRequest` retries the limit itself: three
 * times at most, after `x-ogw-ratelimit-reset` (or 1, 2 and 4 seconds when
 * there is none), never when the wait would pass a minute. That error
 * reaches the caller at once with its `retryAfter`.
 */
export const LARK_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'x-ogw-ratelimit-reset',
		limit: 'x-ogw-ratelimit-limit',
	},
};

/** How many times a rate-limited call is retried. */
export const LARK_MAX_RETRIES = 3;

/** The longest wait before a retry; a longer reset fails at once. */
export const LARK_MAX_RETRY_WAIT_MS = 60_000;

/** The longest total wait across every retry of one call, so a call never blocks for minutes. */
export const LARK_MAX_TOTAL_WAIT_MS = 60_000;

/**
 * POST routes that only query (a search, a batch read, a preview or a
 * conversion that stores nothing), so sending one again after a server error
 * is safe. Every GET is. Set apart from risk levels: a POST that starts a job
 * or writes is never listed.
 */
export const LARK_RETRYABLE_POSTS: ReadonlySet<string> = new Set([
	'ai.detectLanguage',
	'ai.recognizeBusinessCard',
	'ai.recognizeInvoice',
	'ai.recognizeJpDrivingLicense',
	'ai.recognizeText',
	'ai.transcribeFile',
	'ai.translate',
	'approvalInstances.preview',
	'approvalInstances.search',
	'approvalInstances.searchCc',
	'approvalTasks.search',
	'apps.checkVisibility',
	'attendanceApprovals.list',
	'attendanceCorrections.list',
	'attendanceCorrections.listAllowed',
	'attendanceGroups.search',
	'attendanceRecords.list',
	'attendanceResults.list',
	'attendanceSchedules.list',
	'attendanceShifts.find',
	'attendanceStats.getView',
	'attendanceStats.listFields',
	'attendanceStats.query',
	'auditLogs.listApiCalls',
	'baseRecords.getMany',
	'baseRecords.search',
	'calendars.getPrimary',
	'calendars.search',
	'comments.getMany',
	'departments.search',
	'directoryDepartments.filter',
	'directoryDepartments.getMany',
	'directoryDepartments.search',
	'directoryEmployees.filter',
	'directoryEmployees.getMany',
	'directoryEmployees.search',
	'documents.convertToBlocks',
	'documents.search',
	'events.search',
	'externalApprovals.checkInstances',
	'files.getMetas',
	'freebusy.list',
	'mailMessages.getMany',
	'mailMessages.search',
	'mailboxes.queryAddresses',
	'mailboxes.searchRecipients',
	'roomLevels.getMany',
	'rooms.getMany',
	'rooms.search',
	'search.docs',
	'search.messages',
	'sheets.find',
	'tasklists.search',
	'tasks.search',
	'userMigrations.search',
	'users.findIds',
	'workplaceAccess.search',
	'workplaceAccess.searchBlocks',
	'workplaceAccess.searchCustom',
]);

/** Lark's code in an answer, when there is one. */
// `unknown` because the body is untrusted provider JSON.
export function larkCodeOf(body: unknown): number | undefined {
	if (typeof body !== 'object' || body === null || Array.isArray(body)) {
		return undefined;
	}
	// `unknown` because the field is narrowed next.
	const code = (body as Record<string, unknown>).code;
	return typeof code === 'number' && Number.isInteger(code) ? code : undefined;
}

/** True for Lark's rate limit: HTTP 429, or a rate-limit code under any status. */
export function isLarkRateLimit(error: ApiError): boolean {
	const code = larkCodeOf(error.body);
	return (
		error.status === 429 ||
		(code !== undefined && LARK_RATE_LIMIT_CODES.has(code))
	);
}

/**
 * The wait before retrying a rate-limited call, or undefined when it must not
 * be retried: not the rate limit, out of retries, a wait past a minute, or a
 * minute of waiting in all (`waitedMs` so far). A rate-limited call was
 * refused before it ran, so any call may be retried.
 */
export function larkRetryWaitMs(
	error: ApiError,
	attempt: number,
	waitedMs = 0,
): number | undefined {
	if (!isLarkRateLimit(error) || attempt > LARK_MAX_RETRIES) return undefined;
	const wait = error.retryAfter ?? 1000 * 2 ** (attempt - 1);
	if (wait > LARK_MAX_RETRY_WAIT_MS) return undefined;
	return waitedMs + wait > LARK_MAX_TOTAL_WAIT_MS ? undefined : wait;
}

/**
 * Codes that mean the access token itself was refused (the global table on
 * server-docs/getting-started/server-error-codes: 99991661 "Need a token",
 * 99991663 "tenant token invalid", 99991664 "invalid app token", 99991665
 * "invalid tenant code", 99991668 "token invalid", 99991671 "Invalid token:
 * must start with t-/u-", 99991677 "token expire"; and 20005 "The user access
 * token passed is invalid", which `users.getMe` answers with HTTP 200). They
 * answer 401 whatever status Lark sent.
 */
const TOKEN_CODES = new Set([
	99991661, 99991663, 99991664, 99991665, 99991668, 99991671, 99991677, 20005,
]);

/**
 * Codes that mean the app or token lacks a permission (99991672 "No
 * permission": the app has not enabled a scope the route needs; 99991676
 * "token no permission"; 99991679: the user's sign-in didn't include one;
 * 99991401 "ip %s is denied by app setting": the app's IP allow list). They
 * answer 403.
 */
const PERMISSION_CODES = new Set([99991672, 99991676, 99991679, 99991401]);

/** A user token carries only the scopes its sign-in asked for. */
const SIGN_IN_LACKS_SCOPE = 99991679;

/**
 * The HTTP status a Lark failure stands for. Most routes answer a failure
 * with a 4xx/5xx; a few older ones (Sheets v2, Approval v4) answer HTTP 200
 * with a non-zero code. The code decides when it names the token, a
 * permission or the rate limit; otherwise the HTTP status stands, and a
 * failed 2xx is a 400.
 */
export function larkStatusFor(
	status: number,
	code: number | undefined,
): number {
	if (code !== undefined && LARK_RATE_LIMIT_CODES.has(code)) return 429;
	if (code !== undefined && TOKEN_CODES.has(code)) return 401;
	if (code !== undefined && PERMISSION_CODES.has(code)) return 403;
	return status >= 400 ? status : 400;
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
 * A download that came back as JSON is Lark's envelope, not the file: the
 * body when its code says the call failed, else undefined.
 */
// `unknown` because the value came from core's binary transport.
function failedDownload(value: unknown): unknown {
	if (!isBinaryResponse(value)) return undefined;
	const type = (value.contentType ?? '').toLowerCase();
	if (!type.includes('json')) return undefined;
	try {
		const body: unknown = JSON.parse(new TextDecoder().decode(value.bytes));
		const code = larkCodeOf(body);
		return code !== undefined && code !== 0 ? body : undefined;
	} catch {
		return undefined;
	}
}

/** An `ApiError` for an envelope whose `code` is not 0 on a 2xx. */
function envelopeError(
	requestOptions: ApiRequestOptions,
	base: string,
	// `unknown` because the body is untrusted provider JSON.
	body: unknown,
): ApiError {
	const status = larkStatusFor(200, larkCodeOf(body));
	return new ApiError(
		requestOptions,
		{
			url: `${base}${requestOptions.url}`,
			ok: false,
			status,
			statusText: statusDescription(status),
			body,
		},
		statusDescription(status),
	);
}

/** The `data` of a success envelope (`{}` when there is none). */
function unwrap(
	requestOptions: ApiRequestOptions,
	base: string,
	// `unknown` because the answer is untrusted provider JSON.
	result: unknown,
): unknown {
	const code = larkCodeOf(result);
	if (code === undefined) {
		// The body itself stays out of the message: it can hold user data.
		throw new Error('Lark answered without its { code, msg, data } envelope');
	}
	if (code !== 0) throw envelopeError(requestOptions, base, result);
	// `unknown` because each route's data is checked by its output schema.
	const data = (result as Record<string, unknown>).data;
	return data === undefined || data === null ? {} : data;
}

/**
 * Sends one Lark call through core's transport, retries the rate limit as
 * `larkRetryWaitMs` allows, and returns the envelope's `data` (`{}` when a
 * success has none) or the bytes of a download. A non-zero `code` under any
 * status raises `ApiError` with the status `larkStatusFor` gives. A refused
 * tenant token is forgotten, so the next call mints a new one; when the
 * context can refresh, the call is sent once more with the new token. A
 * refused token means Lark ran nothing, so a write is replayed too (Y94).
 */
export async function makeLarkRequest(
	ctx: LarkCallContext,
	options: LarkRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('lark', 'api_key');
	}
	let key = ctx.key;
	let config = configFor(ctx.base, key, options.timeout);
	let refreshed = false;
	const isForm =
		typeof FormData !== 'undefined' && options.body instanceof FormData;
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		body: options.body,
		mediaType:
			options.body === undefined || isForm
				? undefined
				: 'application/json; charset=utf-8',
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	let waitedMs = 0;
	for (let attempt = 1; ; attempt++) {
		try {
			const result = await request<unknown>(config, requestOptions, {
				rateLimitConfig: LARK_RATE_LIMIT_CONFIG,
			});
			if (options.responseType !== 'binary') {
				// An empty 2xx (a 204, or a 200 without a body) is a success with
				// no data, on a read as on a write (Y105).
				if (result === undefined || result === '') return {};
				if (options.write && larkCodeOf(result) === undefined) {
					// The write landed (2xx) without Lark's envelope: its answer as it came.
					return result;
				}
				// A read's answer must be Lark's envelope: an HTML page or other
				// text fails here.
				return unwrap(requestOptions, ctx.base, result);
			}
			const failed = failedDownload(result);
			if (failed !== undefined) {
				throw envelopeError(requestOptions, ctx.base, failed);
			}
			return result;
		} catch (error) {
			if (!(error instanceof ApiError)) throw error;
			const wait = larkRetryWaitMs(error, attempt, waitedMs);
			if (wait !== undefined) {
				waitedMs += wait;
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			const code = larkCodeOf(error.body);
			if (code !== undefined && TOKEN_CODES.has(code)) {
				forgetLarkTenantToken(key);
				if (!refreshed && ctx.refresh) {
					refreshed = true;
					const fresh = await ctx.refresh();
					if (fresh && fresh !== key) {
						key = fresh;
						config = configFor(ctx.base, key, options.timeout);
						continue;
					}
				}
			}
			throw withoutRequestData(error, key, ctx.base, options.documented);
		}
	}
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Lark requests and responses
 * carry private workplace data (messages, documents, calendars, contacts and
 * approvals), so the error is rebuilt without it (and without request
 * headers, which carry the token), keeping the status and rate-limit fields
 * the error handlers read. Strings the call sent are scrubbed from the error
 * body, in case Lark quotes them back, except values the input only takes
 * from a documented list (`documented`), which are not user data.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Lark's reason. The message is rebuilt from the error body, and
 * a non-zero `code` decides the status (`larkStatusFor`).
 */
export function withoutRequestData(
	error: ApiError,
	key: string | undefined,
	base: string,
	documented: ReadonlySet<string> = new Set(),
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sentStrings(error.request).filter(
			(entry) => !documented.has(entry.text),
		),
	].sort((a, b) => b.text.length - a.text.length);
	const body = withScopesFirst(
		scrubSent(withoutEchoedValues(error.body), sent),
	);
	const status = larkStatusFor(error.status, larkCodeOf(error.body));
	const message = larkErrorMessage(status, statusDescription(status), body);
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
			status,
			statusText: statusDescription(status),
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
	413: 'Payload Too Large',
	415: 'Unsupported Media Type',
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

// `unknown` because error bodies are untrusted provider JSON, narrowed below.
function textOf(value: unknown): string | undefined {
	return typeof value === 'string' && value.trim().length > 0
		? value.trim()
		: undefined;
}

// `unknown` because error bodies are untrusted provider JSON, narrowed below.
function recordOf(value: unknown): Record<string, unknown> | undefined {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? // `unknown` because each field is narrowed where it is read.
			(value as Record<string, unknown>)
		: undefined;
}

/** Up to five entries of a list, each turned into text by `show`. */
function listed(
	// `unknown` because the list is untrusted provider JSON.
	value: unknown,
	// `unknown` because each entry's fields are narrowed by `show`.
	show: (entry: Record<string, unknown>) => string | undefined,
): string | undefined {
	if (!Array.isArray(value)) return undefined;
	const parts = value
		.map((item) => {
			const entry = recordOf(item);
			return entry ? show(entry) : undefined;
		})
		.filter((part): part is string => typeof part === 'string')
		.slice(0, 5);
	return parts.length > 0 ? parts.join('; ') : undefined;
}

/**
 * Lark's sentence for a sign-in that lacks a scope names it only after 200
 * characters, where a caller that shortens a long reason has cut it off, and
 * doesn't say what to do in the app first. This one says both early.
 */
// `unknown` because the body is untrusted provider JSON.
function withScopesFirst(body: unknown): unknown {
	const fields = recordOf(body);
	if (!fields || larkCodeOf(body) !== SIGN_IN_LACKS_SCOPE) return body;
	const violations = recordOf(fields.error)?.permission_violations;
	const scopes = (Array.isArray(violations) ? violations : [])
		.map((entry) => textOf(recordOf(entry)?.subject))
		.filter((scope): scope is string => scope !== undefined);
	if (scopes.length === 0) return body;
	return {
		...fields,
		msg: `This sign-in lacks a permission. Turn on one of these user scopes in the Lark app, then sign in to Lark again: ${scopes.join(', ')}`,
	};
}

/**
 * The reason in a Lark error body. Lark answers `{ code, msg, error }`
 * (server-docs/getting-started/server-error-codes; the official SDKs read it
 * as `CodeError`, larksuite/oapi-sdk-go `core/apiresp.go`): `msg` is the
 * reason, `code` the machine code, and `error` adds `field_violations`
 * (`{ field, description }`), `permission_violations` (`{ type, subject,
 * description }`: the scopes to enable), `details` (`{ key, value }`),
 * `helps` (`{ url, description }`), `troubleshooter` and `log_id` (what Lark
 * support asks for). The OAuth token endpoint answers `{ code, error,
 * error_description }`. Each part is kept; the `value` a field violation
 * echoes back was dropped before this runs.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function larkErrorMessage(
	status: number,
	statusText: string,
	body: unknown,
): string {
	const fields = recordOf(body) ?? {};
	const extra = recordOf(fields.error) ?? {};
	let reason =
		textOf(fields.msg) ??
		textOf(fields.message) ??
		textOf(fields.error_description) ??
		textOf(fields.error);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const oauth = textOf(fields.error);
	if (reason && oauth && /^[a-z_]+$/.test(oauth) && !reason.includes(oauth)) {
		reason = `${reason} (${oauth})`;
	}
	const parts: string[] = [];
	const fieldViolations = listed(extra.field_violations, (entry) => {
		const field = textOf(entry.field);
		const description = textOf(entry.description);
		return field && description
			? `${field}: ${description}`
			: (field ?? description);
	});
	if (fieldViolations) parts.push(`fields: ${fieldViolations}`);
	const permissions = listed(
		extra.permission_violations,
		(entry) => textOf(entry.subject) ?? textOf(entry.description),
	);
	if (permissions) parts.push(`needs one of: ${permissions}`);
	const details = listed(extra.details, (entry) => {
		const key = textOf(entry.key);
		const value = textOf(entry.value);
		return key && value ? `${key}: ${value}` : (key ?? value);
	});
	if (details) parts.push(details);
	// Before the long links, so the length cap never cuts what support asks for.
	const logId = textOf(extra.log_id) ?? textOf(fields.log_id);
	if (logId) parts.push(`log_id ${logId}`);
	// `error.message` carries the fix link for a code ("Refer to the
	// documentation to fix the error: https://open.larksuite.com/document/...").
	const guide = textOf(extra.message);
	if (guide && guide !== reason) parts.push(guide);
	const helps = listed(extra.helps, (entry) => textOf(entry.url));
	if (helps) parts.push(`help: ${helps}`);
	const troubleshooter = textOf(extra.troubleshooter);
	if (troubleshooter && !troubleshooter.includes('\n')) {
		parts.push(`troubleshooter: ${troubleshooter}`);
	}
	const code = larkCodeOf(body);
	const detail = reason || statusText || 'request failed';
	const head = `Lark ${status}: ${detail}${code !== undefined && code !== 0 ? ` (code ${code})` : ''}`;
	const text = parts.length > 0 ? `${head}. ${parts.join('. ')}` : head;
	return text.length > 800 ? `${text.slice(0, 797)}...` : text;
}

/** A letter or a digit: a sent value without one is never scrubbed (Y91, Y106). */
const HAS_WORD = /[\p{L}\p{N}]/u;

/**
 * Strings shorter than this are matched as whole words only, so they can't
 * take out letters or digits inside other words.
 */
const WHOLE_WORD_BELOW = 6;

/**
 * Sent strings shorter than this are left in an error message ("a", "is",
 * "US" are words of Lark's own text too), except under an id field or in the
 * path, where even a short value names a record.
 */
const SHORTEST_SCRUBBED = 3;

/** The snake_case and camelCase segments of a field name: `phoneNumber` → phone, number. */
function segmentsOf(key: string): string[] {
	return key
		.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter(Boolean);
}

/** Field-name segments that mark a secret or a person's contact detail. */
const SECRET_SEGMENTS: ReadonlySet<string> = new Set([
	'pass',
	'password',
	'passwd',
	'passcode',
	'secret',
	'token',
	'credential',
	'credentials',
	'otp',
	'pin',
	'signature',
	'key',
	'phone',
	'mobile',
	'email',
	'address',
]);

/**
 * True for a field whose value is a secret or contact detail: a whole
 * segment of its name matches (`app_secret`, `mobile`, `user_email`), or it
 * ends in a code or number of that kind (`otp_code`, `phone_number`). A
 * segment never matches inside a word (`max_tokens`, `page_number`,
 * `country_code`, `keyword` don't).
 */
export function isLarkSecretField(key: string): boolean {
	const segments = segmentsOf(key);
	if (segments.some((segment) => SECRET_SEGMENTS.has(segment))) return true;
	const [last, before] = [segments.at(-1), segments.at(-2)];
	if (last === 'code') {
		return ['verification', 'verify', 'auth', 'sms', 'security'].includes(
			before ?? '',
		);
	}
	if (last === 'number') {
		return ['card', 'account', 'passport', 'license', 'tax'].includes(
			before ?? '',
		);
	}
	return false;
}

/** An id field (`user_id`, `chatId`, `ids`), whose short values still name a record. */
function isIdField(key: string): boolean {
	return segmentsOf(key).some(
		(segment) => segment === 'id' || segment === 'ids' || segment === 'guid',
	);
}

type SentString = { text: string; wholeWord: boolean };

/**
 * Every string this call sent (JSON body, form text fields and file names,
 * query values, path values, and the values inside a string that holds JSON,
 * such as a message's `content`), longest first, so a message that quotes one
 * back loses it while keeping its reason. Any of them can be user data (a
 * message, a name), so length doesn't exempt one; short ones are matched as
 * whole words, and one or two characters only under an id or secret field,
 * wherever it was sent.
 */
function sentStrings(request: ApiError['request']): SentString[] {
	const found = new Map<string, boolean>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (
		value: unknown,
		depth: number,
		secret: boolean,
		sentBody = false,
		idField = false,
	) => {
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			const short = value.length < SHORTEST_SCRUBBED;
			// A value with no letter or digit (' ', '-', '""') matches all over
			// Lark's own text and would garble it, so it isn't listed (Y106).
			if (
				HAS_WORD.test(value) &&
				(!short || idField || secret) &&
				!found.has(value)
			) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			// A string holding JSON (a message's `content`, a card) carries the
			// values Lark may quote back on their own.
			const head = value.trimStart()[0];
			if ((head === '{' || head === '[') && value.length <= 1_000_000) {
				try {
					visit(JSON.parse(value), depth + 1, secret, sentBody, idField);
				} catch {
					// Not JSON after all: the string itself is already listed.
				}
			}
			return;
		}
		// A number is scrubbed only as an identifier or a secret (`user_id`,
		// `verification_code`); coordinates, amounts and page sizes are not, so
		// Lark's reason keeps "40,000" whole instead of "[REDACTED],000" (Y98).
		if (typeof value === 'number' && (secret || idField)) {
			const text = String(value);
			if (!found.has(text)) found.set(text, true);
			return;
		}
		if (Array.isArray(value)) {
			// A file sent as a JSON array of byte values (Sheets v2 import and
			// write-image) is binary data, not values Lark could quote back.
			if (isByteArray(value)) return;
			for (const item of value) {
				visit(item, depth + 1, secret, sentBody, idField);
			}
			return;
		}
		if (typeof FormData !== 'undefined' && value instanceof FormData) {
			// Every text part (objects and lists go as JSON text, parsed above)
			// and file names; file contents are never read. Uploads send no
			// other kind of part (endpoints/operations.ts buildForm).
			value.forEach((entry, name) => {
				const partSecret = secret || isLarkSecretField(name);
				if (typeof entry === 'string') {
					visit(entry, depth + 1, partSecret, true, isIdField(name));
				} else if (typeof File !== 'undefined' && entry instanceof File) {
					visit(entry.name, depth + 1, partSecret, true);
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
					secret || isLarkSecretField(key),
					sentBody,
					isIdField(key),
				);
			}
		}
	};
	visit(request.body, 0, false, true);
	visit(request.query, 0, false);
	// Path values by their own names, like body fields: an id or a token
	// (`message_id`, `app_token`) at any length, anything else (a sheet
	// `range`) from three characters (Y81).
	visit(request.path, 0, false);
	return [...found]
		.map(([text, wholeWord]) => ({ text, wholeWord }))
		.sort((a, b) => b.text.length - a.text.length);
}

/** More than this many byte values in one list is a file's bytes. */
const BYTE_ARRAY_MIN = 64;

// `unknown` because the list holds any validated JSON values.
function isByteArray(list: unknown[]): boolean {
	return (
		list.length > BYTE_ARRAY_MIN &&
		list.every(
			(item) =>
				typeof item === 'number' &&
				Number.isInteger(item) &&
				item >= 0 &&
				item <= 255,
		)
	);
}

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * An email address: a provider's error text can name a person the call never
 * sent. The lookbehind starts a match only at the start of a local part, so a
 * long run of letters with no `@` is scanned once.
 */
const EMAIL =
	/(?<![A-Za-z0-9._%+-])[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;

/**
 * A phone number: `+` and 7 to 15 digits, or ten digits written
 * `(415) 555-0142`, `415-555-0142`, `415 555 0142` or `415.555.0142`. Each
 * step takes one digit, so a long run of digits is scanned once.
 */
const PHONE =
	/(?<![\w+])\+\d(?:[ .()-]{0,2}\d){6,14}(?!\d)|(?<![\w.-])(?:\(\d{3}\) ?|\d{3}[ .-])\d{3}[ .-]\d{4}(?![\w])/g;

/** A Lark access token (`t-…` tenant, `u-…` user) quoted anywhere. */
const TOKEN = /(?<![\w-])[tu]-[A-Za-z0-9._-]{16,}/g;

/** Patterns replaced whether the call sent them or not. */
const UNSENT: readonly (readonly [RegExp, string])[] = [
	[EMAIL, '[email]'],
	[PHONE, '[phone]'],
	[TOKEN, REDACTED],
];

/**
 * Lark's own help and support addresses: its open-platform and product
 * pages (`https://open.larksuite.com/document/...`, `www.feishu.cn`) and a
 * support mailbox. They are protected before the scrub, so a caller who sent
 * `https://open.larksuite.com/` (a card link, as the docs examples do) can't
 * turn a help link into "[REDACTED]document/..." (Y97). Tenant pages
 * (`acme.larksuite.com/docx/...`) and calendar ids are not protected.
 */
const VENDOR_ADDRESS =
	/https?:\/\/(?:open|www)\.(?:larksuite\.com|feishu\.cn)(?:\/[^\s"'<>)\]]*)?|(?<![\w.+-])(?:support|help|feedback)@(?:larksuite\.com|feishu\.cn|bytedance\.com)(?![\w.-])/g;

/**
 * Marks every sent string and every UNSENT match on the text as it came
 * back, then replaces each run of overlapping marks once, with the label of
 * its outermost mark. Marks inside Lark's own addresses are dropped first.
 */
function scrubText(text: string, sent: SentString[]): string {
	const marks: { start: number; end: number; label: string }[] = [];
	const vendorAddresses = [...text.matchAll(VENDOR_ADDRESS)].map((match) => ({
		start: match.index ?? 0,
		end: (match.index ?? 0) + match[0].length,
	}));
	for (const [pattern, label] of UNSENT) {
		for (const match of text.matchAll(pattern)) {
			const at = match.index ?? 0;
			marks.push({ start: at, end: at + match[0].length, label });
		}
	}
	for (const item of sent) {
		// An empty string matches at every index and never advances (Y91).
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
	const [first, ...rest] = marks
		.filter(
			(mark) =>
				!vendorAddresses.some(
					(range) => mark.start >= range.start && mark.end <= range.end,
				),
		)
		.sort((a, b) => a.start - b.start || b.end - a.end);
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
 * email address, phone number and Lark token with a label, sent or not.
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
			// A key can be caller data too. A changed key becomes `[REDACTED]#n`,
			// counted per object; a key that already looks like one is renamed
			// too, so none overwrites another.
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
	// A number the call sent (a phone number, a cell value) can come back as a number.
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
 * `<base>/open-apis/im/v1/messages/om_1?user_id_type=open_id` →
 * `<base>/open-apis/im/v1/messages/{message_id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/open-apis/im/v1/chats?page_size=5` → `https://…/open-apis/im/v1/chats?[REDACTED]`. */
export function withoutQuery(url: string): string {
	const mark = url.indexOf('?');
	return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
}

/**
 * Fields an error body may use to echo back what was sent: Lark's
 * `field_violations[].value` quotes the value it refused.
 */
const ECHO_KEYS = new Set(['value', 'values', 'input', 'received', 'params']);

/**
 * Drops fields a validation error may use to echo back what was sent.
 * `details[].value` is Lark's explanation of a `key`, not an echo, and stays.
 */
// `unknown` because the error body is untrusted provider JSON.
function withoutEchoedValues(body: unknown, depth = 0, parent = ''): unknown {
	if (typeof body !== 'object' || body === null) return body;
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (Array.isArray(body)) {
		return body.map((item) => withoutEchoedValues(item, depth + 1, parent));
	}
	// `unknown` because each field keeps its own type.
	const result: Record<string, unknown> = {};
	for (const [key, value] of Object.entries(body)) {
		if (ECHO_KEYS.has(key) && parent !== 'details') continue;
		result[key] = withoutEchoedValues(value, depth + 1, key);
	}
	return result;
}
