import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/** Voyage embeddings and rerank. https://docs.voyageai.com */
export const VOYAGE_BASE = 'https://api.voyageai.com';

const TRANSPORT_RETRY_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
	isRateLimitError: (status) => status === 429,
};

export async function voyageRequest<T>(
	path: string,
	key: string,
	body: Record<string, unknown>,
): Promise<T> {
	if (!key.trim()) throw new AuthMissingError('voyage', 'api_key');
	const config: OpenAPIConfig = {
		BASE: VOYAGE_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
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
		`Voyage HTTP ${error.status}`,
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

function tokensOf(body: Record<string, unknown>): number | undefined {
	const usage = record(body.usage);
	return typeof usage?.total_tokens === 'number'
		? usage.total_tokens
		: undefined;
}

export function projectEmbed(body: unknown): {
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
		model: typeof root.model === 'string' ? root.model : undefined,
		tokens: tokensOf(root),
		embeddings,
	};
}

export function projectRerank(body: unknown): {
	model?: string;
	tokens?: number;
	results: { index: number; score: number }[];
} {
	const root = record(body) ?? {};
	const results: { index: number; score: number }[] = [];
	if (Array.isArray(root.data)) {
		for (const row of root.data) {
			const item = record(row);
			if (!item) continue;
			if (
				typeof item.index === 'number' &&
				typeof item.relevance_score === 'number'
			) {
				results.push({ index: item.index, score: item.relevance_score });
			}
		}
	}
	return {
		model: typeof root.model === 'string' ? root.model : undefined,
		tokens: tokensOf(root),
		results,
	};
}
