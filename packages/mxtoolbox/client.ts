import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { MxLookupEntity } from './schema/database';

export const MX_API_BASE = 'https://api.mxtoolbox.com';

const NO_TRANSPORT_RETRIES: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

function config(apiKey: string | undefined): OpenAPIConfig {
	return {
		BASE: MX_API_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: apiKey ?? '',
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

export async function mxRequest(
	apiKey: string | undefined,
	url: string,
): Promise<unknown> {
	const requestOptions: ApiRequestOptions = { method: 'GET', url };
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

function count(value: unknown): number | undefined {
	return Array.isArray(value) ? value.length : undefined;
}

function recordOf(value: Record<string, unknown>) {
	const id =
		text(value.UID) ?? text(value.uid) ?? text(value.ID) ?? text(value.id);
	if (!id) return undefined;
	const row = { id, failed: count(value.Failed), passed: count(value.Passed) };
	const parsed = MxLookupEntity.safeParse(row);
	return parsed.success ? parsed.data : undefined;
}

export function toPublicResult(body: unknown): {
	lookups: { id: string; failed?: number; passed?: number }[];
} {
	const list = Array.isArray(body)
		? body
		: body && typeof body === 'object'
			? [body]
			: [];
	const lookups = list
		.filter((item) => item && typeof item === 'object' && !Array.isArray(item))
		.map((item) => recordOf(item as Record<string, unknown>))
		.filter((item): item is NonNullable<typeof item> => item !== undefined);
	return { lookups };
}
