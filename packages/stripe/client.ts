import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Stripe's error as an ApiError: `status` and `retryAfter` stay readable (for
 * core's 401 refresh, the 429 handler and hosts that sort provider refusals
 * from failures), and the message carries Stripe's reason:
 * `Stripe 402: Your card was declined. (card_declined)`.
 *
 * Customer details stay out: the URLs lose their query (a search filter can
 * hold an email), the request keeps only its method and route, and the body
 * keeps only Stripe's error fields, not the PaymentIntent or PaymentMethod a
 * card error carries. Stripe's message quotes what was sent ("Invalid email
 * address: jane@example.com"), so every value the call sent and every email
 * address in it become [REDACTED].
 */
export class StripeAPIError extends ApiError {
	/** Stripe's error code, such as `resource_missing` or `card_declined`. */
	readonly code?: string;
	/** The parameter Stripe refused, when it names one. */
	readonly param?: string;
	/** Stripe's error type, such as `invalid_request_error`. */
	readonly type?: string;

	constructor(error: ApiError) {
		const sent = sentValues(error);
		const detail = stripeErrorDetail(error.body);
		const message = detail.message && scrub(detail.message, sent);
		super(
			{ method: error.request.method, url: withoutQuery(error.request.url) },
			{
				url: withoutQuery(error.url),
				ok: false,
				status: error.status,
				statusText: error.statusText,
				body: {
					error: {
						type: detail.type,
						code: detail.code,
						decline_code: detail.declineCode,
						param: detail.param,
						doc_url: detail.docUrl,
						message,
					},
				},
			},
			stripeErrorMessage(error.status, error.statusText, {
				...detail,
				message,
			}),
			{
				retryAfter: error.retryAfter,
				rateLimitReset: error.rateLimitReset,
				rateLimitRemaining: error.rateLimitRemaining,
				rateLimitLimit: error.rateLimitLimit,
			},
		);
		this.name = 'StripeAPIError';
		this.code = detail.code;
		this.param = detail.param;
		this.type = detail.type;
	}
}

function withoutQuery(url: string): string {
	return url.split('?')[0] ?? url;
}

const EMAIL = /[^\s"'<>(),;:=@]+@[^\s"'<>(),;:=@]+\.[^\s"'<>(),;:=@]+/g;

/** The values the call sent in its form body or query, longest first. */
function sentValues(error: ApiError): string[] {
	const found = new Set<string>();
	const addForm = (text: string) => {
		for (const [, value] of new URLSearchParams(text)) {
			if (value.length >= 3) found.add(value);
		}
	};
	if (typeof error.request.body === 'string') addForm(error.request.body);
	const query = error.url.split('?')[1] ?? error.request.url.split('?')[1];
	if (query) addForm(query);
	for (const value of Object.values(error.request.query ?? {})) {
		if (typeof value === 'string' && value.length >= 3) found.add(value);
	}
	return [...found].sort((a, b) => b.length - a.length);
}

// Whole values only, so a short one (`usd`) can't take letters out of words.
function scrub(text: string, sent: readonly string[]): string {
	let result = text;
	for (const value of sent) {
		const escaped = value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
		result = result.replace(
			new RegExp(`(?<![A-Za-z0-9_])${escaped}(?![A-Za-z0-9_])`, 'g'),
			'[REDACTED]',
		);
	}
	return result.replace(EMAIL, '[REDACTED]');
}

type StripeErrorDetail = {
	message?: string;
	code?: string;
	param?: string;
	type?: string;
	declineCode?: string;
	docUrl?: string;
};

// `unknown` because the error body is untrusted provider JSON.
function stripeErrorDetail(body: unknown): StripeErrorDetail {
	const envelope =
		body && typeof body === 'object' && 'error' in body
			? (body as { error: unknown }).error
			: undefined;
	if (!envelope || typeof envelope !== 'object') return {};
	const fields = envelope as Record<string, unknown>;
	const text = (key: string) =>
		typeof fields[key] === 'string' ? (fields[key] as string) : undefined;
	return {
		message: text('message'),
		code: text('code'),
		param: text('param'),
		type: text('type'),
		declineCode: text('decline_code'),
		docUrl: text('doc_url'),
	};
}

export function stripeErrorMessage(
	status: number,
	statusText: string,
	detail: StripeErrorDetail,
): string {
	const reason = detail.message ?? statusText ?? 'request failed';
	const tags = [
		detail.declineCode ?? detail.code,
		detail.param && `param: ${detail.param}`,
	]
		.filter(Boolean)
		.join(', ');
	const text = `Stripe ${status}: ${reason}${tags ? ` (${tags})` : ''}`;
	return text.length > 600 ? `${text.slice(0, 597)}...` : text;
}

const STRIPE_API_BASE = 'https://api.stripe.com/v1';

/**
 * Recursively encodes an object as application/x-www-form-urlencoded.
 * Stripe uses bracket notation for nested objects: card[number]=4242...
 * The request utility's getRequestBody JSON-stringifies plain objects even with
 * x-www-form-urlencoded mediaType, so we pre-encode to a string here.
 */
// unknown: values can be primitives, arrays, or nested objects; narrowed below via typeof/Array.isArray guards
export function toFormEncoded(
	params: Record<string, unknown>,
	prefix?: string,
): string {
	const parts: string[] = [];
	for (const [key, value] of Object.entries(params)) {
		if (value === undefined || value === null) continue;
		const fullKey = prefix ? `${prefix}[${key}]` : key;
		if (Array.isArray(value)) {
			for (let i = 0; i < value.length; i++) {
				const item: unknown = value[i];
				const itemKey = `${fullKey}[${i}]`;
				if (item !== null && typeof item === 'object') {
					// Arrays of objects (line_items[0][price]) nest the same way.
					const nested = toFormEncoded(
						item as Record<string, unknown>,
						itemKey,
					);
					if (nested) parts.push(nested);
				} else if (item !== undefined && item !== null) {
					parts.push(
						`${encodeURIComponent(itemKey)}=${encodeURIComponent(String(item))}`,
					);
				}
			}
		} else if (typeof value === 'object') {
			// Type assertion is safe because we know value is an object
			const nested = toFormEncoded(value as Record<string, unknown>, fullKey);
			if (nested) parts.push(nested);
		} else {
			parts.push(
				`${encodeURIComponent(fullKey)}=${encodeURIComponent(String(value))}`,
			);
		}
	}
	return parts.join('&');
}

export async function makeStripeRequest<T>(
	endpoint: string,
	apiKey: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		body?: Record<string, unknown>;
		query?: Record<string, string | number | boolean | undefined>;
	} = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;

	const config: OpenAPIConfig = {
		BASE: STRIPE_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		// TOKEN drives Authorization: Bearer header; avoids setting Content-Type globally
		TOKEN: apiKey,
	};

	const isWriteMethod =
		method === 'POST' || method === 'PUT' || method === 'PATCH';
	const hasBody = isWriteMethod && body !== undefined;

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		// Pre-encode as form string so getRequestBody passes it through as-is
		body: hasBody ? toFormEncoded(body!) : undefined,
		mediaType: hasBody ? 'application/x-www-form-urlencoded' : undefined,
		query: !isWriteMethod ? query : undefined,
	};

	try {
		const response = await request<T>(config, requestOptions);
		return response;
	} catch (error) {
		if (error instanceof ApiError) throw new StripeAPIError(error);
		throw error;
	}
}

/** The API version the generated operations were built from. */
export const STRIPE_API_VERSION = '2026-11-18.endive';

/**
 * A request for the generated operations: Stripe's own field names, query and
 * body both in Stripe's bracket form (`created[gte]=1`, `expand[0]=customer`),
 * the pinned API version, and an idempotency key on every POST so a retried
 * write can't run twice.
 */
export async function makeStripeApiRequest<T>(
	apiKey: string,
	options: {
		method: 'GET' | 'POST' | 'DELETE';
		path: string;
		query?: Record<string, unknown>;
		body?: Record<string, unknown> | FormData;
		host?: string;
		responseType?: 'binary';
		idempotencyKey?: string;
	},
): Promise<T> {
	const query = options.query ? toFormEncoded(options.query) : '';
	const headers: Record<string, string> = {
		'Stripe-Version': STRIPE_API_VERSION,
	};
	if (options.method === 'POST') {
		headers['Idempotency-Key'] = options.idempotencyKey ?? crypto.randomUUID();
	}
	const { body } = options;
	const form = body instanceof FormData ? body : undefined;
	const encoded =
		body && !(body instanceof FormData) ? toFormEncoded(body) : undefined;
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: `${options.path}${query ? `?${query}` : ''}`,
		headers,
		...(form ? { body: form } : {}),
		...(encoded !== undefined
			? { body: encoded, mediaType: 'application/x-www-form-urlencoded' }
			: {}),
		...(options.responseType ? { responseType: options.responseType } : {}),
	};
	try {
		return await request<T>(
			{
				BASE: options.host ?? 'https://api.stripe.com',
				VERSION: '',
				WITH_CREDENTIALS: false,
				CREDENTIALS: 'omit',
				TOKEN: apiKey,
			},
			requestOptions,
		);
	} catch (error) {
		if (error instanceof ApiError) throw new StripeAPIError(error);
		throw error;
	}
}
