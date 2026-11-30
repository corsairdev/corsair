import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const PAYSTACK_API_BASE = 'https://api.paystack.co';

const NO_TRANSPORT_RETRIES: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

const PUBLIC_KEYS = [
	'id',
	'code',
	'status',
	'reference',
	'currency',
	'amount',
	'domain',
	'slug',
	'type',
] as const;

function config(apiKey: string | undefined): OpenAPIConfig {
	return {
		BASE: PAYSTACK_API_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${apiKey ?? ''}`,
		},
	};
}

export function segment(value: string): string {
	if (!value || value.includes('/') || value === '.' || value === '..') {
		throw new Error('Invalid path segment');
	}
	return encodeURIComponent(value);
}

export async function paystackRequest(
	apiKey: string | undefined,
	method: 'GET' | 'POST' | 'PUT' | 'DELETE',
	url: string,
	body?: Record<string, unknown>,
): Promise<unknown> {
	const requestOptions: ApiRequestOptions = {
		method,
		url,
		...(body ? { body, mediaType: 'application/json' } : {}),
	};
	try {
		return await request(config(apiKey), requestOptions, {
			rateLimitConfig: NO_TRANSPORT_RETRIES,
		});
	} catch (error) {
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
}

function publicRow(value: Record<string, unknown>): Record<string, unknown> {
	const row: Record<string, unknown> = {};
	for (const key of PUBLIC_KEYS) {
		const field = value[key];
		if (field === undefined || field === null) continue;
		if (key === 'amount') {
			if (typeof field === 'number') row.amount = field;
			continue;
		}
		if (key === 'id' || key === 'status') {
			row[key] = String(field);
			continue;
		}
		if (typeof field === 'string' || typeof field === 'number') {
			row[key] = String(field);
		}
	}
	return row;
}

export function toPublicResult(body: unknown): {
	status: boolean;
	message: string;
	data?: Record<string, unknown> | Record<string, unknown>[];
} {
	const record =
		body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
	const status = record.status === true;
	const message = typeof record.message === 'string' ? record.message : '';
	const data = record.data;
	if (Array.isArray(data)) {
		return {
			status,
			message,
			data: data
				.filter((item) => item && typeof item === 'object')
				.map((item) => publicRow(item as Record<string, unknown>)),
		};
	}
	if (data && typeof data === 'object') {
		const row = publicRow(data as Record<string, unknown>);
		if (Object.keys(row).length === 0) return { status, message };
		return { status, message, data: row };
	}
	return { status, message };
}
