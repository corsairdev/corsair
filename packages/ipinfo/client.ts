import { asRecord } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * IPinfo serves the legacy/custom API and ASN/ranges/domains/resproxy/quota
 * routes from `ipinfo.io`, and the updated Lite/Core/Plus/Max and batch routes
 * from `api.ipinfo.io`.
 */
export const IPINFO_HOSTS = {
	legacy: 'https://ipinfo.io',
	api: 'https://api.ipinfo.io',
} as const;

export type IpinfoHost = keyof typeof IPINFO_HOSTS;

const IPINFO_TIMEOUT_MS = 30_000;

// error-handlers.ts owns retries so exhausted monthly quotas (HTTP 429) fail
// immediately without wasting 3 transport retries, while transient 429s still
// receive parsed Retry-After headers.
const IPINFO_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

// unknown: reads one field of a parsed JSON error body, whose shape varies by route.
function readString(
	record: Record<string, unknown> | null | undefined,
	key: string,
): string | undefined {
	const value = record?.[key];
	return typeof value === 'string' && value.length > 0 ? value : undefined;
}

function scrubSecret(text: string, secret?: string): string {
	if (!secret) return text;
	const encoded = encodeURIComponent(secret);
	let result = text.split(secret).join('[REDACTED]');
	if (encoded !== secret) {
		result = result.split(encoded).join('[REDACTED]');
	}
	return result;
}

export type IpinfoErrorDetails = {
	title?: string;
	detail?: string;
};

/**
 * Extracts title and detail from IPinfo's error body shapes:
 * - `{ status, error: { title, message } }` (standard, lite, lookup, me)
 * - `{ title, error: string }` (ASN, ranges, domains, resproxy)
 * - `{ title, message }` (400 wrong field, 429 rate limit)
 * - `{ error: string, token?: string }` (400 missing/invalid token, 404 ASN)
 * - plain text string (500 internal server error)
 */
// unknown: IPinfo error bodies are JSON in several shapes, or plain text (listed above).
export function extractIpinfoErrorDetails(
	body: unknown,
	secret?: string,
): IpinfoErrorDetails {
	if (typeof body === 'string') {
		const trimmed = body.trim();
		return trimmed ? { detail: scrubSecret(trimmed, secret) } : {};
	}

	const record = asRecord(body);
	if (!record) return {};

	const nestedError = asRecord(record.error);
	const rawTitle =
		readString(nestedError, 'title') ?? readString(record, 'title');
	const rawDetail =
		readString(nestedError, 'message') ??
		readString(record, 'message') ??
		readString(record, 'error');

	return {
		title: rawTitle ? scrubSecret(rawTitle, secret) : undefined,
		detail: rawDetail ? scrubSecret(rawDetail, secret) : undefined,
	};
}

// unknown: `body` is an error body in any of the shapes extractIpinfoErrorDetails reads.
export function describeIpinfoError(
	status: number | undefined,
	body: unknown,
	fallback: string,
	secret?: string,
): string {
	const { title, detail } = extractIpinfoErrorDetails(body, secret);
	const safeFallback = scrubSecret(fallback, secret);
	const parts = [title, detail].filter((part): part is string => Boolean(part));
	const text = parts.length > 0 ? parts.join(': ') : safeFallback;
	return status !== undefined ? `IPinfo ${status}: ${text}` : text;
}

const TOKEN_AUTH_RE =
	/\b(?:unknown\s+token|invalid\s+(?:api\s+)?token|api\s+(?:access\s+)?token\s+required|entered\s+your\s+token\s+correctly)\b/i;

const PLAN_ACCESS_RE =
	/\b(?:does\s+not\s+have\s+access\s+to\s+this\s+api|not\s+included\s+in\s+your\s+plan|plan\s+does\s+not\s+include|upgrade\s+(?:your\s+)?plan)\b/i;

const QUOTA_LIMIT_RE =
	/\b(?:usage\s+limits?|upgrade\s+to\s+increase|monthly\s+limit|daily\s+limit|plan\s+limit|quota\s+exceeded)\b/i;

export function isIpinfoPlanAccessMessage(text: string): boolean {
	return PLAN_ACCESS_RE.test(text);
}

type ApiErrorMethod = ApiRequestOptions['method'];

/**
 * An HTTP failure from IPinfo. It is a core `ApiError` (same `name`, `status`,
 * `retryAfter` and rate-limit fields), rebuilt only to drop the token IPinfo
 * echoes back in some error bodies, so core and callers that match on
 * `ApiError` still see it. A batch call that IPinfo answers with HTTP 200 and
 * an error envelope is reported the same way, with the status IPinfo put in
 * the envelope.
 */
export class IpinfoAPIError extends ApiError {
	readonly title?: string;
	readonly detail?: string;
	readonly method?: ApiErrorMethod;
	/** True when retrying on 5xx is safe (read-only). */
	readonly readOnly: boolean;

	constructor(
		message: string,
		options: {
			status: number;
			statusText?: string;
			title?: string;
			detail?: string;
			// unknown: IPinfo's error body is whatever JSON or text it sent,
			// already scrubbed of the token.
			body?: unknown;
			url?: string;
			/** Milliseconds from a Retry-After header when present. */
			retryAfter?: number;
			rateLimitReset?: number;
			rateLimitRemaining?: number;
			rateLimitLimit?: number;
			method?: ApiErrorMethod;
			readOnly?: boolean;
		},
	) {
		const method = options.method ?? 'GET';
		const url = options.url ?? '';
		super(
			{ method, url },
			{
				url,
				ok: false,
				status: options.status,
				statusText: options.statusText ?? '',
				body: options.body,
			},
			message,
			{
				retryAfter: options.retryAfter,
				rateLimitReset: options.rateLimitReset,
				rateLimitRemaining: options.rateLimitRemaining,
				rateLimitLimit: options.rateLimitLimit,
			},
		);
		this.title = options.title;
		this.detail = options.detail;
		this.method = options.method;
		this.readOnly = options.readOnly ?? method === 'GET';
	}

	private get combinedText(): string {
		return [this.title, this.detail, this.message].filter(Boolean).join(' ');
	}

	get isAuthError(): boolean {
		if (this.status === 401) {
			return !PLAN_ACCESS_RE.test(this.combinedText);
		}
		if (this.status === 403 || this.status === 400) {
			return TOKEN_AUTH_RE.test(this.combinedText);
		}
		return false;
	}

	/** Valid token lacking plan/tier access for a paid or custom endpoint. */
	get isPlanError(): boolean {
		if (this.status === 401) {
			return PLAN_ACCESS_RE.test(this.combinedText);
		}
		return this.status === 403 && !this.isAuthError;
	}

	/** Exhausted monthly/plan quota (402, or 429 with quota-exhaustion text). */
	get isQuotaExceeded(): boolean {
		if (this.status === 402) return true;
		return this.status === 429 && QUOTA_LIMIT_RE.test(this.combinedText);
	}

	/** Transient 429 rate limit that can succeed on retry. */
	get isRateLimit(): boolean {
		return this.status === 429 && !this.isQuotaExceeded;
	}
}

/**
 * A request that never got an HTTP answer (DNS, connection reset, timeout).
 * It carries whether the call is safe to retry.
 */
export class IpinfoNetworkError extends Error {
	readonly method?: ApiErrorMethod;
	readonly readOnly: boolean;

	constructor(
		message: string,
		options: {
			// unknown: whatever the transport threw.
			cause?: unknown;
			method?: ApiErrorMethod;
			readOnly?: boolean;
		} = {},
	) {
		super(
			message,
			options.cause !== undefined ? { cause: options.cause } : undefined,
		);
		this.name = 'IpinfoNetworkError';
		this.method = options.method;
		this.readOnly = options.readOnly ?? options.method === 'GET';
	}
}

/**
 * The error body without the token: `/me` and 401 plan-restriction bodies
 * echo it as `token`, and a message can quote it.
 */
// unknown: an error body is whatever JSON or text IPinfo sent.
export function withoutToken(body: unknown, secret: string): unknown {
	if (typeof body === 'string') return scrubSecret(body, secret);
	if (Array.isArray(body))
		return body.map((item) => withoutToken(item, secret));
	if (typeof body !== 'object' || body === null) return body;
	return Object.fromEntries(
		Object.entries(body)
			.filter(([key]) => key !== 'token')
			.map(([key, value]) => [key, withoutToken(value, secret)]),
	);
}

/** The URL without its query string. */
function withoutQuery(url: string): string {
	const cut = url.search(/[?#]/);
	return cut === -1 ? url : url.slice(0, cut);
}

export type IpinfoQuery = Record<string, string | number | boolean | undefined>;

export type IpinfoRequest = {
	host?: IpinfoHost;
	method: 'GET' | 'POST';
	path: string;
	query?: IpinfoQuery;
	// unknown: a JSON body already validated by the endpoint input schema (an IP list for batch).
	body?: unknown;
	/** True when retrying on 5xx or transport failure is safe (read-only). */
	readOnly?: boolean;
};

/** Encodes a single URL path segment (safe for IPv4, IPv6, ASNs, domains). */
export function segment(value: string | number): string {
	return encodeURIComponent(String(value));
}

// unknown: the raw response; each endpoint validates it with its zod output schema.
export async function makeIpinfoRequest(
	apiKey: string,
	{
		host = 'legacy',
		method,
		path,
		query,
		body,
		readOnly = method === 'GET',
	}: IpinfoRequest,
): Promise<unknown> {
	const config: OpenAPIConfig = {
		BASE: IPINFO_HOSTS[host],
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: IPINFO_TIMEOUT_MS,
		// A header rather than `?token=`, so the token never sits in a URL that
		// a proxy, trace or error message could record.
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${apiKey}`,
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: path,
		query,
		body,
		mediaType: body === undefined ? undefined : 'application/json',
	};

	try {
		return await request<unknown>(config, requestOptions, {
			rateLimitConfig: IPINFO_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (
			error instanceof IpinfoAPIError ||
			error instanceof IpinfoNetworkError
		) {
			throw error;
		}
		if (error instanceof ApiError) {
			const details = extractIpinfoErrorDetails(error.body, apiKey);
			throw new IpinfoAPIError(
				describeIpinfoError(error.status, error.body, error.message, apiKey),
				{
					status: error.status,
					statusText: error.statusText,
					title: details.title,
					detail: details.detail,
					body: withoutToken(error.body, apiKey),
					url: withoutQuery(error.url),
					retryAfter: error.retryAfter,
					rateLimitReset: error.rateLimitReset,
					rateLimitRemaining: error.rateLimitRemaining,
					rateLimitLimit: error.rateLimitLimit,
					method,
					readOnly,
				},
			);
		}
		if (error instanceof Error || error instanceof DOMException) {
			throw new IpinfoNetworkError(scrubSecret(error.message, apiKey), {
				cause: error,
				method,
				readOnly,
			});
		}
		throw new IpinfoNetworkError('Unknown IPinfo error', { method, readOnly });
	}
}
