import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const NO_TRANSPORT_RETRIES: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

function config(base: string, apiKey: string | undefined): OpenAPIConfig {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			'X-API-KEY': apiKey ?? '',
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

export function queryString(
	pairs: Array<[string, string | number | undefined]>,
): string {
	const params = new URLSearchParams();
	for (const [key, value] of pairs) {
		if (value !== undefined) params.set(key, String(value));
	}
	const text = params.toString();
	return text ? `?${text}` : '';
}

export function accountBase(account: string): string {
	if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(account)) {
		throw new Error('Account must be a subdomain');
	}
	return `https://${account}.nocrm.io`;
}

export async function callApi(
	base: string,
	apiKey: string | undefined,
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
	url: string,
	body?: Record<string, unknown>,
): Promise<unknown> {
	const options: ApiRequestOptions =
		body === undefined
			? { method, url }
			: { method, url, body, mediaType: 'application/json' };
	try {
		const result = await request(config(base, apiKey), options, {
			rateLimitConfig: NO_TRANSPORT_RETRIES,
		});
		return result;
	} catch (error) {
		strip(error);
	}
}

const ID_KEYS = ['id'] as const;

function isRow(value: unknown): value is Record<string, unknown> {
	return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function pickId(row: Record<string, unknown>): string | undefined {
	for (const key of ID_KEYS) {
		const value = row[key];
		if (typeof value === 'number' && Number.isFinite(value))
			return String(value);
		if (typeof value === 'string' && value.length > 0 && !value.includes('@')) {
			return value;
		}
	}
	return undefined;
}

function unwrap(body: unknown): Record<string, unknown>[] {
	if (Array.isArray(body)) return body.filter(isRow);
	if (!isRow(body)) return [];
	for (const key of [
		'data',
		'fields',
		'leads',
		'products',
		'orders',
		'items',
		'records',
		'results',
	]) {
		const value = body[key];
		if (Array.isArray(value)) return value.filter(isRow);
	}
	return [body];
}

export function toRecords(body: unknown): { records: { id: string }[] } {
	const records: { id: string }[] = [];
	for (const row of unwrap(body)) {
		const id = pickId(row);
		if (id) records.push({ id });
	}
	return { records };
}
