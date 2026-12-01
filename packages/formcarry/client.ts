import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const FORMCARRY_V1_BASE = 'https://api.formcarry.com';
export const FORMCARRY_LEGACY_BASE = 'https://formcarry.com';

const NO_TRANSPORT_RETRIES: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

function v1Config(apiKey: string | undefined): OpenAPIConfig {
	return {
		BASE: FORMCARRY_V1_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${apiKey ?? ''}`,
		},
	};
}

function legacyConfig(apiKey: string | undefined): OpenAPIConfig {
	return {
		BASE: FORMCARRY_LEGACY_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			api_key: apiKey ?? '',
		},
	};
}

function strip(error: unknown): never {
	if (error instanceof ApiError) {
		throw Object.assign(error, {
			body: undefined,
			request: undefined,
			url: '',
			statusText: '',
			stack: '',
		});
	}
	throw error;
}

export async function formcarryRequest(
	apiKey: string | undefined,
	host: 'v1' | 'legacy',
	method: 'GET' | 'PUT' | 'DELETE',
	url: string,
	body?: unknown,
): Promise<unknown> {
	const requestOptions: ApiRequestOptions = {
		method,
		url,
		...(body !== undefined
			? { body, headers: { 'Content-Type': 'application/json' } }
			: {}),
	};
	try {
		return await request(
			host === 'v1' ? v1Config(apiKey) : legacyConfig(apiKey),
			requestOptions,
			{
				rateLimitConfig: NO_TRANSPORT_RETRIES,
			},
		);
	} catch (error) {
		strip(error);
	}
}

function text(value: unknown): string | undefined {
	return typeof value === 'string' && value.length > 0 ? value : undefined;
}

export type FormcarryRecord = { id: string; name?: string };

function recordOf(value: unknown): FormcarryRecord | undefined {
	if (!value || typeof value !== 'object' || Array.isArray(value))
		return undefined;
	const row = value as Record<string, unknown>;
	const rawId = row.id ?? row._id ?? row.formId;
	const id = typeof rawId === 'number' ? String(rawId) : text(rawId);
	if (!id) return undefined;
	const name = text(row.title) ?? text(row.name);
	return name ? { id, name } : { id };
}

function itemsOf(body: unknown): unknown[] {
	if (Array.isArray(body)) return body;
	if (!body || typeof body !== 'object') return [];
	const row = body as Record<string, unknown>;
	for (const key of ['submissions', 'forms', 'data', 'items']) {
		if (Array.isArray(row[key])) return row[key] as unknown[];
	}
	return [body];
}

export function toPublicResult(body: unknown): { records: FormcarryRecord[] } {
	const records = itemsOf(body)
		.map((item) => recordOf(item))
		.filter((item): item is FormcarryRecord => item !== undefined);
	return { records };
}
