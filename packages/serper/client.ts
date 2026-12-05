import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/** Serper Google search API. https://serper.dev */
export const SERPER_BASE = 'https://google.serper.dev';

const TRANSPORT_RETRY_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
	isRateLimitError: (status) => status === 429,
};

export type SerperBody = Record<string, unknown>;

export async function serperRequest<T>(
	path: string,
	key: string,
	body: SerperBody,
): Promise<T> {
	if (!key.trim()) throw new AuthMissingError('serper', 'api_key');
	const config: OpenAPIConfig = {
		BASE: SERPER_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: { Accept: 'application/json', 'X-API-KEY': key },
	};
	const options: ApiRequestOptions = {
		method: 'POST',
		url: path,
		body,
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

/** Drop the query, the key, and the provider body. Status and retry fields stay. */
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
		`Serper HTTP ${error.status}`,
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

export type Hit = { title?: string; link?: string; snippet?: string };

const LISTS = [
	'organic',
	'news',
	'images',
	'videos',
	'places',
	'shopping',
	'scholar',
	'suggestions',
] as const;

/** Titles, links, and snippets. The query itself is not echoed back. */
export function project(body: unknown): { credits?: number; results: Hit[] } {
	const root =
		body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
	const results: Hit[] = [];
	const graph = root.knowledgeGraph;
	if (graph && typeof graph === 'object') {
		const item = graph as Record<string, unknown>;
		const title = typeof item.title === 'string' ? item.title : undefined;
		const link =
			typeof item.website === 'string'
				? item.website
				: typeof item.descriptionLink === 'string'
					? item.descriptionLink
					: undefined;
		if (title || link) results.push({ title, link });
	}
	for (const key of LISTS) {
		const rows = root[key];
		if (!Array.isArray(rows)) continue;
		for (const row of rows) {
			if (typeof row === 'string') {
				results.push({ title: row });
				continue;
			}
			if (!row || typeof row !== 'object') continue;
			const item = row as Record<string, unknown>;
			const title =
				typeof item.title === 'string'
					? item.title
					: typeof item.value === 'string'
						? item.value
						: undefined;
			const link =
				typeof item.link === 'string'
					? item.link
					: typeof item.imageUrl === 'string'
						? item.imageUrl
						: undefined;
			const snippet =
				typeof item.snippet === 'string' ? item.snippet : undefined;
			if (title || link) results.push({ title, link, snippet });
		}
	}
	const credits = typeof root.credits === 'number' ? root.credits : undefined;
	return credits === undefined ? { results } : { credits, results };
}
