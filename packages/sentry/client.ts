import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export class SentryAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
		public readonly status?: number,
		public readonly retryAfter?: number,
	) {
		super(message);
		this.name = 'SentryAPIError';
	}
}

const SENTRY_API_BASE = 'https://sentry.io/api/0';

const SENTRY_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'Retry-After',
	},
};

export async function makeSentryRequest<T>(
	endpoint: string,
	apiKey: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		// Body values vary by endpoint (strings, numbers, arrays, nested objects);
		// unknown keeps callers type-safe while avoiding a premature union.
		body?: Record<string, unknown>;
		query?: Record<
			string,
			string | number | boolean | Array<string | number> | undefined
		>;
	} = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;

	const config: OpenAPIConfig = {
		BASE: SENTRY_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${apiKey}`,
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: 'application/json; charset=utf-8',
		query: method === 'GET' ? query : undefined,
	};

	try {
		const response = await request<T>(config, requestOptions, {
			rateLimitConfig: SENTRY_RATE_LIMIT_CONFIG,
		});
		return response;
	} catch (error) {
		if (error instanceof ApiError) {
			throw new SentryAPIError(
				error.message,
				undefined,
				error.status,
				error.retryAfter,
			);
		}
		if (error instanceof Error) {
			throw new SentryAPIError(error.message);
		}
		throw new SentryAPIError('Unknown error');
	}
}

// corsair/http returns either a header or the body. For these two lists we need
// both from the same response, because the cursor describes that exact page.
export async function getSentryPage(
	endpoint: string,
	apiKey: string,
	query: Record<string, string | number | Array<string | number> | undefined>,
) {
	const url = new URL(`${SENTRY_API_BASE}/${endpoint}`);
	for (const [name, value] of Object.entries(query)) {
		if (value === undefined) continue;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	for (let attempt = 0; ; attempt++) {
		const response = await fetch(url, {
			headers: { Authorization: `Bearer ${apiKey}` },
			signal: AbortSignal.timeout(20000),
		});
		if (!response.ok) {
			await response.body?.cancel();
			const header = response.headers.get('retry-after');
			const retryAfter =
				header && /^\d+$/.test(header) ? Number(header) * 1000 : undefined;
			if (
				response.status === 429 &&
				attempt < SENTRY_RATE_LIMIT_CONFIG.maxRetries
			) {
				const delay =
					retryAfter ??
					SENTRY_RATE_LIMIT_CONFIG.initialRetryDelay *
						SENTRY_RATE_LIMIT_CONFIG.backoffMultiplier ** attempt;
				await new Promise((resolve) => setTimeout(resolve, delay));
				continue;
			}
			throw new SentryAPIError(
				`Sentry request failed (HTTP ${response.status})`,
				undefined,
				response.status,
				retryAfter,
			);
		}
		const next = response.headers
			.get('link')
			?.split(/,\s*(?=<)/)
			.find(
				(link) =>
					/;\s*rel="next"/i.test(link) && /;\s*results="true"/i.test(link),
			);
		const nextCursor = next?.match(/;\s*cursor="([^"]+)"/i)?.[1] ?? null;
		// Deploys and workflows have different wire shapes. Their endpoint schemas validate this JSON.
		const items: unknown = await response.json();
		return { items, nextCursor, hasMore: nextCursor !== null };
	}
}
