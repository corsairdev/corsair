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

const ID = /^[A-Za-z0-9][A-Za-z0-9_-]{0,64}$/;

function clean(
	query: Record<string, string | undefined> | undefined,
): Record<string, string> {
	return Object.fromEntries(
		Object.entries(query ?? {}).filter(
			(entry): entry is [string, string] => entry[1] !== undefined,
		),
	);
}

export async function headoutRequest<T>(args: {
	method: 'GET';
	path: string;
	key: string;
	base: string;
	query?: Record<string, string | undefined>;
}): Promise<T> {
	if (!args.key.trim() || /[\u0000-\u001f\u007f]/.test(args.key)) {
		throw new AuthMissingError('headout', 'api_key');
	}
	const query = clean(args.query);
	const headers: Record<string, string> = {
		Accept: 'application/json',
		'Headout-Auth': args.key,
	};
	const config: OpenAPIConfig = {
		BASE: args.base,
		VERSION: '2',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: headers,
	};
	const options: ApiRequestOptions =
		Object.keys(query).length > 0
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
		`Headout HTTP ${error.status}`,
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
	}
	if (str(row.id) || str(row.code) || str(row.name)) return [row];
	return [];
}

export function headoutId(value: string, label: string): string {
	if (!ID.test(value)) throw new Error(`headout: invalid ${label}`);
	return encodeURIComponent(value);
}

export function projectCities(body: unknown): {
	cities: { code?: string; name?: string }[];
} {
	return {
		cities: rows(body, ['cities', 'items']).map((item) => {
			const row = record(item);
			return {
				...(str(row?.code) ? { code: str(row?.code) } : {}),
				...(str(row?.name) ? { name: str(row?.name) } : {}),
			};
		}),
	};
}

export function projectNamed(body: unknown): {
	items: { id?: string; name?: string }[];
} {
	return {
		items: rows(body, [
			'items',
			'products',
			'categories',
			'collections',
			'subCategories',
		]).map((item) => {
			const row = record(item);
			return {
				...(str(row?.id) ? { id: str(row?.id) } : {}),
				...(str(row?.name) ? { name: str(row?.name) } : {}),
			};
		}),
	};
}

export function projectOne(body: unknown): { id?: string; name?: string } {
	return projectNamed(body).items[0] ?? {};
}

export function projectSlots(body: unknown): {
	slots: { id?: string; start_date_time?: string; remaining?: number }[];
} {
	return {
		slots: rows(body, ['items']).map((item) => {
			const row = record(item);
			const remaining = num(row?.remaining);
			return {
				...(str(row?.id) ? { id: str(row?.id) } : {}),
				...(str(row?.startDateTime)
					? { start_date_time: str(row?.startDateTime) }
					: {}),
				...(remaining === undefined ? {} : { remaining }),
			};
		}),
	};
}
