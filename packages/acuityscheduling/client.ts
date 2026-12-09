import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Acuity Scheduling's API v1 (https://developers.acuityscheduling.com/reference).
 * Every route takes HTTP Basic credentials: the account's numeric User ID and
 * its API key (Integrations > API).
 */
export const ACUITYSCHEDULING_API_BASE = 'https://acuityscheduling.com/api/v1';

export const ACUITYSCHEDULING_DEFAULT_TIMEOUT_MS = 60_000;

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
export type AcuitySchedulingCallContext = {
	key: string;
	tenantId?: string;
	options: { userId?: string };
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeAcuitySchedulingPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid AcuityScheduling path value');
	}
	return encodeURIComponent(value);
}

export type AcuitySchedulingHttpMethod =
	| 'GET'
	| 'POST'
	| 'PUT'
	| 'PATCH'
	| 'DELETE';

export type AcuitySchedulingRequest = {
	method: AcuitySchedulingHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** The content type of a raw body. */
	mediaType?: string;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	/**
	 * Caller strings that aren't values the transport can see: map keys
	 * (metadata keys). Scrubbed from error bodies like the
	 * values sent.
	 */
	sensitive?: string[];
};

/** One Acuity login: the API key and the account's numeric User ID. */
export type AcuitySchedulingCredential = { key: string; userId: string };

/** The key builder's value: a bare key (options) or the stored key and user id as JSON. */
function boundCredential(value: string): { key: string; userId?: string } {
	if (!value.startsWith('{')) return { key: value };
	try {
		const parsed: unknown = JSON.parse(value);
		if (
			parsed &&
			typeof parsed === 'object' &&
			'key' in parsed &&
			typeof parsed.key === 'string'
		) {
			const userId: unknown = (parsed as Record<string, unknown>).userId;
			return {
				key: parsed.key,
				userId: typeof userId === 'string' && userId ? userId : undefined,
			};
		}
	} catch {
		// Only a credential envelope from the key builder has this form.
	}
	throw new AuthMissingError('acuityscheduling', 'api_key');
}

/**
 * The credential a call uses. A stored user id wins; the `userId` option
 * fills in for the default tenant only, and a stored user id that differs
 * from the option is refused rather than mixed.
 */
export function credentialOf(
	ctx: AcuitySchedulingCallContext,
): AcuitySchedulingCredential {
	const local =
		(ctx.tenantId ?? 'default') === 'default' ? ctx.options : undefined;
	const bound = boundCredential(ctx.key);
	const option = local?.userId?.trim();
	if (bound.userId && option && bound.userId.trim() !== option) {
		throw new Error(
			'Acuity Scheduling credential belongs to a different account',
		);
	}
	const userId = (bound.userId ?? option)?.trim();
	if (!bound.key || !userId) {
		throw new AuthMissingError('acuityscheduling', 'api_key');
	}
	// The user id is the Basic username: digits only, so it can't carry a colon.
	if (!/^\d{1,15}$/.test(userId)) {
		throw new Error('Invalid Acuity Scheduling user id (digits only)');
	}
	return { key: bound.key, userId };
}

function configFor(base: string, credential: AcuitySchedulingCredential) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeAcuitySchedulingPathValue,
		TIMEOUT: ACUITYSCHEDULING_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Basic ${Buffer.from(`${credential.userId}:${credential.key}`).toString('base64')}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Acuity allows 10 requests a second and 20 concurrent connections per IP and
 * sends no rate-limit headers. Core sleeps any `Retry-After` in full, however
 * long (an hourly or daily reset), so it sends each request once
 * (`maxRetries: 0`) and `makeAcuitySchedulingRequest` retries a 429 itself: up
 * to three times, after `Retry-After` (seconds) or 1, 2 and 4 seconds, and
 * never when the wait would pass a minute. That 429 reaches the caller at once
 * with its `retryAfter`.
 */
export const ACUITYSCHEDULING_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
	},
};

/** How many times a 429 is retried. */
export const ACUITYSCHEDULING_MAX_RETRIES = 3;

/** The longest wait before a retry; a longer `Retry-After` fails at once. */
export const ACUITYSCHEDULING_MAX_RETRY_WAIT_MS = 60_000;

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: not a 429, out of retries, a wait past a minute.
 */
export function acuitySchedulingRetryWaitMs(
	error: ApiError,
	attempt: number,
): number | undefined {
	if (error.status !== 429 || attempt > ACUITYSCHEDULING_MAX_RETRIES)
		return undefined;
	const wait = error.retryAfter ?? 1000 * 2 ** (attempt - 1);
	return wait > ACUITYSCHEDULING_MAX_RETRY_WAIT_MS ? undefined : wait;
}

/**
 * Fields an appointment answer carries that work for whoever holds them
 * (X68): the confirmation page links (a hashed link that opens the client's
 * appointment to view, cancel, reschedule or pay) and the package or coupon
 * code used. Dropped from every /appointments answer.
 */
const BEARER_FIELDS = [
	'confirmationPage',
	'confirmationPagePaymentLink',
	'certificate',
] as const;

function withoutBearerFields(answer: unknown): unknown {
	if (Array.isArray(answer)) return answer.map(withoutBearerFields);
	if (typeof answer !== 'object' || answer === null) return answer;
	// `unknown` because the answer is Acuity's JSON, checked by the output schema afterwards.
	const record = { ...(answer as Record<string, unknown>) };
	for (const name of BEARER_FIELDS) delete record[name];
	return record;
}

function mediaTypeFor(options: AcuitySchedulingRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

/**
 * Sends one AcuityScheduling call through core's transport; retries a 429 as
 * `acuitySchedulingRetryWaitMs` allows and raises `ApiError` with the status.
 */
export async function makeAcuitySchedulingRequest(
	ctx: AcuitySchedulingCallContext,
	options: AcuitySchedulingRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('acuityscheduling', 'api_key');
	}
	const credential = credentialOf(ctx);
	const base = ACUITYSCHEDULING_API_BASE;
	const config = configFor(base, credential);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	for (let attempt = 1; ; attempt++) {
		try {
			const answer = await request<unknown>(config, requestOptions, {
				rateLimitConfig: ACUITYSCHEDULING_RATE_LIMIT_CONFIG,
			});
			return options.path === '/appointments' ||
				options.path.startsWith('/appointments/')
				? withoutBearerFields(answer)
				: answer;
		} catch (error) {
			const wait =
				error instanceof ApiError
					? acuitySchedulingRetryWaitMs(error, attempt)
					: undefined;
			if (wait !== undefined) {
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			if (error instanceof ApiError) {
				throw withoutRequestData(error, credential.key, base, [
					...(options.sensitive ?? []),
					credential.userId,
				]);
			}
			throw error;
		}
	}
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Acuity Scheduling requests and responses carry private client data (names, emails, phone numbers, appointments and intake form answers) so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case AcuityScheduling quotes them back, and only a code Acuity
 * documents keeps its message (acuityErrorBody).
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides AcuityScheduling's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = ACUITYSCHEDULING_API_BASE,
	sensitive: readonly string[] = [],
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sensitive
			.filter((text) => text.length >= 1)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const body = acuityErrorBody(
		scrubSent(withoutEchoedValues(error.body), sent),
		error.status,
	);
	const message = acuityschedulingErrorMessage(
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
			url: routeUrl(error.url, error.request.url, base),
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

/**
 * The error codes Acuity documents (its reference pages and Errors page,
 * 2026-12-08; `client_aready_exists` is spelled as Acuity sends it). Each
 * message is built from the request alone: a field or parameter name, or an
 * id, time or code the call sent ('Attribute "firstName" is required.', 'The
 * time "…" is not an available time slot.'), and what the call sent is
 * scrubbed before this runs.
 */
const DOCUMENTED_CODES = new Set([
	'bad_request',
	'cancel_not_allowed',
	'cancel_too_close',
	'certificate_uses',
	'client_aready_exists',
	'client_not_found',
	'expired_certificate',
	'forbidden',
	'internal_server_error',
	'invalid_appointment_type',
	'invalid_calendar',
	'invalid_certificate',
	'invalid_certificate_type',
	'invalid_datetime',
	'invalid_email',
	'invalid_fields',
	'invalid_month',
	'invalid_name',
	'invalid_product',
	'invalid_request',
	'invalid_time',
	'invalid_timezone',
	'method_not_allowed',
	'no_available_calendar',
	'not_available',
	'not_available_max_days_in_advance',
	'not_available_min_hours_in_advance',
	'not_found',
	'required_appointment_type_id',
	'required_date',
	'required_datetime',
	'required_email',
	'required_field',
	'required_first_name',
	'required_last_name',
	'required_month',
	'reschedule_canceled',
	'reschedule_not_allowed',
	'reschedule_series',
	'reschedule_too_close',
	'too_many_requests',
	'unauthorized',
]);

/** A machine code: lower-case words joined by underscores. */
const ERROR_CODE = /^[a-z][a-z0-9_]{0,63}$/;

/**
 * Acuity answers an error as `{status_code, message, error}`. Free text can
 * still name a client the call never sent, and a name can't be told apart
 * from other words, so only a documented code keeps its message. Any other
 * answer keeps its code (when it has one) and the status; its message becomes
 * the status description, and every other field is dropped.
 */
function acuityErrorBody(
	body: unknown,
	status: number,
): Record<string, unknown> {
	const fields =
		typeof body === 'object' && body !== null && !Array.isArray(body)
			? // `unknown` because an error body's fields are narrowed one by one below.
				(body as Record<string, unknown>)
			: {};
	const code =
		typeof fields.error === 'string' && ERROR_CODE.test(fields.error)
			? fields.error
			: undefined;
	const message =
		code && DOCUMENTED_CODES.has(code) && typeof fields.message === 'string'
			? fields.message
			: statusDescription(status);
	return { status_code: status, ...(code ? { error: code } : {}), message };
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
 * The reason in a AcuityScheduling error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function acuityschedulingErrorMessage(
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
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `AcuityScheduling ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/**
 * Strings shorter than this are matched as whole words only, down to one
 * character (a last name `Q`), so they can't take out letters or digits
 * inside other words.
 */
const WHOLE_WORD_BELOW = 6;
/** Numbers under keys like these (a phone number, a code) are scrubbed at any size. */
const SECRET_KEY =
	/pass|secret|token|credential|key$|otp|code$|phone|number|email|address|to$|from$/i;

type SentString = { text: string; wholeWord: boolean };

/**
 * Every string this call sent (JSON body, query values, path values), longest
 * first, so a message that quotes one back loses it while keeping its reason.
 * Any of them can be user data (a note, a name), so length doesn't exempt
 * one; short ones are matched as whole words, so they can't take out letters
 * or digits inside other words.
 */
function sentStrings(request: ApiError['request']): SentString[] {
	const found = new Map<string, boolean>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (
		value: unknown,
		depth: number,
		secret: boolean,
		sentBody = false,
	) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			if (value.length >= 1 && !found.has(value)) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			return;
		}
		// Any number in the body is customer data (a field value of 7500); in the query
		// (page sizes, limits) only five digits or more, or under a secret-looking key.
		if (
			typeof value === 'number' &&
			(secret || sentBody || Math.abs(value) >= 10_000)
		) {
			const text = String(value);
			if (!found.has(text)) found.set(text, true);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, secret, sentBody);
			return;
		}
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				visit(inner, depth + 1, secret || SECRET_KEY.test(key), sentBody);
			}
		}
	};
	visit(request.body, 0, false, true);
	visit(request.query, 0, false);
	visit(request.path, 0, true);
	return [...found]
		.map(([text, wholeWord]) => ({ text, wholeWord }))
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
 * `<base>/appointments/4821?page_size=5` → `<base>/appointments/{id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = ACUITYSCHEDULING_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/appointment-types?page_size=5` → `https://…/appointment-types?[REDACTED]`. */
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
