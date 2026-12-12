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

export const INSTACART_BASE = 'https://connect.instacart.com';

export async function instacartRequest<T>(args: {
	method: 'GET' | 'POST';
	path: string;
	key: string;
	query?: Record<string, string>;
	body?: Record<string, unknown>;
}): Promise<T> {
	if (!args.key.trim() || /[\u0000-\u001f\u007f]/.test(args.key)) {
		throw new AuthMissingError('instacart', 'api_key');
	}
	const config: OpenAPIConfig = {
		BASE: INSTACART_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${args.key}`,
		},
	};
	const options: ApiRequestOptions = args.body
		? {
				method: args.method,
				url: args.path,
				body: args.body,
				mediaType: 'application/json',
			}
		: { method: args.method, url: args.path, query: args.query };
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
		`Instacart HTTP ${error.status}`,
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
	return typeof value === 'string' && value.length > 0 ? value : undefined;
}

export function projectLink(body: unknown): { products_link_url?: string } {
	const url = str(record(body)?.products_link_url);
	return url?.startsWith('https://') ? { products_link_url: url } : {};
}

export function projectRetailers(body: unknown): {
	retailers: { retailer_key?: string; name?: string }[];
} {
	const rows = record(body)?.retailers;
	const list = Array.isArray(rows) ? rows : [];
	return {
		retailers: list.flatMap((item) => {
			const row = record(item);
			if (!row) return [];
			return [
				{
					...(str(row.retailer_key)
						? { retailer_key: str(row.retailer_key) }
						: {}),
					...(str(row.name) ? { name: str(row.name) } : {}),
				},
			];
		}),
	};
}

export function text(value: string, label: string, max: number): string {
	const trimmed = value.trim();
	if (!trimmed || trimmed.length > max || /[\r\n]/.test(trimmed)) {
		throw new Error(`${label} is invalid`);
	}
	return trimmed;
}

export function httpsUrl(value: string): string {
	let parsed: URL;
	try {
		parsed = new URL(value);
	} catch {
		throw new Error('image_url is invalid');
	}
	if (parsed.protocol !== 'https:' || parsed.username || parsed.password) {
		throw new Error('image_url is invalid');
	}
	return parsed.toString();
}

export function postal(code: string, country: string): string {
	const value = code.trim();
	const ok =
		(country === 'US' && /^\d{5}(-\d{4})?$/.test(value)) ||
		(country === 'CA' && /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/.test(value));
	if (!ok) throw new Error('postal_code is invalid');
	return country === 'CA' ? value.toUpperCase().replace(/\s+/, ' ') : value;
}
