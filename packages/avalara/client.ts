import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * AvaTax REST v2 in production
 * (https://developer.avalara.com/api-reference/avatax/rest/v2/). Every route
 * takes HTTP Basic credentials: the account ID and a license key.
 */
export const AVALARA_API_BASE = 'https://rest.avatax.com';

export const AVALARA_DEFAULT_TIMEOUT_MS = 60_000;

/**
 * Y46: AvaTax states no per-route time limit; its official SDK waits 20
 * minutes on every call (AvaTaxClient.ts, `timeout = 1200000`). The calls
 * that calculate tax count against the plan's transaction volume even when
 * the caller stops waiting, and file builds and downloads can run long, so
 * those get the SDK's wait. Every other call gets a minute.
 */
export const AVALARA_LONG_TIMEOUT_MS = 1_200_000;

const AVALARA_LONG_OPERATIONS: ReadonlySet<string> = new Set([
	'transactions.create',
	'transactions.createOrAdjust',
	'transactions.adjust',
	'transactions.refund',
	'transactions.addLines',
	'transactions.deleteLines',
	'multiDocument.create',
	'multiDocument.adjust',
	'multiDocument.refund',
	'batches.createTransaction',
	'taxContent.buildFile',
	'taxContent.buildFileForLocation',
	'taxContent.downloadRatesByZipCode',
	'reports.download',
	'reports.downloadAuditLog',
	'batches.download',
	'certificates.downloadImage',
]);

/** How long a call to `id` waits for AvaTax. */
export function avalaraTimeoutMs(id: string): number {
	return AVALARA_LONG_OPERATIONS.has(id)
		? AVALARA_LONG_TIMEOUT_MS
		: AVALARA_DEFAULT_TIMEOUT_MS;
}

/** Largest file the upload routes send. */
export const AVALARA_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type AvalaraCallContext = {
	key: string;
	tenantId?: string;
	options: { baseUrl?: string; accountId?: string; environment?: string };
};

/** AvaTax's sandbox; a sandbox account has its own account ID and license key. */
export const AVALARA_SANDBOX_BASE = 'https://sandbox-rest.avatax.com';

/**
 * Names this software to Avalara, as AvaTax asks every caller to
 * (`X-Avalara-Client: app; version; adapter; version`).
 */
export const AVALARA_CLIENT_HEADER =
	'Corsair; 0.1.0; @corsair-dev/avalara; 0.1.0';

export type AvalaraEnvironment = 'production' | 'sandbox';

/** One AvaTax login: the license key, its account ID and the environment they belong to. */
export type AvalaraCredential = {
	key: string;
	accountId: string;
	environment: AvalaraEnvironment;
};

/** `sandbox` or `production` (production when left out); anything else is refused. */
export function avalaraEnvironment(
	value: string | undefined,
): AvalaraEnvironment {
	const environment = (value ?? '').trim().toLowerCase();
	if (environment === '' || environment === 'production') return 'production';
	if (environment === 'sandbox') return 'sandbox';
	throw new Error('Avalara environment must be "sandbox" or "production"');
}

/** The numeric AvaTax account ID; anything else is refused before it reaches a header. */
export function avalaraAccountId(value: string): string {
	const id = value.trim();
	if (!/^\d{1,12}$/.test(id)) {
		throw new Error('Avalara account ID must be the numeric AvaTax account ID');
	}
	return id;
}

/** The key builder's value: a bare license key (options) or the stored key, account ID and environment as JSON. */
function boundCredential(value: string): {
	key: string;
	accountId?: string;
	environment?: string;
} {
	if (!value.startsWith('{')) return { key: value };
	try {
		const parsed: unknown = JSON.parse(value);
		if (
			parsed &&
			typeof parsed === 'object' &&
			'key' in parsed &&
			typeof parsed.key === 'string'
		) {
			// A stored field may be missing; the ones present still bind the key.
			const field = (name: 'accountId' | 'environment') => {
				// `unknown` because the envelope is parsed JSON.
				const stored: unknown = (parsed as Record<string, unknown>)[name];
				return typeof stored === 'string' && stored ? stored : undefined;
			};
			return {
				key: parsed.key,
				accountId: field('accountId'),
				environment: field('environment'),
			};
		}
	} catch {
		// Only a credential envelope from the key builder has this form.
	}
	throw new AuthMissingError('avalara', 'api_key');
}

/**
 * The credential a call uses. Stored values win; the `accountId` and
 * `environment` options fill in for the default tenant only, and a stored
 * value that differs from the option is refused rather than mixed (rule 13).
 */
export function avalaraCredentialOf(
	ctx: AvalaraCallContext,
): AvalaraCredential {
	const local =
		(ctx.tenantId ?? 'default') === 'default' ? ctx.options : undefined;
	const bound = boundCredential(ctx.key);
	if (
		bound.accountId &&
		local?.accountId &&
		avalaraAccountId(bound.accountId) !== avalaraAccountId(local.accountId)
	) {
		throw new Error('Avalara license key belongs to a different account');
	}
	if (
		bound.environment &&
		local?.environment &&
		avalaraEnvironment(bound.environment) !==
			avalaraEnvironment(local.environment)
	) {
		throw new Error('Avalara license key belongs to a different environment');
	}
	const accountId = bound.accountId ?? local?.accountId;
	if (!bound.key || !accountId) {
		throw new AuthMissingError('avalara', 'api_key');
	}
	return {
		key: bound.key,
		accountId: avalaraAccountId(accountId),
		environment: avalaraEnvironment(bound.environment ?? local?.environment),
	};
}

/**
 * The escapes AvaTax asks for in company, transaction and item codes ("If
 * your companyCode or transactionCode contains any of these characters /, +,
 * ? or a space please use the following encoding"); a space becomes `%20`.
 */
const AVATAX_PATH_ESCAPES: Record<string, string> = {
	'%': '_-ava25-_',
	'/': '_-ava2f-_',
	'+': '_-ava2b-_',
	'?': '_-ava3f-_',
	'#': '_-ava23-_',
};

/**
 * Path values are ids and codes. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked. AvaTax's escapes go first, so a code keeps its `/`.
 */
export function encodeAvalaraPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Avalara path value');
	}
	return encodeURIComponent(
		value.replace(/[%/+?#]/g, (char) => AVATAX_PATH_ESCAPES[char] ?? char),
	);
}

export type AvalaraHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type AvalaraRequest = {
	method: AvalaraHttpMethod;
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
	/**
	 * Caller strings that aren't values the transport can see: map keys
	 * (metadata keys) and file names. Scrubbed from error bodies like the
	 * values sent.
	 */
	sensitive?: string[];
	/** Enum values and field names the caller sent: left in error bodies, so the vendor's reason survives (Y49). */
	plain?: string[];
	/** How long to wait for AvaTax (Y46); a minute when left out. */
	timeoutMs?: number;
};

/** The API base: the plugin's `baseUrl` option (a proxy), else the host of the account's environment. */
export function baseUrlOf(
	ctx: AvalaraCallContext,
	environment: AvalaraEnvironment = 'production',
): string {
	const configured =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.baseUrl?.trim()
			: undefined;
	if (!configured) {
		return environment === 'sandbox' ? AVALARA_SANDBOX_BASE : AVALARA_API_BASE;
	}
	const url = new URL(configured);
	if (url.href.includes('?') || url.href.includes('#')) {
		throw new Error('Avalara baseUrl cannot include a query or fragment');
	}
	// The key travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'Avalara baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	return configured.replace(/\/+$/, '');
}

/** The Basic credential AvaTax signs in with: base64 of `accountId:licenseKey`. */
export function avalaraBasicCredential(credential: AvalaraCredential): string {
	return Buffer.from(`${credential.accountId}:${credential.key}`).toString(
		'base64',
	);
}

function configFor(
	base: string,
	credential: AvalaraCredential,
	timeoutMs: number = AVALARA_DEFAULT_TIMEOUT_MS,
) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeAvalaraPathValue,
		TIMEOUT: timeoutMs,
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Basic ${avalaraBasicCredential(credential)}`,
			'X-Avalara-Client': AVALARA_CLIENT_HEADER,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core sleeps any `Retry-After` in full, however long (an hourly or daily
 * reset), so it sends each request once (`maxRetries: 0`) and
 * `makeAvalaraRequest` retries a 429 itself: up to three times, after
 * `Retry-After` (seconds) or 1, 2 and 4 seconds, and never when the wait would
 * pass a minute. That 429 reaches the caller at once with its `retryAfter`.
 * AvaTax answers 429 (`RateLimitExceededError`) when a call passes the
 * account's concurrent transaction limit, and the free tax-rate routes
 * (`taxContent.getRatesByAddress`, `getRatesByPostalCode`) have a rate limit
 * of their own. AvaTax documents no rate-limit headers; only `Retry-After` is
 * read.
 */
export const AVALARA_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
	},
};

/** How many times a 429 is retried. */
export const AVALARA_MAX_RETRIES = 3;

/** The longest wait before a retry; a longer `Retry-After` fails at once. */
export const AVALARA_MAX_RETRY_WAIT_MS = 60_000;

/**
 * The longest one call waits in all its retries together (Y64): a call
 * that blocks for minutes looks hung, so past this the error goes back.
 */
export const AVALARA_MAX_TOTAL_RETRY_WAIT_MS = 60_000;

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: not a 429, out of retries, a wait past a minute.
 */
export function avalaraRetryWaitMs(
	error: ApiError,
	attempt: number,
): number | undefined {
	if (error.status !== 429 || attempt > AVALARA_MAX_RETRIES) return undefined;
	const wait = error.retryAfter ?? 1000 * 2 ** (attempt - 1);
	return wait > AVALARA_MAX_RETRY_WAIT_MS ? undefined : wait;
}

function mediaTypeFor(options: AvalaraRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	if (typeof FormData !== 'undefined' && body instanceof FormData) {
		return undefined;
	}
	return 'application/json';
}

/**
 * Sends one Avalara call through core's transport; retries a 429 as
 * `avalaraRetryWaitMs` allows and raises `ApiError` with the status.
 */
export async function makeAvalaraRequest(
	ctx: AvalaraCallContext,
	options: AvalaraRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('avalara', 'api_key');
	}
	const credential = avalaraCredentialOf(ctx);
	const base = baseUrlOf(ctx, credential.environment);
	const config = configFor(base, credential, options.timeoutMs);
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
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		try {
			return await request<unknown>(config, requestOptions, {
				rateLimitConfig: AVALARA_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			const wait =
				error instanceof ApiError
					? avalaraRetryWaitMs(error, attempt)
					: undefined;
			if (
				wait !== undefined &&
				waited + wait <= AVALARA_MAX_TOTAL_RETRY_WAIT_MS
			) {
				waited += wait;
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			if (error instanceof ApiError) {
				throw withoutRequestData(
					error,
					credential.key,
					base,
					[
						...(options.sensitive ?? []),
						credential.accountId,
						// A proxy can echo the Authorization header it was sent.
						avalaraBasicCredential(credential),
					],
					options.plain,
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
 * Core keeps the sent body on `ApiError.request`. AvaTax requests and responses carry private tax data (transactions, customers, exemption certificates, company tax IDs and filing details) so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Avalara quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Avalara's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = AVALARA_API_BASE,
	sensitive: readonly string[] = [],
	plain: readonly string[] = [],
): ApiError {
	const plainValues = new Set(plain);
	const sent = [
		...(key ? [{ text: key, wholeWord: false, secret: true }] : []),
		...sensitive
			.filter((text) => text.length >= 1)
			.map((text) => ({
				text,
				wholeWord: text.length < WHOLE_WORD_BELOW,
				secret: true,
			})),
		...sentStrings(error.request).filter((item) => !plainValues.has(item.text)),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(error.body), sent);
	const message = avalaraErrorMessage(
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

/** `code: message` for AvaTax's `{ code, message, details[] }` error object, plus distinct detail descriptions. */
// `unknown` because the body is untrusted provider JSON.
function avataxErrorObject(error: Record<string, unknown>): string | undefined {
	const code = typeof error.code === 'string' ? error.code : undefined;
	const details = (
		Array.isArray(error.details) ? error.details.slice(0, 3) : []
	).filter(
		(item): item is Record<string, unknown> =>
			typeof item === 'object' && item !== null,
	);
	// The error pages print bodies whose message sits only in `details`.
	const message =
		textOf(error.message) ??
		(details[0] ? textOf(details[0].message) : undefined);
	// Y51: `refersTo` names the field at fault and `target` says whose fault it is
	// (IncorrectData = the caller's input, HttpRequest, Unknown); both are documented hints.
	const extra = details
		.flatMap((detail) => [
			textOf(detail.message),
			textOf(detail.description),
			typeof detail.refersTo === 'string' && detail.refersTo
				? `refers to ${detail.refersTo}`
				: undefined,
		])
		.filter(
			(text): text is string => typeof text === 'string' && text !== message,
		);
	const target =
		typeof error.target === 'string' &&
		error.target &&
		error.target !== 'Unknown'
			? error.target
			: undefined;
	const said = code && message ? `${code}: ${message}` : (message ?? code);
	const head = said && target ? `${said} (target ${target})` : said;
	const parts = [head, ...new Set(extra)].filter(
		(part): part is string => typeof part === 'string' && part.length > 0,
	);
	return parts.length > 0 ? parts.join('; ') : undefined;
}

/**
 * The reason in an AvaTax error body: `{ error: { code, message, details } }`
 * (or the same fields at the top level, as the RateLimitExceededError page
 * shows), an RFC 7807 problem (`title`, `detail`, `errors` by field), or an
 * OAuth-style `{ error, error_description }`.
 */
// `unknown` because the body is untrusted provider JSON.
export function avalaraErrorReason(body: unknown): string | undefined {
	if (typeof body !== 'object' || body === null || Array.isArray(body)) {
		return undefined;
	}
	// `unknown` because each field is narrowed one by one.
	const fields = body as Record<string, unknown>;
	if (typeof fields.error === 'object' && fields.error !== null) {
		return avataxErrorObject(fields.error as Record<string, unknown>);
	}
	if (typeof fields.error === 'string') {
		const description = textOf(fields.error_description);
		return description ? `${fields.error}: ${description}` : fields.error;
	}
	if (typeof fields.code === 'string' && Array.isArray(fields.details)) {
		return avataxErrorObject(fields);
	}
	const problems =
		typeof fields.errors === 'object' &&
		fields.errors !== null &&
		!Array.isArray(fields.errors)
			? Object.entries(fields.errors as Record<string, unknown>)
					.slice(0, 3)
					.map(([field, value]) => {
						const text = textOf(value);
						return text ? `${field}: ${text}` : undefined;
					})
			: [];
	const parts = [
		textOf(fields.title),
		textOf(fields.detail),
		...problems,
	].filter(
		(part): part is string => typeof part === 'string' && part.length > 0,
	);
	return parts.length > 0 ? parts.join('; ') : undefined;
}

/**
 * The reason in an Avalara error body: AvaTax's shapes (above), or `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function avalaraErrorMessage(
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
		avalaraErrorReason(body) ??
		textOf(fields.message) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `Avalara ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/**
 * Strings shorter than this are matched as whole words only, down to one
 * character (a last name `Q`), so they can't take out letters or digits
 * inside other words.
 */
const WHOLE_WORD_BELOW = 6;
/** Words that make a key secret or personal wherever they stand in it. */
const SECRET_WORDS = new Set([
	'password',
	'passcode',
	'passphrase',
	'secret',
	'credential',
	'credentials',
	'otp',
	'pin',
	'cvv',
	'cvc',
	'ssn',
	'signature',
	'phone',
	'email',
	'address',
]);

/** `key`, `token`, `code` and `number` are secret only after one of these words. */
const SECRET_PAIRS: Record<string, RegExp> = {
	key: /^(?:api|access|private|secret|signing|security|client|session|dev|app|auth|license)$/,
	token: /^(?:api|access|refresh|bearer|id|auth|session|app|pan|card)$/,
	code: /^(?:otp|mfa|verification|auth|security|sms|access|pin)$/,
	number:
		/^(?:account|routing|card|tax|phone|iban|ssn|passport|license|social)$/,
};

/**
 * Numbers under keys like these (a phone number, a code) are scrubbed at any size. Y78: a key
 * is split into words (`accountNumber`, `account_number`), so `max_tokens`, `pageNumber`,
 * `country_code` and `keyword` stay ordinary keys.
 */
export function isSecretKey(key: string): boolean {
	const words = key
		.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter(Boolean);
	const last = words[words.length - 1] ?? '';
	if (words.length === 1 && /^(?:pass|token|key|code|to|from)$/.test(last)) {
		return true;
	}
	if (words.some((word) => SECRET_WORDS.has(word))) return true;
	const before = words[words.length - 2];
	return before !== undefined && (SECRET_PAIRS[last]?.test(before) ?? false);
}

/** Keys whose values are ids (`id`, `vendorId`, `ids`, `vendor_id`): short ones are scrubbed too. */
const IDENTIFIER_KEY = /(?:^ids?|Ids?|IDs?|_ids?)$/;

/** Y98: keys whose number values identify something (`accountNumber`, `invoiceNo`). */
const NUMBERED_KEY = /(?:Number|number|No|_no)$/;

/** A string to scrub; `secret` ones (the key, credentials) are scrubbed even inside the vendor's own spans (Y117). */
type SentString = { text: string; wholeWord: boolean; secret?: boolean };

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
		identifier = false,
		numbered = false,
	) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			// Y49: under 3 characters only in an id field; elsewhere a value like
			// `US` or `in` would erase the vendor's own words.
			// Y91: an empty value is never collected (it matches everywhere).
			if (
				value.length > 0 &&
				(value.length >= 3 || identifier) &&
				!found.has(value)
			) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			return;
		}
		// Y98: a number is scrubbed only when it was sent as an identifier or under
		// a secret-looking key; amounts, quantities and coordinates are the
		// vendor's words too ("between 0 and 1000").
		if (typeof value === 'number' && (secret || identifier || numbered)) {
			const text = String(value);
			if ((text.length >= 3 || identifier || secret) && !found.has(text)) {
				found.set(text, true);
			}
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) {
				visit(item, depth + 1, secret, sentBody, identifier, numbered);
			}
			return;
		}
		if (typeof FormData !== 'undefined' && value instanceof FormData) {
			// Text fields and file names; file contents are never read.
			value.forEach((entry) => {
				if (typeof entry === 'string')
					visit(entry, depth + 1, secret, sentBody);
				else if (typeof File !== 'undefined' && entry instanceof File) {
					visit(entry.name, depth + 1, secret, sentBody);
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
					secret || isSecretKey(key),
					sentBody,
					identifier || IDENTIFIER_KEY.test(key),
					numbered || NUMBERED_KEY.test(key),
				);
			}
		}
	};
	visit(request.body, 0, false, true);
	visit(request.query, 0, false);
	// Y81: path values get the same floor as body values; ids by their name.
	visit(request.path, 0, false, false);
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

/** Y97: the vendor's domain, whose addresses and hosts stay whole in its messages. */
const VENDOR_DOMAIN = 'avalara.com';

/**
 * Y117: the local parts of the vendor's role addresses (`support@`), the
 * only addresses at its domain kept in its messages.
 */
const VENDOR_ROLE =
	/^(?:support|help|api|apisupport|developer|developers|devsupport|noreply|no-reply|donotreply|security|privacy|billing|payments|info|partners|integrations)$/i;

/** Y117: labels of the vendor's own hosts (`developer.`, `api-sb.`), kept whole with its domain. */
const VENDOR_LABEL =
	/^(?:www|api|app|apps|docs|developer|developers|documentation|help|support|status|community|sandbox|stage|staging|prod|production|gateway|sso|auth|login|oauth|rest|sandbox-rest|api-p|api-sb|cdn|kb|knowledge)$/i;

/**
 * Where the vendor's own addresses and hosts (`support@avalara.com`,
 * `developer.avalara.com`) sit in `text`. Y117: only the vendor's exact
 * span, each edge anchored: the domain must end the host (never
 * `avalara.com.evil.net`), labels before it count only from VENDOR_LABEL,
 * and a local part only when it is a role (VENDOR_ROLE). Each scan back is
 * bounded, so a long text is still read once.
 */
function vendorRanges(text: string): { start: number; end: number }[] {
	const lower = text.toLowerCase();
	const ranges: { start: number; end: number }[] = [];
	for (
		let at = lower.indexOf(VENDOR_DOMAIN);
		at !== -1;
		at = lower.indexOf(VENDOR_DOMAIN, at + VENDOR_DOMAIN.length)
	) {
		const end = at + VENDOR_DOMAIN.length;
		if (/[A-Za-z0-9_-]/.test(text[end] ?? '')) continue;
		if (text[end] === '.' && /[A-Za-z0-9]/.test(text[end + 1] ?? '')) continue;
		if (at > 0 && /[A-Za-z0-9_-]/.test(text[at - 1] ?? '')) continue;
		let start = at;
		while (text[start - 1] === '.') {
			let label = start - 1;
			while (
				label > 0 &&
				start - 1 - label < 63 &&
				/[A-Za-z0-9-]/.test(text[label - 1] ?? '')
			) {
				label--;
			}
			if (!VENDOR_LABEL.test(text.slice(label, start - 1))) break;
			start = label;
		}
		if (text[start - 1] === '@') {
			let local = start - 1;
			while (
				local > 0 &&
				start - 1 - local < 64 &&
				/[A-Za-z0-9._%+-]/.test(text[local - 1] ?? '')
			) {
				local--;
			}
			if (VENDOR_ROLE.test(text.slice(local, start - 1))) start = local;
		}
		ranges.push({ start, end });
	}
	return ranges;
}

/** Y49/Y117: an address the vendor's text names that is one of its role addresses. */
function isVendorAddress(address: string): boolean {
	const at = address.lastIndexOf('@');
	if (!VENDOR_ROLE.test(address.slice(0, at))) return false;
	const host = address.slice(at + 1).toLowerCase();
	if (host === VENDOR_DOMAIN) return true;
	if (!host.endsWith(`.${VENDOR_DOMAIN}`)) return false;
	return host
		.slice(0, -VENDOR_DOMAIN.length - 1)
		.split('.')
		.every((label) => VENDOR_LABEL.test(label));
}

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
			if (pattern === EMAIL && isVendorAddress(match[0])) continue;
			const at = match.index ?? 0;
			marks.push({
				start: at + (match[1]?.length ?? 0),
				end: at + match[0].length,
				label,
			});
		}
	}
	// Y97/Y117: the vendor's own address or host stays whole, and only that
	// span: the rest of a sent value that overlaps it is still redacted, and a
	// credential is redacted even inside it.
	const vendor = vendorRanges(text);
	const mark = (start: number, end: number, secret: boolean) => {
		let from = start;
		if (!secret) {
			for (const range of vendor) {
				if (range.end <= from || range.start >= end) continue;
				if (range.start > from) {
					marks.push({ start: from, end: range.start, label: REDACTED });
				}
				from = Math.max(from, range.end);
			}
		}
		if (from < end) marks.push({ start: from, end, label: REDACTED });
	};
	for (const item of sent) {
		// Y91: indexOf('') never moves past its start, and an empty whole-word
		// pattern matches at every word boundary.
		if (!item.text) continue;
		if (item.wholeWord) {
			const pattern = new RegExp(
				`(?<![A-Za-z0-9])${escapeRegExp(item.text)}(?![A-Za-z0-9])`,
				'g',
			);
			for (const match of text.matchAll(pattern)) {
				const at = match.index ?? 0;
				mark(at, at + match[0].length, item.secret === true);
			}
			continue;
		}
		for (
			let at = text.indexOf(item.text);
			at !== -1;
			at = text.indexOf(item.text, at + item.text.length)
		) {
			mark(at, at + item.text.length, item.secret === true);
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
 * `<base>/api/v2/accounts/4821/audit?page_size=5` → `<base>/api/v2/accounts/{id}/audit?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = AVALARA_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/api/v2/accounts?page_size=5` → `https://…/api/v2/accounts?[REDACTED]`. */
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
