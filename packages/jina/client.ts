import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/** Jina Reader, Search, and the embeddings API. https://jina.ai */
export const JINA_READER_BASE = 'https://r.jina.ai';
export const JINA_SEARCH_BASE = 'https://s.jina.ai';
export const JINA_API_BASE = 'https://api.jina.ai';

const TRANSPORT_RETRY_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
	isRateLimitError: (status) => status === 429,
};

export async function jinaRequest<T>(
	base: string,
	method: 'GET' | 'POST',
	path: string,
	key: string,
	body?: Record<string, unknown>,
): Promise<T> {
	if (!key.trim()) throw new AuthMissingError('jina', 'api_key');
	const config: OpenAPIConfig = {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	};
	const options: ApiRequestOptions =
		body === undefined
			? { method, url: path }
			: { method, url: path, body, mediaType: 'application/json' };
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
		`Jina HTTP ${error.status}`,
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

/** One model id, short (`jina-embeddings-v3`) or full (`jina-ai/jina-embeddings-v3`). */
export function modelPath(modelId: string): string {
	if (
		!/^[A-Za-z0-9][A-Za-z0-9._-]{0,80}(?:\/[A-Za-z0-9][A-Za-z0-9._-]{0,80})?$/.test(
			modelId,
		)
	) {
		throw new Error('Invalid model id');
	}
	return `/v1/models/${modelId}`;
}

function text(value: unknown): string | undefined {
	return typeof value === 'string' ? value : undefined;
}

function record(value: unknown): Record<string, unknown> | undefined {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

function tokensOf(body: Record<string, unknown>): number | undefined {
	const usage = record(body.usage);
	return typeof usage?.total_tokens === 'number'
		? usage.total_tokens
		: undefined;
}

export function projectReader(body: unknown): {
	title?: string;
	url?: string;
	content?: string;
} {
	const root = record(body) ?? {};
	const data = record(root.data) ?? root;
	return {
		title: text(data.title),
		url: text(data.url),
		content: text(data.content),
	};
}

export type SearchHit = {
	title?: string;
	url?: string;
	description?: string;
	content?: string;
};

export function projectSearch(body: unknown): { results: SearchHit[] } {
	const root = record(body) ?? {};
	const rows = Array.isArray(root.data)
		? root.data
		: Array.isArray(root.results)
			? root.results
			: [];
	const results: SearchHit[] = [];
	for (const row of rows) {
		const item = record(row);
		if (!item) continue;
		const hit: SearchHit = {
			title: text(item.title),
			url: text(item.url),
			description: text(item.description),
			content: text(item.content),
		};
		if (hit.title || hit.url || hit.content) results.push(hit);
	}
	return { results };
}

export function projectEmbeddings(body: unknown): {
	model?: string;
	tokens?: number;
	embeddings: number[][];
} {
	const root = record(body) ?? {};
	const embeddings: number[][] = [];
	if (Array.isArray(root.data)) {
		for (const row of root.data) {
			const item = record(row);
			const vector = item?.embedding;
			if (Array.isArray(vector) && vector.every((n) => typeof n === 'number')) {
				embeddings.push(vector as number[]);
			}
		}
	}
	return {
		model: text(root.model),
		tokens: tokensOf(root),
		embeddings,
	};
}

export function projectRerank(body: unknown): {
	tokens?: number;
	results: { index: number; score: number }[];
} {
	const root = record(body) ?? {};
	const rows = Array.isArray(root.results) ? root.results : [];
	const results: { index: number; score: number }[] = [];
	for (const row of rows) {
		const item = record(row);
		if (!item) continue;
		const index = item.index;
		const score = item.relevance_score ?? item.score;
		if (typeof index === 'number' && typeof score === 'number') {
			results.push({ index, score });
		}
	}
	return { tokens: tokensOf(root), results };
}

export function projectModels(body: unknown): { models: { id: string }[] } {
	const root = record(body) ?? {};
	const rows = Array.isArray(root.data) ? root.data : [];
	const models: { id: string }[] = [];
	for (const row of rows) {
		const item = record(row);
		const id = text(item?.id);
		if (id) models.push({ id });
	}
	return { models };
}

export function projectModel(body: unknown): { id?: string } {
	const root = record(body) ?? {};
	const data = record(root.data) ?? root;
	return { id: text(data.id) };
}
