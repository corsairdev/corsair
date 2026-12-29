import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * ZohoBugTracker's HTTP API (https://www.zoho.com/projects/help/rest-api/bugtracker-api.html). Every route takes an OAuth access token in
 * the `Authorization` header.
 */
export const ZOHOBUGTRACKER_API_BASE = 'https://bugtracker.zoho.com';

export type ZohoBugTrackerRegion =
	| 'us'
	| 'eu'
	| 'in'
	| 'au'
	| 'jp'
	| 'ca'
	| 'sa'
	| 'ae'
	| 'cn'
	| 'uk'
	| 'sg';

const REGION_DOMAIN: Record<ZohoBugTrackerRegion, string> = {
	us: 'com',
	eu: 'eu',
	in: 'in',
	au: 'com.au',
	jp: 'jp',
	ca: 'ca',
	sa: 'sa',
	ae: 'ae',
	cn: 'com.cn',
	uk: 'uk',
	sg: 'sg',
};

const REGION_ACCOUNTS_DOMAIN: Record<ZohoBugTrackerRegion, string> = {
	us: 'accounts.zoho.com',
	eu: 'accounts.zoho.eu',
	in: 'accounts.zoho.in',
	au: 'accounts.zoho.com.au',
	jp: 'accounts.zoho.jp',
	ca: 'accounts.zohocloud.ca',
	sa: 'accounts.zoho.sa',
	ae: 'accounts.zoho.ae',
	cn: 'accounts.zoho.com.cn',
	uk: 'accounts.zoho.uk',
	sg: 'accounts.zoho.sg',
};

export const ZOHOBUGTRACKER_REGIONS = Object.keys(
	REGION_DOMAIN,
) as ZohoBugTrackerRegion[];

/**
 * The data center named by an `api_domain` from a Zoho token response:
 * https://www.zohoapis.<tld> or https://api.zoho.<tld> (also api.zohocloud.ca
 * for Canada). Only those https hosts of a known data center count; anything
 * else is undefined. The host itself is never called: calls go to that data
 * center's www.zohoapis.<tld>.
 */
export function zohobugtrackerRegionFromApiDomain(
	apiDomain: string,
): ZohoBugTrackerRegion | undefined {
	let host: string;
	try {
		const trimmed = apiDomain.trim();
		const url = new URL(
			trimmed.includes('://') ? trimmed : `https://${trimmed}`,
		);
		if (url.protocol !== 'https:') return undefined;
		host = url.hostname.toLowerCase();
	} catch {
		return undefined;
	}
	const regions = Object.keys(REGION_DOMAIN) as ZohoBugTrackerRegion[];
	return regions.find((region) => {
		const tld = REGION_DOMAIN[region];
		return (
			host === new URL(zohobugtrackerApiBase(region)).hostname ||
			host === `www.zohoapis.${tld}` ||
			host === `zohoapis.${tld}` ||
			host === `api.zoho.${tld}` ||
			// Canada's api host is on zohocloud.ca; api.zoho.ca stays accepted too.
			(region === 'ca' && host === 'api.zohocloud.ca')
		);
	});
}

/** Reads the account's stored `api_domain`; optional so test contexts can leave it out. */
export type ZohoBugTrackerApiDomainKeys = {
	get_api_domain?: () => Promise<string | null | undefined>;
};

/**
 * The data center for a call: the one named by the `api_domain` stored with
 * the account (the token's own data center), else the default tenant's `region` option, else
 * US. A stored value that is blank or not a Zoho API host is ignored; a read
 * that fails throws.
 */
export async function resolveZohoBugTrackerRegion(ctx: {
	tenantId?: string;
	options: { region?: ZohoBugTrackerRegion; key?: string };
	keys?: ZohoBugTrackerApiDomainKeys;
}): Promise<ZohoBugTrackerRegion | undefined> {
	// A read that fails throws: falling back would send this call to another
	// data center than a read that worked elsewhere in the same operation.
	if (
		(ctx.tenantId === undefined || ctx.tenantId === 'default') &&
		ctx.options.key
	)
		return ctx.options.region;
	const readDomain = ctx.keys?.get_api_domain;
	const stored = readDomain
		? await tryGetStoredKey(() => readDomain.call(ctx.keys))
		: undefined;
	const fromStored =
		typeof stored === 'string'
			? zohobugtrackerRegionFromApiDomain(stored)
			: undefined;
	return (
		fromStored ??
		(ctx.tenantId === undefined || ctx.tenantId === 'default'
			? ctx.options.region
			: undefined)
	);
}

export function zohobugtrackerApiBase(
	region: ZohoBugTrackerRegion = 'us',
): string {
	if (!Object.hasOwn(REGION_DOMAIN, region))
		throw new Error('Unknown ZohoBugTracker region');
	const canadaHost: string | null = 'bugtracker.zohocloud.ca';
	return region === 'ca' && canadaHost
		? `https://${canadaHost}`
		: `https://bugtracker.zoho.${REGION_DOMAIN[region]}`;
}

export function zohobugtrackerOAuthAuthUrl(
	region: ZohoBugTrackerRegion = 'us',
): string {
	return `https://${REGION_ACCOUNTS_DOMAIN[region]}/oauth/v2/auth`;
}

export function zohobugtrackerOAuthTokenUrl(
	region: ZohoBugTrackerRegion = 'us',
): string {
	return `https://${REGION_ACCOUNTS_DOMAIN[region]}/oauth/v2/token`;
}

export function zohobugtrackerUploadBase(
	region: ZohoBugTrackerRegion = 'us',
): string {
	return region === 'ca'
		? 'https://upload.zohocloud.ca'
		: `https://upload.zoho.${REGION_DOMAIN[region]}`;
}

export const ZOHOBUGTRACKER_DEFAULT_TIMEOUT_MS = 60_000;

/** Largest file the upload routes send. */
export const ZOHOBUGTRACKER_UPLOAD_MAX_BYTES = 50 * 1024 * 1024;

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
export type ZohoBugTrackerCallContext = {
	tenantId?: string;
	key: string;
	options: { baseUrl?: string; region?: ZohoBugTrackerRegion; key?: string };
	keys?: ZohoBugTrackerApiDomainKeys;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeZohoBugTrackerPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid ZohoBugTracker path value');
	}
	return encodeURIComponent(value);
}

export type ZohoBugTrackerHttpMethod =
	| 'GET'
	| 'POST'
	| 'PUT'
	| 'PATCH'
	| 'DELETE';

export type ZohoBugTrackerRequest = {
	noAuth?: boolean;
	method: ZohoBugTrackerHttpMethod;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value, a multipart or URL-encoded form, or raw bytes. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** The content type of a raw body. */
	mediaType?: string;
	/**
	 * Path values the operation already encoded itself (a file path whose
	 * slashes stay): sent as they are, while the route keeps its placeholder,
	 * so error URLs never show them.
	 */
	rawPathValues?: Set<string>;
	/** `upload`: the route lives on Zoho's upload host, not the API host. */
	host?: 'upload' | 'download';
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
	timeoutMs?: number;
	/**
	 * One attempt only, even on a 429: a route whose 429 means a daily quota
	 * is spent (R8), where waiting out Retry-After would hold the call for hours.
	 */
	singleAttempt?: boolean;
	/**
	 * Caller strings that aren't values the transport can see: map keys
	 * (metadata keys) and file names. Scrubbed from error bodies like the
	 * values sent.
	 */
	sensitive?: string[];
};

/**
 * The API base: the plugin's `baseUrl` option (a proxy), else the region's
 * Zoho host. Upload routes go to the region's upload host.
 */
export function baseUrlOf(
	ctx: ZohoBugTrackerCallContext,
	host?: 'upload' | 'download',
): string {
	if (host === 'upload') return zohobugtrackerUploadBase(ctx.options.region);
	if (host === 'download') {
		const region = ctx.options.region ?? 'us';
		return region === 'ca'
			? 'https://download.zohocloud.ca'
			: `https://download.zoho.${REGION_DOMAIN[region]}`;
	}
	const configured =
		ctx.tenantId === undefined || ctx.tenantId === 'default'
			? ctx.options.baseUrl?.trim()
			: undefined;
	if (!configured) return zohobugtrackerApiBase(ctx.options.region);
	const url = new URL(configured);
	if (/[?#]/.test(configured) || url.username || url.password) {
		throw new Error(
			'ZohoBugTracker baseUrl must not include credentials, a query or a fragment',
		);
	}
	// The token travels in a header: plain http only to this machine (a local proxy).
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'ZohoBugTracker baseUrl must be an https URL (plain http only for localhost)',
		);
	}
	return configured.replace(/\/+$/, '');
}

function configFor(
	base: string,
	key: string,
	timeoutMs?: number,
	rawPathValues?: Set<string>,
	noAuth?: boolean,
) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: (value: string) =>
			rawPathValues?.has(value) ? value : encodeZohoBugTrackerPathValue(value),
		TIMEOUT: Math.ceil(timeoutMs ?? ZOHOBUGTRACKER_DEFAULT_TIMEOUT_MS),
		HEADERS: {
			Accept: 'application/json',
			...(noAuth ? {} : { Authorization: `Zoho-oauthtoken ${key}` }),
		},
	} satisfies OpenAPIConfig;
}

/**
 * Core retries a 429 three times, honouring `Retry-After` (seconds or an
 * HTTP date), with a backoff of 1, 2 and 4 seconds when the header is missing.
 */
export const ZOHOBUGTRACKER_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

function mediaTypeFor(options: ZohoBugTrackerRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	if (typeof FormData !== 'undefined' && body instanceof FormData) {
		return undefined;
	}
	if (
		typeof URLSearchParams !== 'undefined' &&
		body instanceof URLSearchParams
	) {
		return 'application/x-www-form-urlencoded';
	}
	return 'application/json';
}

/**
 * Sends one ZohoBugTracker call through core's transport, which retries a 429 three
 * times (honouring Retry-After) and raises `ApiError` with the status.
 */
export async function makeZohoBugTrackerRequest(
	ctx: ZohoBugTrackerCallContext,
	options: ZohoBugTrackerRequest,
): Promise<unknown> {
	if (!ctx.key && !options.noAuth) {
		throw new AuthMissingError('zohobugtracker', 'oauth_2');
	}
	const region = await resolveZohoBugTrackerRegion(ctx);
	const base = baseUrlOf(
		{ ...ctx, options: { ...ctx.options, region } },
		options.host,
	);
	const config = configFor(
		base,
		ctx.key,
		options.timeoutMs,
		options.rawPathValues,
		options.noAuth,
	);
	const readRawIds =
		Boolean(true) && !options.responseType && options.path.startsWith('');
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
		...(options.responseType || readRawIds
			? { responseType: 'binary' as const }
			: {}),
	};
	const rateLimitConfig = ZOHOBUGTRACKER_RATE_LIMIT_CONFIG;
	const temporaryRateCodes: readonly string[] = [];
	const inspectQuotaCode = temporaryRateCodes.length > 0 || Boolean(true);
	const transportConfig =
		options.singleAttempt || inspectQuotaCode
			? { ...rateLimitConfig, maxRetries: 0 }
			: rateLimitConfig;
	const retryBudget =
		inspectQuotaCode && !options.singleAttempt ? rateLimitConfig.maxRetries : 0;
	for (let attempt = 0; ; attempt++) {
		try {
			const raw = await request<unknown>(config, requestOptions, {
				rateLimitConfig: transportConfig,
			});
			const result = readRawIds
				? decodeExactIds(raw)
				: options.responseType
					? raw
					: decodeJsonText(raw);
			checkProviderResult(result, requestOptions, base);
			if (false && options.responseType === 'binary') {
				checkProviderResult(jsonErrorCandidate(result), requestOptions, base);
			}
			return result;
		} catch (error) {
			if (!(error instanceof ApiError)) throw error;
			const body: unknown = error.body;
			const code =
				body && typeof body === 'object' && 'code' in body
					? body.code
					: undefined;
			const retryable =
				temporaryRateCodes.length > 0
					? temporaryRateCodes.includes(String(code))
					: !/\b(?:daily|monthly)\b.{0,80}\b(?:limit|quota|exhausted)\b/i.test(
							zohobugtrackerErrorMessage(error.status, error.statusText, body),
						);
			if (error.status === 429 && attempt < retryBudget && retryable) {
				const delay =
					error.retryAfter ??
					rateLimitConfig.initialRetryDelay *
						rateLimitConfig.backoffMultiplier ** attempt;
				await new Promise<void>((resolve) =>
					setTimeout(resolve, Math.max(0, delay)),
				);
				continue;
			}
			throw withoutRequestData(
				error,
				ctx.key,
				base,
				options.sensitive,
				requestOptions,
			);
		}
	}
}

const providerErrorStatuses: Readonly<Record<string, number>> = {
	'6404': 404,
	'6504': 404,
	'6890': 401,
};

function checkProviderResult(
	result: unknown,
	requestOptions: ApiRequestOptions,
	base: string,
): void {
	const successCode: string | number | undefined = undefined;
	const errorKey: string | undefined = 'error';
	if (!result || typeof result !== 'object') return;
	const payload = result as Record<string, unknown>;
	const envelope = errorKey ? payload[errorKey] : payload;
	if (!envelope || typeof envelope !== 'object') return;
	const fields = envelope as Record<string, unknown>;
	if (!errorKey && successCode === undefined) return;
	const rawCode = fields['code'];
	const code =
		typeof rawCode === 'string' && /^\d+$/.test(rawCode)
			? Number(rawCode)
			: rawCode;
	if (!errorKey && (code === successCode || typeof code !== typeof successCode))
		return;
	if (
		typeof code !== 'number' &&
		(typeof code !== 'string' || !/^[A-Z0-9_]{1,50}$/.test(code))
	)
		return;
	const status = providerErrorStatuses[String(code)] ?? 400;
	throw new ApiError(
		requestOptions,
		{
			url: base + requestOptions.url,
			ok: false,
			status,
			statusText: 'API error',
			body: result,
		},
		zohobugtrackerErrorMessage(status, 'API error', result),
	);
}

const idField = new RegExp('(^id$|_id$|Id$)', 'i');

function decodeExactIds(value: unknown): unknown {
	if (
		!value ||
		typeof value !== 'object' ||
		!('bytes' in value) ||
		!(value.bytes instanceof Uint8Array)
	) {
		return value;
	}
	if (value.bytes.length === 0) return undefined;
	const body = new TextDecoder().decode(value.bytes);
	try {
		return JSON.parse(
			body,
			(key: string, value: unknown, context?: { source?: string }) => {
				const raw = context?.source;
				return typeof value === 'number' &&
					Number.isInteger(value) &&
					!Number.isSafeInteger(value) &&
					idField.test(key) &&
					raw &&
					/^-?\d+$/.test(raw)
					? raw
					: value;
			},
		);
	} catch {
		throw new Error('ZohoBugTracker returned invalid JSON');
	}
}

function jsonErrorCandidate(value: unknown): unknown {
	if (
		!value ||
		typeof value !== 'object' ||
		!('bytes' in value) ||
		!('contentType' in value)
	)
		return undefined;
	const { bytes, contentType } = value;
	if (
		!(bytes instanceof Uint8Array) ||
		bytes.length > 65536 ||
		typeof contentType !== 'string' ||
		!/^(application\/json|application\/problem\+json)(?:;|$)/i.test(contentType)
	)
		return undefined;
	try {
		const document: unknown = JSON.parse(new TextDecoder().decode(bytes));
		if (!document || typeof document !== 'object') return undefined;
		const payload = document as Record<string, unknown>;
		const errorKey: string | undefined = 'error';
		const envelope = errorKey ? payload[errorKey] : payload;
		if (!envelope || typeof envelope !== 'object') return undefined;
		const fields = envelope as Record<string, unknown>;
		const code = fields['code'];
		const recognized =
			typeof code === 'string' || typeof code === 'number'
				? Object.hasOwn(providerErrorStatuses, String(code))
				: false;
		return recognized ||
			(Boolean(errorKey) && typeof fields.message === 'string') ||
			fields.status === 'error'
			? document
			: undefined;
	} catch {
		return undefined;
	}
}

function decodeJsonText(value: unknown): unknown {
	if (!true || typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return value;
	}
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. BugTracker requests can include private issue descriptions and attachments, so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case ZohoBugTracker quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides ZohoBugTracker's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = ZOHOBUGTRACKER_API_BASE,
	sensitive: readonly string[] = [],
	originalRequest: ApiError['request'] = error.request,
): ApiError {
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		...sensitive
			.filter((text) => text.length >= 2)
			.map((text) => ({ text, wholeWord: text.length < WHOLE_WORD_BELOW })),
		...sentStrings(originalRequest),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(decodeJsonText(error.body)), sent);
	const statusText = String(scrubSent(error.statusText, sent));
	const message = zohobugtrackerErrorMessage(error.status, statusText, body);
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
			statusText,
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
				const said =
					textOf(entry.msg) ??
					textOf(entry.message) ??
					textOf(entry.detail) ??
					textOf(entry.title);
				// Zoho names the code (INVALID_DATA) and the field (details.api_name).
				const code = typeof entry.code === 'string' ? entry.code : undefined;
				const text = code && said ? `${code}: ${said}` : said;
				const details =
					typeof entry.details === 'object' && entry.details !== null
						? // `unknown` because the details object's fields are narrowed one by one.
							(entry.details as Record<string, unknown>)
						: {};
				const where =
					typeof details.api_name === 'string'
						? details.api_name
						: Array.isArray(entry.loc)
							? entry.loc.filter((part) => part !== 'body').join('.')
							: typeof entry.path === 'string'
								? entry.path
								: Array.isArray(entry.path)
									? entry.path.join('.')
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
 * The reason in a ZohoBugTracker error body: `message`, `error` (a string or an object
 * with a message), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function zohobugtrackerErrorMessage(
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
		// Zoho's per-record answers: { data: [{ code, message, details, status }] }.
		textOf(fields.data) ??
		textOf(fields.message) ??
		textOf(fields.error_message) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details);
	// Per-item answers sit under the resource's own key ({ contact_roles: [...] }, { watch: [...] }).
	if (!reason) {
		for (const value of Object.values(fields)) {
			if (
				Array.isArray(value) &&
				value.some(
					(item) =>
						typeof item === 'object' && item !== null && 'message' in item,
				)
			) {
				reason = textOf(value);
				if (reason) break;
			}
		}
	}
	// Zoho's top-level errors: { code: 'INVALID_TOKEN', message, details, status }.
	const code =
		typeof fields.code === 'string' || typeof fields.code === 'number'
			? String(fields.code)
			: undefined;
	if (code && !reason?.startsWith(code)) {
		reason = reason ? `${code}: ${reason}` : `API code ${code}`;
	}
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `ZohoBugTracker ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/** Strings shorter than this are matched as whole words only... */
const WHOLE_WORD_BELOW = 6;
/**
 * ...and one-character strings are left alone, unless they sit under a key
 * like these (a password, a token, a code, a phone number), where every
 * length counts.
 */
const SECRET_KEY =
	/pass|secret|token|credential|key$|otp|code$|phone|number|email|address|to$|from$/i;

type SentString = { text: string; wholeWord: boolean };

/** Body fields that carry env-file text (`envContents`, a secret file's `contents`). */
const ENV_TEXT_KEY = /^(envContents|contents)$/;

/** The non-empty lines of env-file text and the value after each `KEY=`. */
export function envTextParts(text: string): string[] {
	const parts: string[] = [];
	for (const raw of text.split(/\r?\n/)) {
		const line = raw.trim();
		if (!line || line.startsWith('#')) continue;
		parts.push(line);
		const equals = line.indexOf('=');
		if (equals > 0) {
			const value = line
				.slice(equals + 1)
				.trim()
				.replace(/^(['"])(.*)\1$/, '$2');
			if (value) parts.push(value);
		}
	}
	return parts;
}

/**
 * Every string this call sent (JSON body, query values, path values), longest
 * first, so a message that quotes one back loses it while keeping its reason.
 * Any of them can be user data (a memory, a name), so length doesn't exempt
 * one; short ones are matched as whole words, so they can't take out letters
 * or digits inside other words.
 */
function sentStrings(request: ApiError['request']): SentString[] {
	const found = new Map<string, boolean>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (value: unknown, depth: number, secret: boolean) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			if (value.length >= (secret ? 1 : 2) && !found.has(value)) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			return;
		}
		if (typeof value === 'number' && secret) {
			const text = String(value);
			if (!found.has(text)) found.set(text, true);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, secret);
			return;
		}
		if (typeof FormData !== 'undefined' && value instanceof FormData) {
			// Text fields and file names; file contents are never read.
			value.forEach((entry) => {
				if (typeof entry === 'string') visit(entry, depth + 1, secret);
				else if (typeof File !== 'undefined' && entry instanceof File) {
					visit(entry.name, depth + 1, secret);
				}
			});
			return;
		}
		if (value instanceof Uint8Array || value instanceof ArrayBuffer) return;
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				visit(inner, depth + 1, secret || SECRET_KEY.test(key));
				// Env-file text (`KEY=value` lines): an error can quote one value
				// back, so each line and each value counts as sent on its own.
				if (ENV_TEXT_KEY.test(key) && typeof inner === 'string') {
					for (const part of envTextParts(inner)) visit(part, depth + 1, true);
				}
			}
		}
	};
	visit(request.body, 0, false);
	if (
		typeof request.body === 'string' &&
		request.mediaType?.startsWith('application/x-www-form-urlencoded')
	) {
		new URLSearchParams(request.body).forEach((value, key) =>
			visit(value, 0, key === 'name' || SECRET_KEY.test(key)),
		);
	}
	visit(request.query, 0, false);
	for (const value of Object.values(request.query ?? {})) {
		if (typeof value !== 'string' || !/^[{[]/.test(value)) continue;
		try {
			visit(JSON.parse(value), 0, true);
		} catch {
			// The original query value is already included above.
		}
	}
	visit(request.headers, 0, true);
	visit(request.path, 0, true);
	return [...found]
		.map(([text, wholeWord]) => ({ text, wholeWord }))
		.sort((a, b) => b.text.length - a.text.length);
}

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Replaces every sent string inside an error body with [REDACTED]. */
// `unknown` because the error body is untrusted provider JSON.
function scrubSent(value: unknown, sent: SentString[], depth = 0): unknown {
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (
		typeof value === 'number' &&
		sent.some((item) => item.text === String(value))
	)
		return REDACTED;
	if (typeof value === 'string') {
		const matches = [
			...value.matchAll(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi),
		];
		for (const item of sent) {
			const escaped = escapeRegExp(item.text);
			const pattern = item.wholeWord
				? `(?<![A-Za-z0-9])${escaped}(?![A-Za-z0-9])`
				: escaped;
			matches.push(...value.matchAll(new RegExp(pattern, 'g')));
		}
		const spans = matches.map((match) => ({
			start: match.index ?? 0,
			end: (match.index ?? 0) + match[0].length,
		}));
		spans.sort((left, right) => left.start - right.start);
		let text = '';
		let end = 0;
		for (const span of spans) {
			if (span.start >= end) text += value.slice(end, span.start) + REDACTED;
			end = Math.max(end, span.end);
		}
		return text + value.slice(end);
	}
	if (Array.isArray(value)) {
		return value.map((item) => scrubSent(item, sent, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field is scrubbed by its own type.
		const result: Record<string, unknown> = {};
		for (const [key, inner] of Object.entries(value)) {
			// A key can be caller data too (a field error keyed by an email).
			const name = scrubSent(key, sent, depth + 1) as string;
			result[name === key ? key : `${REDACTED}#${Object.keys(result).length}`] =
				scrubSent(inner, sent, depth + 1);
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
 * `<base>/things/abc?limit=5` → `<base>/things/{id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = ZOHOBUGTRACKER_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/things?query=…` → `https://…/things?[REDACTED]`. */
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

/** A page from a route that sends its next-page token in a response header. */
export type ZohoBugTrackerHeaderPage = {
	// `unknown` because the page body is validated by the operation's output schema.
	body: unknown;
	/** The header's value as sent, or null when the response had none. */
	header: string | null;
};

/** The longest backoff when a 429 has no Retry-After, as in core. */
const MAX_RETRY_DELAY_MS = 60_000;

/**
 * The URL core's `request()` builds for the same options: path values through
 * the same encoder, lists as repeated keys, maps as `name[key]=value`.
 */
export function zohobugtrackerRequestUrl(
	base: string,
	options: ZohoBugTrackerRequest,
): string {
	const path = options.path.replace(/\{([^}]+)\}/g, (match, name: string) => {
		const value = options.pathParameters?.[name];
		if (value === undefined) return match;
		return options.rawPathValues?.has(value)
			? value
			: encodeZohoBugTrackerPathValue(value);
	});
	const parts: string[] = [];
	// `unknown` because query values are validated scalars, lists or maps.
	const add = (key: string, value: unknown) => {
		if (value === undefined || value === null) return;
		if (Array.isArray(value)) {
			for (const item of value) add(key, item);
		} else if (typeof value === 'object') {
			for (const [inner, innerValue] of Object.entries(value)) {
				add(`${key}[${inner}]`, innerValue);
			}
		} else {
			parts.push(
				`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`,
			);
		}
	};
	for (const [key, value] of Object.entries(options.query ?? {})) {
		add(key, value);
	}
	return `${base}/${path.replace(/^\/+/, '')}${parts.length > 0 ? `?${parts.join('&')}` : ''}`;
}

function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	const header = value.trim();
	if (/^\d+$/.test(header)) return Number(header) * 1000;
	const date = Date.parse(header);
	return Number.isNaN(date) ? undefined : Math.max(0, date - Date.now());
}

/**
 * A GET whose next-page token comes back in a response header (the
 * `headerCursor` routes, such as a `Next-Cursor` header). Core's `request()` returns the body or
 * one header, never both, so this sends the call with `fetch` and keeps the
 * header. Everything else matches `makeZohoBugTrackerRequest`: the same URL, API key
 * header and timeout, a 429 retried three times (Retry-After in seconds, else
 * 1, 2 and 4 s), and failures raised as the same scrubbed `ApiError`.
 */
export async function makeZohoBugTrackerHeaderPagedRequest(
	ctx: ZohoBugTrackerCallContext,
	options: ZohoBugTrackerRequest,
	header: string,
): Promise<ZohoBugTrackerHeaderPage> {
	if (!ctx.key && !options.noAuth) {
		throw new AuthMissingError('zohobugtracker', 'oauth_2');
	}
	if (options.method !== 'GET' || options.body !== undefined) {
		throw new Error('ZohoBugTracker header paging is for GET routes only');
	}
	const region = await resolveZohoBugTrackerRegion(ctx);
	const base = baseUrlOf(
		{ ...ctx, options: { ...ctx.options, region } },
		options.host,
	);
	const config = configFor(
		base,
		ctx.key,
		options.timeoutMs,
		options.rawPathValues,
		options.noAuth,
	);
	const url = zohobugtrackerRequestUrl(base, options);
	const requestOptions: ApiRequestOptions = {
		method: 'GET',
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		headers: options.headers,
	};
	const maxRetries = options.singleAttempt
		? 0
		: ZOHOBUGTRACKER_RATE_LIMIT_CONFIG.maxRetries;
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(url, {
			method: 'GET',
			headers: { ...config.HEADERS, ...options.headers },
			signal: AbortSignal.timeout(config.TIMEOUT),
		});
		const retryAfter = retryAfterMs(response.headers.get('retry-after'));
		if (response.status === 429 && attempt <= maxRetries) {
			await response.body?.cancel().catch(() => undefined);
			await new Promise((done) =>
				setTimeout(
					done,
					retryAfter ??
						Math.min(
							ZOHOBUGTRACKER_RATE_LIMIT_CONFIG.initialRetryDelay *
								ZOHOBUGTRACKER_RATE_LIMIT_CONFIG.backoffMultiplier **
									(attempt - 1),
							MAX_RETRY_DELAY_MS,
						),
				),
			);
			continue;
		}
		const text = await response.text();
		if (!response.ok) {
			// `unknown` because an error body is untrusted provider JSON or text.
			let errorBody: unknown = text.length === 0 ? undefined : text;
			try {
				errorBody = JSON.parse(text);
			} catch {
				// Not JSON: keep the text.
			}
			throw withoutRequestData(
				new ApiError(
					requestOptions,
					{
						url,
						ok: false,
						status: response.status,
						statusText: response.statusText,
						body: errorBody,
					},
					response.statusText || `HTTP ${response.status}`,
					retryAfter === undefined ? undefined : { retryAfter },
				),
				ctx.key,
				base,
				options.sensitive,
			);
		}
		// `unknown` because the page body is validated by the operation's output schema.
		let body: unknown;
		if (text.trim().length > 0) {
			try {
				body = JSON.parse(text);
			} catch {
				// The body itself stays out of the message: it can hold page content.
				throw new Error('ZohoBugTracker answered with a body that is not JSON');
			}
		}
		try {
			checkProviderResult(body, requestOptions, base);
		} catch (error) {
			if (error instanceof ApiError)
				throw withoutRequestData(
					error,
					ctx.key,
					base,
					options.sensitive,
					requestOptions,
				);
			throw error;
		}
		return { body, header: response.headers.get(header) };
	}
}
