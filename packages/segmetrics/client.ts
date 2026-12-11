import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const TRANSPORT_RETRY_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
	isRateLimitError: (status) => status === 429,
};

function clean(
	query: Record<string, string | undefined> | undefined,
): Record<string, string> {
	return Object.fromEntries(
		Object.entries(query ?? {}).filter(
			(entry): entry is [string, string] => entry[1] !== undefined,
		),
	);
}

export async function segmetricsRequest<T>(args: {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	key: string;
	base: string;
	query?: Record<string, string | undefined>;
	body?: Record<string, unknown>;
}): Promise<T> {
	if (!args.key.trim() || /[\r\n]/.test(args.key)) {
		throw new AuthMissingError('segmetrics', 'api_key');
	}
	const query = clean(args.query);
	const headers: Record<string, string> = {
		Accept: 'application/json',
		Authorization: args.key,
	};
	const config: OpenAPIConfig = {
		BASE: args.base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: headers,
	};
	const hasQuery = Object.keys(query).length > 0;
	const hasBody = args.body !== undefined;
	const options: ApiRequestOptions = hasBody
		? hasQuery
			? {
					method: args.method,
					url: args.path,
					body: args.body,
					mediaType: 'application/json',
					query,
				}
			: {
					method: args.method,
					url: args.path,
					body: args.body,
					mediaType: 'application/json',
				}
		: hasQuery
			? { method: args.method, url: args.path, query }
			: { method: args.method, url: args.path };
	try {
		return await request<T>(config, options, {
			rateLimitConfig: TRANSPORT_RETRY_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) throw withoutSecrets(error);
		throw error;
	}
}

function withoutSecrets(error: ApiError): ApiError {
	// The last segment of a contact path can be an email address, so it is
	// replaced too (the account id itself may be `contact`).
	const url = (error.request.url.split('?')[0] ?? '').replace(
		/\/contact\/[^/]+$/,
		'/contact/{contact}',
	);
	return new ApiError(
		{ method: error.request.method, url },
		{
			url: '',
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: undefined,
		},
		`SegMetrics HTTP ${error.status}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

const NO_DEK_ERROR_PATTERN = /no dek found/i;

export async function tryGetStoredKey(
	getter: (() => Promise<string | null | undefined>) | undefined,
): Promise<string | undefined> {
	if (!getter) return undefined;
	try {
		const value = await getter();
		return value?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

function record(value: unknown): Record<string, unknown> | undefined {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

function str(value: unknown): string | undefined {
	if (typeof value === 'string' && value.length > 0) return value;
	if (typeof value === 'number') return String(value);
	return undefined;
}

function num(value: unknown): number | undefined {
	return typeof value === 'number' ? value : undefined;
}

function rows(body: unknown, keys: string[]): unknown[] {
	if (Array.isArray(body)) return body;
	const row = record(body);
	if (!row) return [];
	for (const key of keys) {
		if (Array.isArray(row[key])) return row[key] as unknown[];
		const one = record(row[key]);
		if (one) return [one];
	}
	if (str(row.id) || str(row.name) || str(row.list_name)) return [row];
	return [];
}

const PART = /^[A-Za-z0-9][A-Za-z0-9_-]{0,64}$/;
// Any id contacts.save accepts (up to 128 characters) or an email address;
// the value is percent-encoded into the path, so only control characters and
// the dot segments are refused.
const CONTACT = /^[^\u0000-\u001f\u007f]{1,254}$/;

export function segmetricsPrefix(
	options:
		| {
				accountId?: string;
				integrationId?: string;
		  }
		| undefined,
): string {
	const account = options?.accountId ?? '';
	const integration = options?.integrationId ?? '';
	if (!PART.test(account) || !PART.test(integration)) {
		throw new Error('segmetrics: invalid account');
	}
	return `/api/v1/${encodeURIComponent(account)}/${encodeURIComponent(integration)}`;
}

export function contactKey(value: string): string {
	if (!CONTACT.test(value) || value === '.' || value === '..') {
		throw new Error('segmetrics: invalid contact');
	}
	return encodeURIComponent(value);
}

export function projectProduct(body: unknown): { id?: string; name?: string } {
	const row = record(rows(body, ['data', 'product'])[0]) ?? record(body);
	return {
		...(str(row?.id) ? { id: str(row?.id) } : {}),
		...(str(row?.name) ? { name: str(row?.name) } : {}),
	};
}
