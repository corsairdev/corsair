import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const SCREENSHOTFYI_API_BASE = 'https://screenshot.fyi';

const NO_TRANSPORT_RETRIES: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

function config(apiKey: string | undefined): OpenAPIConfig {
	return {
		BASE: SCREENSHOTFYI_API_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: { Accept: 'application/json' },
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

export async function screenshotRequest(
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

export type ScreenshotRecord = { id?: string; url?: string };

export function toPublicResult(
	body: unknown,
	apiKey: string | undefined,
): { screenshots: ScreenshotRecord[] } {
	if (!body || typeof body !== 'object' || Array.isArray(body))
		return { screenshots: [] };
	const row = body as Record<string, unknown>;
	const nested =
		row.data && typeof row.data === 'object' && !Array.isArray(row.data)
			? (row.data as Record<string, unknown>)
			: row;
	const id = text(nested.id) ?? text(row.id);
	const url = text(nested.url) ?? text(row.url);
	const safeUrl = url && apiKey && url.includes(apiKey) ? undefined : url;
	if (!id && !safeUrl) return { screenshots: [] };
	return {
		screenshots: [
			{ ...(id ? { id } : {}), ...(safeUrl ? { url: safeUrl } : {}) },
		],
	};
}
