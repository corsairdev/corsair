import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { GtResourceEntity } from './schema/database';

export const GTMETRIX_API_BASE = 'https://gtmetrix.com';

const NO_TRANSPORT_RETRIES: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

function config(apiKey: string | undefined): OpenAPIConfig {
	const basic = Buffer.from(`${apiKey ?? ''}:`).toString('base64');
	return {
		BASE: GTMETRIX_API_BASE,
		VERSION: '2.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/vnd.api+json',
			Authorization: `Basic ${basic}`,
		},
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

export async function gtRequest(
	apiKey: string | undefined,
	method: 'GET' | 'POST' | 'DELETE',
	url: string,
	body?: unknown,
): Promise<unknown> {
	const requestOptions: ApiRequestOptions = {
		method,
		url,
		...(body === undefined
			? {}
			: { body, mediaType: 'application/vnd.api+json' }),
	};
	try {
		return await request(config(apiKey), requestOptions, {
			rateLimitConfig: NO_TRANSPORT_RETRIES,
		});
	} catch (error) {
		strip(error);
	}
}

// ponytail: report bytes stay off the result and the database. byteLength is the only proof the fetch succeeded. Upgrade path is a platform file handle.
export async function gtBinary(
	apiKey: string | undefined,
	url: string,
): Promise<number> {
	const requestOptions: ApiRequestOptions = {
		method: 'GET',
		url,
		responseType: 'binary',
	};
	try {
		const result = await request(config(apiKey), requestOptions, {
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

function text(value: unknown): string | undefined {
	return typeof value === 'string' && value.length > 0 ? value : undefined;
}

function recordOf(value: Record<string, unknown>) {
	const id = text(value.id);
	if (!id) return undefined;
	const row = { id, type: text(value.type) };
	const parsed = GtResourceEntity.safeParse(row);
	return parsed.success ? parsed.data : undefined;
}

export function toPublicResult(body: unknown): {
	resources: { id: string; type?: string }[];
} {
	const data =
		body && typeof body === 'object' && 'data' in body
			? (body as { data?: unknown }).data
			: body;
	const list = Array.isArray(data)
		? data
		: data && typeof data === 'object'
			? [data]
			: [];
	const resources = list
		.filter((item) => item && typeof item === 'object')
		.map((item) => recordOf(item as Record<string, unknown>))
		.filter((item): item is NonNullable<typeof item> => item !== undefined);
	return { resources };
}
