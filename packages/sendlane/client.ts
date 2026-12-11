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

export async function sendlaneRequest<T>(args: {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	key: string;
	base: string;
	query?: Record<string, string | undefined>;
	body?: Record<string, unknown>;
}): Promise<T> {
	if (!args.key.trim() || /[\r\n]/.test(args.key)) {
		throw new AuthMissingError('sendlane', 'api_key');
	}
	const query = clean(args.query);
	const headers: Record<string, string> = {
		Accept: 'application/json',
		Authorization: `Bearer ${args.key}`,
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
	const url = error.request.url.split('?')[0] ?? '';
	return new ApiError(
		{ method: error.request.method, url },
		{
			url: '',
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: undefined,
		},
		`Sendlane HTTP ${error.status}`,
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

const ID = /^[A-Za-z0-9][A-Za-z0-9_-]{0,64}$/;

export function listId(value: string): string {
	if (!ID.test(value)) throw new Error('sendlane: invalid list_id');
	return encodeURIComponent(value);
}

export function projectNamed(body: unknown): { id?: string; name?: string }[] {
	return rows(body, ['data']).map((item) => {
		const row = record(item);
		const name =
			str(row?.name) ??
			str(row?.list_name) ??
			str(row?.title) ??
			str(row?.subject);
		return {
			...(str(row?.id) ? { id: str(row?.id) } : {}),
			...(name ? { name } : {}),
		};
	});
}

export function projectOne(body: unknown): { id?: string; name?: string } {
	return projectNamed(body)[0] ?? {};
}

/** The page after this one, while Sendlane's `links.next` is set. */
export function nextPage(body: unknown): number | undefined {
	const row = record(body);
	if (!str(record(row?.links)?.next)) return undefined;
	const current = num(record(row?.meta)?.current_page);
	return current === undefined ? undefined : current + 1;
}

export function pageQuery(input: {
	page?: number;
	limit?: number;
}): Record<string, string | undefined> {
	return {
		page: input.page === undefined ? undefined : String(input.page),
		limit: input.limit === undefined ? undefined : String(input.limit),
	};
}
