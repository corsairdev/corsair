import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { ShortpixelDomainEntity } from './schema/database';

const NO_TRANSPORT_RETRIES: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

function config(base: string): OpenAPIConfig {
	return {
		BASE: base,
		VERSION: '2',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: { Accept: 'application/json' },
	};
}

export function segment(value: string): string {
	if (!value || value.includes('/') || value === '.' || value === '..') {
		throw new Error('Invalid path segment');
	}
	return encodeURIComponent(value);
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

export async function spRequest(
	base: string,
	method: 'GET' | 'POST',
	url: string,
	body?: unknown,
): Promise<unknown> {
	const requestOptions: ApiRequestOptions = {
		method,
		url,
		...(body === undefined ? {} : { body, mediaType: 'application/json' }),
	};
	try {
		return await request(config(base), requestOptions, {
			rateLimitConfig: NO_TRANSPORT_RETRIES,
		});
	} catch (error) {
		strip(error);
	}
}

// ponytail: adaptive image bytes stay off the result and the database. byteLength is the only proof the fetch succeeded.
export async function spBinary(base: string, url: string): Promise<number> {
	const requestOptions: ApiRequestOptions = {
		method: 'GET',
		url,
		responseType: 'binary',
	};
	try {
		const result = await request(config(base), requestOptions, {
			rateLimitConfig: NO_TRANSPORT_RETRIES,
		});
		if (
			result &&
			typeof result === 'object' &&
			'bytes' in result &&
			result.bytes instanceof Uint8Array
		) {
			return result.bytes.byteLength;
		}
		return 0;
	} catch (error) {
		strip(error);
	}
}

export function statusCodeOf(body: unknown): string | undefined {
	if (typeof body === 'number' || typeof body === 'string') return String(body);
	if (Array.isArray(body))
		return body.length > 0 ? statusCodeOf(body[0]) : undefined;
	if (!body || typeof body !== 'object') return undefined;
	const record = body as Record<string, unknown>;
	const status = record.Status ?? record.status;
	if (status && typeof status === 'object' && 'Code' in status) {
		return String((status as { Code: unknown }).Code);
	}
	if (typeof status === 'number' || typeof status === 'string')
		return String(status);
	return undefined;
}

export function toPublicResult(
	body: unknown,
	domain?: string,
): {
	records: { id: string; statusCode?: string }[];
	statusCode?: string;
} {
	const statusCode = statusCodeOf(body);
	if (!domain) return { records: [], ...(statusCode ? { statusCode } : {}) };
	const row = { id: domain, ...(statusCode ? { statusCode } : {}) };
	const parsed = ShortpixelDomainEntity.safeParse(row);
	return {
		records: parsed.success ? [parsed.data] : [],
		...(statusCode ? { statusCode } : {}),
	};
}
