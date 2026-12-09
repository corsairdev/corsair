import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Mindbody's Public API v6 (https://developers.mindbodyonline.com/PublicDocumentation/V6)
 * and Webhooks API v1. Every Public API route takes the developer account's API
 * key in `Api-Key`, the business's site id in `SiteId` and, for client, sale
 * and staff data, a staff user token in `Authorization`.
 */
export const MINDBODY_API_BASE = 'https://api.mindbodyonline.com';

export const MINDBODY_DEFAULT_TIMEOUT_MS = 60_000;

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

/** The Webhooks API host: the subscription routes (`/push/api/v1`) live there. */
export const MINDBODY_PUSH_API_BASE = 'https://mb-api.mindbodyonline.com';

/** Mindbody asks every caller for a User-Agent. */
export const MINDBODY_USER_AGENT = 'Corsair (https://corsair.dev)';

/** What a call needs from the endpoint context. */
export type MindbodyCallContext = {
	key: string;
	tenantId?: string;
	options: {
		siteId?: string;
		staffUsername?: string;
		staffPassword?: string;
	};
};

/** One Mindbody connection: the API key, the business's site, and the staff login when there is one. */
export type MindbodyCredential = {
	key: string;
	siteId: string;
	staffUsername?: string;
	staffPassword?: string;
};

/** The key builder's value: a bare key (a test or a direct call) or the bound credential as JSON. */
function boundCredential(
	value: string,
): Partial<MindbodyCredential> & { key: string } {
	if (!value.startsWith('{')) return { key: value };
	try {
		const parsed: unknown = JSON.parse(value);
		if (
			parsed &&
			typeof parsed === 'object' &&
			'key' in parsed &&
			typeof parsed.key === 'string'
		) {
			// `unknown` because the envelope's other fields are narrowed one by one.
			const fields = parsed as Record<string, unknown>;
			const text = (name: string) => {
				const field = fields[name];
				return typeof field === 'string' && field ? field : undefined;
			};
			return {
				key: parsed.key,
				siteId: text('siteId'),
				staffUsername: text('staffUsername'),
				staffPassword: text('staffPassword'),
			};
		}
	} catch {
		// Only a credential envelope from the key builder has this form.
	}
	throw new AuthMissingError('mindbody', 'api_key');
}

/**
 * The credential a call uses: the key builder's bound values, with the plugin
 * options filling in for the default tenant only. A site that differs from the
 * `siteId` option is refused rather than mixed; the staff login is taken as a
 * pair.
 */
export function credentialOf(ctx: MindbodyCallContext): MindbodyCredential {
	const local =
		(ctx.tenantId ?? 'default') === 'default' ? ctx.options : undefined;
	const bound = boundCredential(ctx.key);
	const option = local?.siteId?.trim();
	if (bound.siteId && option && bound.siteId.trim() !== option) {
		throw new Error('Mindbody credential belongs to a different site');
	}
	const siteId = (bound.siteId ?? option)?.trim();
	if (!bound.key || !siteId) {
		throw new AuthMissingError('mindbody', 'api_key');
	}
	// The site id goes in a header: a whole number (the sandbox is -99).
	if (!/^-?\d{1,12}$/.test(siteId)) {
		throw new Error(
			'Invalid Mindbody site id (a whole number; -99 is the sandbox)',
		);
	}
	const login =
		bound.staffUsername && bound.staffPassword
			? {
					staffUsername: bound.staffUsername,
					staffPassword: bound.staffPassword,
				}
			: local?.staffUsername && local.staffPassword
				? {
						staffUsername: local.staffUsername,
						staffPassword: local.staffPassword,
					}
				: {};
	return { key: bound.key, siteId, ...login };
}

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeMindbodyPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Mindbody path value');
	}
	return encodeURIComponent(value);
}

export type MindbodyHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type MindbodyRequest = {
	method: MindbodyHttpMethod;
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

/**
 * Core sleeps any `Retry-After` in full, however long (an hourly or daily
 * reset), so it sends each request once (`maxRetries: 0`) and
 * `makeMindbodyRequest` retries a 429 itself: up to three times, after
 * `Retry-After` (seconds) or 1, 2 and 4 seconds, and never when the wait would
 * pass a minute. That 429 reaches the caller at once with its `retryAfter`.
 * Mindbody answers 429 above about 2,000 requests a minute and documents no
 * rate-limit headers.
 */
export const MINDBODY_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
	},
};

/** How many times a 429 is retried. */
export const MINDBODY_MAX_RETRIES = 3;

/** The longest wait before a retry; a longer `Retry-After` fails at once. */
export const MINDBODY_MAX_RETRY_WAIT_MS = 60_000;

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: not a 429, out of retries, a wait past a minute.
 */
export function mindbodyRetryWaitMs(
	error: ApiError,
	attempt: number,
): number | undefined {
	if (error.status !== 429 || attempt > MINDBODY_MAX_RETRIES) return undefined;
	const wait = error.retryAfter ?? 1000 * 2 ** (attempt - 1);
	return wait > MINDBODY_MAX_RETRY_WAIT_MS ? undefined : wait;
}

function mediaTypeFor(options: MindbodyRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	return 'application/json';
}

/** How long an issued staff user token is reused; Mindbody's last 24 hours. */
export const MINDBODY_STAFF_TOKEN_TTL_MS = 23 * 60 * 60 * 1000;

/** At most this many logins keep a token in memory; the oldest goes first. */
const MAX_CACHED_TOKENS = 200;

const staffTokens = new Map<
	string,
	{ token: Promise<string>; expiresAt: number }
>();

/**
 * The cache key of a login. The map lives in process memory next to the
 * credential the plugin already holds, and is never logged or sent.
 */
function loginId(credential: MindbodyCredential): string {
	return JSON.stringify([
		credential.key,
		credential.siteId,
		credential.staffUsername,
		credential.staffPassword,
	]);
}

/** Forgets every cached staff token (tests). */
export function clearMindbodyStaffTokens(): void {
	staffTokens.clear();
}

/** Asks Mindbody for a staff user token for the credential's login. */
async function issueStaffToken(
	credential: MindbodyCredential,
	base: string,
): Promise<string> {
	let answer: unknown;
	try {
		answer = await request<unknown>(
			configFor(base, credential),
			{
				method: 'POST',
				url: '/public/v6/usertoken/issue',
				body: {
					Username: credential.staffUsername,
					Password: credential.staffPassword,
				},
				mediaType: 'application/json',
			},
			{ rateLimitConfig: MINDBODY_RATE_LIMIT_CONFIG },
		);
	} catch (error) {
		if (error instanceof ApiError) {
			const clean = withoutRequestData(error, credential.key, base, [
				credential.staffUsername ?? '',
				credential.staffPassword ?? '',
			]);
			throw new ApiError(
				clean.request,
				{
					url: clean.url,
					ok: false,
					status: clean.status,
					statusText: clean.statusText,
					body: clean.body,
				},
				`Mindbody refused the staff login (staff_username, staff_password): ${clean.message}`,
				{
					retryAfter: clean.retryAfter,
					rateLimitReset: clean.rateLimitReset,
					rateLimitRemaining: clean.rateLimitRemaining,
					rateLimitLimit: clean.rateLimitLimit,
				},
			);
		}
		throw error;
	}
	const token =
		answer &&
		typeof answer === 'object' &&
		'AccessToken' in answer &&
		typeof answer.AccessToken === 'string'
			? answer.AccessToken
			: undefined;
	if (!token) throw new Error('Mindbody issued no staff user token');
	return token;
}

/**
 * The staff user token for the credential's login, or undefined without one:
 * the cached token while it is fresh, else a new one (concurrent calls share
 * one request). `fresh` drops a token Mindbody refused first.
 */
export async function mindbodyStaffToken(
	credential: MindbodyCredential,
	base: string,
	fresh?: string,
): Promise<string | undefined> {
	if (!credential.staffUsername || !credential.staffPassword) return undefined;
	const id = loginId(credential);
	const cached = staffTokens.get(id);
	if (cached && cached.expiresAt > Date.now()) {
		if (fresh === undefined || (await cached.token.catch(() => '')) !== fresh) {
			return cached.token;
		}
	}
	const token = issueStaffToken(credential, base);
	staffTokens.delete(id);
	staffTokens.set(id, {
		token,
		expiresAt: Date.now() + MINDBODY_STAFF_TOKEN_TTL_MS,
	});
	while (staffTokens.size > MAX_CACHED_TOKENS) {
		const oldest = staffTokens.keys().next().value;
		if (oldest === undefined) break;
		staffTokens.delete(oldest);
	}
	token.catch(() => {
		if (staffTokens.get(id)?.token === token) staffTokens.delete(id);
	});
	return token;
}

function configFor(
	base: string,
	credential: MindbodyCredential,
	staffToken?: string,
) {
	const push = base === MINDBODY_PUSH_API_BASE;
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeMindbodyPathValue,
		TIMEOUT: MINDBODY_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json',
			'Api-Key': credential.key,
			'User-Agent': MINDBODY_USER_AGENT,
			// The Webhooks API belongs to the developer account: no site, no staff.
			...(push ? {} : { SiteId: credential.siteId }),
			...(staffToken && !push ? { Authorization: staffToken } : {}),
		},
	} satisfies OpenAPIConfig;
}

/**
 * Sends one Mindbody call through core's transport: the Public API with the
 * site and, when the connection has a staff login, its staff user token
 * (issued again once when Mindbody answers 401); `/push/` routes to the
 * Webhooks API host with the API key only. Retries a 429 as
 * `mindbodyRetryWaitMs` allows and raises `ApiError` with the status.
 */
export async function makeMindbodyRequest(
	ctx: MindbodyCallContext,
	options: MindbodyRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('mindbody', 'api_key');
	}
	const credential = credentialOf(ctx);
	const push = options.path.startsWith('/push/');
	const base = push ? MINDBODY_PUSH_API_BASE : MINDBODY_API_BASE;
	let staffToken = push
		? undefined
		: await mindbodyStaffToken(credential, base);
	let reissued = false;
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
	const sensitive = () => [
		...(options.sensitive ?? []),
		...(staffToken ? [staffToken] : []),
		credential.staffUsername ?? '',
		credential.staffPassword ?? '',
	];
	for (let attempt = 1; ; attempt++) {
		try {
			return await request<unknown>(
				configFor(base, credential, staffToken),
				requestOptions,
				{ rateLimitConfig: MINDBODY_RATE_LIMIT_CONFIG },
			);
		} catch (error) {
			// A staff token Mindbody no longer takes (revoked, or the password
			// changed): one new token, one more try.
			if (
				error instanceof ApiError &&
				error.status === 401 &&
				staffToken &&
				!reissued
			) {
				reissued = true;
				staffToken = await mindbodyStaffToken(credential, base, staffToken);
				continue;
			}
			const wait =
				error instanceof ApiError
					? mindbodyRetryWaitMs(error, attempt)
					: undefined;
			if (wait !== undefined) {
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			if (error instanceof ApiError) {
				throw withoutRequestData(error, credential.key, base, sensitive());
			}
			throw error;
		}
	}
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Mindbody requests and responses carry private client data (names, emails, phone numbers, addresses, visits, purchases and payment details) so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Mindbody quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Mindbody's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = MINDBODY_API_BASE,
	sensitive: readonly string[] = [],
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sensitive
			.filter((text) => text.length >= 1)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(error.request),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(error.body), sent);
	const message = mindbodyErrorMessage(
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

/**
 * Mindbody's own error shapes: `{ Error: { Message, Code } }` (Public API) and
 * `{ Errors: [{ ErrorCode, ErrorType, ErrorMessage }] }` (Webhooks API; its
 * reference writes the names in camelCase, so both are read).
 */
// `unknown` because error bodies are untrusted provider JSON, narrowed below.
function mindbodyReason(fields: Record<string, unknown>): string | undefined {
	const error = fields.Error;
	if (typeof error === 'object' && error !== null && !Array.isArray(error)) {
		// `unknown` because the error object's fields are narrowed one by one.
		const inner = error as Record<string, unknown>;
		const parts = [textOf(inner.Code), textOf(inner.Message)].filter(Boolean);
		if (parts.length > 0) return parts.join(': ');
	}
	const list = Array.isArray(fields.Errors) ? fields.Errors : fields.errors;
	if (Array.isArray(list)) {
		const parts = list
			.map((item) => {
				if (typeof item !== 'object' || item === null) return undefined;
				// `unknown` because each entry's fields are narrowed one by one.
				const entry = item as Record<string, unknown>;
				const text = [
					textOf(entry.ErrorType ?? entry.errorType),
					textOf(entry.ErrorMessage ?? entry.errorMessage),
				]
					.filter(Boolean)
					.join(': ');
				return text || undefined;
			})
			.filter((part): part is string => typeof part === 'string')
			.slice(0, 5);
		if (parts.length > 0) return parts.join('; ');
	}
	return undefined;
}

/**
 * The reason in a Mindbody error body: Mindbody's `Error` object or `errors`
 * list, else `message`, `error`, `detail` or `errors`. A bare text body counts
 * unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function mindbodyErrorMessage(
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
		mindbodyReason(fields) ??
		textOf(fields.message) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `Mindbody ${status}: ${reason || statusText || 'request failed'}`;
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
		// A multipart upload: every field and each file's name was sent.
		if (typeof FormData !== 'undefined' && value instanceof FormData) {
			for (const [name, part] of value.entries()) {
				visit(
					typeof part === 'string' ? part : part.name,
					depth + 1,
					secret || SECRET_KEY.test(name),
					sentBody,
				);
			}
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
	visit(request.formData, 0, false, true);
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
 * `<base>/public/v6/pickaspot/v1/class/4821?page_size=5` → `<base>/public/v6/pickaspot/v1/class/{classId}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = MINDBODY_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/public/v6/appointment/staffappointments?page_size=5` → `https://…/public/v6/appointment/staffappointments?[REDACTED]`. */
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

/**
 * Provider text that arrives outside an HTTP error (a Webhooks API answer
 * that says it failed), with an error body's scrub: every string the call
 * sent, every email address and every phone number.
 */
export function scrubMindbodyText(
	text: string,
	request: MindbodyRequest,
): string {
	const sent = [
		...(request.sensitive ?? [])
			.filter((item) => item.length >= 1)
			.map((item) => ({
				text: item,
				wholeWord: item.length < WHOLE_WORD_BELOW,
			})),
		...sentStrings({
			method: request.method,
			url: request.path,
			path: request.pathParameters,
			query: request.query,
			body: request.body,
		}),
	].sort((a, b) => b.text.length - a.text.length);
	return scrubText(text, sent);
}
