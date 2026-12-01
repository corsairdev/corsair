import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const PASSSLOT_API_BASE = 'https://api.passslot.com';

const NO_TRANSPORT_RETRIES: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

function config(apiKey: string | undefined): OpenAPIConfig {
	const token = Buffer.from(`${apiKey ?? ''}:`).toString('base64');
	return {
		BASE: PASSSLOT_API_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Basic ${token}`,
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

export async function passslotRequest(
	apiKey: string | undefined,
	method: 'GET' | 'POST' | 'PUT' | 'DELETE',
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
		return await request(config(apiKey), requestOptions, {
			rateLimitConfig: NO_TRANSPORT_RETRIES,
		});
	} catch (error) {
		strip(error);
	}
}

function text(value: unknown): string | undefined {
	return typeof value === 'string' && value.length > 0 ? value : undefined;
}

export type PassslotRecord = { id: string; name?: string };

function recordOf(value: unknown): PassslotRecord | undefined {
	if (typeof value === 'string' && value.length > 0) return { id: value };
	if (typeof value === 'number' && Number.isFinite(value))
		return { id: String(value) };
	if (!value || typeof value !== 'object' || Array.isArray(value))
		return undefined;
	const row = value as Record<string, unknown>;
	const rawId =
		row.id ?? row.serialNumber ?? row.identifier ?? row.passTypeIdentifier;
	const id = typeof rawId === 'number' ? String(rawId) : text(rawId);
	if (!id) return undefined;
	const name = text(row.name);
	return name ? { id, name } : { id };
}

function itemsOf(body: unknown): unknown[] {
	if (Array.isArray(body)) return body;
	if (!body || typeof body !== 'object') return [];
	const row = body as Record<string, unknown>;
	for (const key of [
		'scanners',
		'templates',
		'passes',
		'passtypes',
		'passTypes',
		'data',
		'items',
	]) {
		if (Array.isArray(row[key])) return row[key] as unknown[];
	}
	return [body];
}

export function toPublicResult(body: unknown): { records: PassslotRecord[] } {
	const records = itemsOf(body)
		.map((item) => recordOf(item))
		.filter((item): item is PassslotRecord => item !== undefined);
	return { records };
}
