import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { RawgRecordEntity } from './schema/database';

export const RAWG_API_BASE = 'https://api.rawg.io/api';

const NO_TRANSPORT_RETRIES: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

function config(): OpenAPIConfig {
	return {
		BASE: RAWG_API_BASE,
		VERSION: '1',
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

export async function rawgRequest(
	apiKey: string | undefined,
	url: string,
): Promise<unknown> {
	const joiner = url.includes('?') ? '&' : '?';
	const requestOptions: ApiRequestOptions = {
		method: 'GET',
		url: `${url}${joiner}key=${encodeURIComponent(apiKey ?? '')}`,
	};
	try {
		return await request(config(), requestOptions, {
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

function recordOf(value: Record<string, unknown>) {
	const id = value.id;
	if (typeof id !== 'number' && typeof id !== 'string') return undefined;
	const row: { id: string; name?: string; slug?: string } = { id: String(id) };
	if (typeof value.name === 'string') row.name = value.name;
	if (typeof value.slug === 'string') row.slug = value.slug;
	const parsed = RawgRecordEntity.safeParse(row);
	return parsed.success ? parsed.data : undefined;
}

export function toPublicResult(body: unknown): {
	count?: number;
	results?: { id: string; name?: string; slug?: string }[];
	item?: { id: string; name?: string; slug?: string };
} {
	const record =
		body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
	const count = typeof record.count === 'number' ? record.count : undefined;
	if (Array.isArray(record.results)) {
		const results = record.results
			.filter((item) => item && typeof item === 'object')
			.map((item) => recordOf(item as Record<string, unknown>))
			.filter((item): item is NonNullable<typeof item> => item !== undefined);
		return { ...(count !== undefined ? { count } : {}), results };
	}
	const item = recordOf(record);
	return {
		...(count !== undefined ? { count } : {}),
		...(item ? { item } : {}),
	};
}
