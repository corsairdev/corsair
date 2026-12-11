import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const GOODBITS_BASE = 'https://app.goodbits.io';

const TRANSPORT_RETRY_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
	isRateLimitError: (status) => status === 429,
};

const EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const STATUSES = new Set(['unsubscribed', 'cleaned', 'pending', 'deleted']);

export function subscriberEmail(value: string): string {
	if (!EMAIL.test(value)) throw new Error('goodbits: invalid email');
	return encodeURIComponent(value);
}

export function subscriberStatus(value: string): string {
	if (!STATUSES.has(value)) throw new Error('goodbits: invalid status');
	return value;
}

export function articleUrl(value: string): string {
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		throw new Error('goodbits: invalid url');
	}
	if (
		(url.protocol !== 'https:' && url.protocol !== 'http:') ||
		url.username ||
		url.password
	) {
		throw new Error('goodbits: invalid url');
	}
	return url.toString();
}

export async function goodbitsRequest<T>(args: {
	method: 'GET' | 'POST' | 'PUT' | 'DELETE';
	path: string;
	key: string;
	body?: Record<string, unknown>;
}): Promise<T> {
	if (!args.key.trim()) throw new AuthMissingError('goodbits', 'api_key');
	const config: OpenAPIConfig = {
		BASE: GOODBITS_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: args.key,
		},
	};
	const options: ApiRequestOptions =
		args.body === undefined
			? { method: args.method, url: args.path }
			: {
					method: args.method,
					url: args.path,
					body: args.body,
					mediaType: 'application/json',
				};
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
		`Goodbits HTTP ${error.status}`,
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
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message))
			return undefined;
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

export function projectNewsletter(body: unknown): {
	id?: string;
	name?: string;
} {
	const row = record(record(body)?.newsletter) ?? record(body);
	return {
		...(str(row?.id) ? { id: str(row?.id) } : {}),
		...(str(row?.name) ? { name: str(row?.name) } : {}),
	};
}

export function projectSubscriber(body: unknown): {
	email?: string;
	first_name?: string;
	last_name?: string;
	status?: string;
} {
	const row = record(record(body)?.subscriber) ?? record(body);
	const status = str(row?.status);
	return {
		...(str(row?.email) ? { email: str(row?.email) } : {}),
		...(str(row?.first_name) ? { first_name: str(row?.first_name) } : {}),
		...(str(row?.last_name) ? { last_name: str(row?.last_name) } : {}),
		...(status && STATUSES.has(status) ? { status } : {}),
	};
}

export function projectLink(body: unknown): {
	id?: string;
	url?: string;
	title?: string;
} {
	const row = record(record(body)?.link) ?? record(body);
	return {
		...(str(row?.id) ? { id: str(row?.id) } : {}),
		...(str(row?.url) ? { url: str(row?.url) } : {}),
		...(str(row?.title) ? { title: str(row?.title) } : {}),
	};
}

export function projectOk(): { success: true } {
	return { success: true };
}
