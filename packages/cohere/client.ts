import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/** Cohere v2 API. https://docs.cohere.com/v2/reference/about */
export const COHERE_BASE = 'https://api.cohere.com';

const TRANSPORT_RETRY_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
	isRateLimitError: (status) => status === 429,
};

export async function cohereRequest<T>(
	path: string,
	key: string,
	body: Record<string, unknown>,
): Promise<T> {
	if (!key.trim()) throw new AuthMissingError('cohere', 'api_key');
	const config: OpenAPIConfig = {
		BASE: COHERE_BASE,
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
		`Cohere HTTP ${error.status}`,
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

function floats(value: unknown): number[][] {
	if (!Array.isArray(value)) return [];
	const out: number[][] = [];
	for (const row of value) {
		if (Array.isArray(row) && row.every((n) => typeof n === 'number')) {
			out.push(row as number[]);
		}
	}
	return out;
}

/** Tokens Cohere billed for the call. The echoed input text is not returned. */
export function projectEmbed(body: unknown): {
	id?: string;
	tokens?: number;
	embeddings: number[][];
} {
	const root = record(body) ?? {};
	const embeddings = record(root.embeddings);
	const meta = record(root.meta);
	const billed = record(meta?.billed_units);
	const tokens =
		typeof billed?.input_tokens === 'number' ? billed.input_tokens : undefined;
	return {
		id: typeof root.id === 'string' ? root.id : undefined,
		tokens,
		embeddings: floats(embeddings?.float),
	};
}

export function projectRerank(body: unknown): {
	id?: string;
	tokens?: number;
	results: { index: number; score: number }[];
} {
	const root = record(body) ?? {};
	const meta = record(root.meta);
	const billed = record(meta?.billed_units);
	const tokens =
		typeof billed?.input_tokens === 'number'
			? billed.input_tokens
			: typeof billed?.search_units === 'number'
				? billed.search_units
				: undefined;
	const results: { index: number; score: number }[] = [];
	if (Array.isArray(root.results)) {
		for (const row of root.results) {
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
		id: typeof root.id === 'string' ? root.id : undefined,
		tokens,
		results,
	};
}
