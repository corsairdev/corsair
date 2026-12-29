import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { z } from 'zod';

/** Jina Reader, Search, and the embeddings API. https://jina.ai */
export const JINA_READER_BASE = 'https://r.jina.ai';
export const JINA_SEARCH_BASE = 'https://s.jina.ai';
export const JINA_API_BASE = 'https://api.jina.ai';

// A 429 that reports a spent allowance (an exhausted token balance) won't
// clear on retry.
const QUOTA_PATTERN = /month|quota|trial key|billing|balance|credit/i;

/**
 * The transport's own 429 loop is off. Core treats every 429 as retryable
 * before it reads a plugin predicate, so it would also retry a spent
 * allowance. The plugin's error handlers own the retry instead
 * (error-handlers.ts): a 429 is retried three times, honouring
 * `Retry-After`, unless it reports a spent allowance.
 */
const RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

/** A 429 whose message reports a spent allowance, which retrying can't clear. */
export function isSpentQuota(error: Error): boolean {
	return (
		error instanceof ApiError &&
		error.status === 429 &&
		QUOTA_PATTERN.test(providerMessage(error.body) ?? '')
	);
}

export async function jinaRequest<T>(
	base: string,
	method: 'GET' | 'POST',
	path: string,
	key: string,
	// `unknown` because each endpoint sends its own validated input shape.
	body?: Record<string, unknown>,
	headers: Record<string, string> = {},
): Promise<T> {
	const token = key.trim();
	if (!token) throw new AuthMissingError('jina', 'api_key');
	// A control character makes the Headers constructor throw a TypeError that
	// quotes the whole header, key included.
	if (/[\u0000-\u001f\u007f]/.test(token)) {
		throw new Error('jina: the API key contains a control character');
	}
	const config: OpenAPIConfig = {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${token}`,
			...headers,
		},
	};
	const options: ApiRequestOptions =
		body === undefined
			? { method, url: path }
			: { method, url: path, body, mediaType: 'application/json' };
	try {
		return await request<T>(config, options, {
			rateLimitConfig: RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) throw withoutRequestData(error, token);
		throw error;
	}
}

/**
 * Jina's error body is `{ code, name, message, readableMessage }` (Reader and
 * Search) or `{ detail }` (embeddings, rerank). The message says what to fix
 * ("Domain 'x' could not be resolved"), so it is kept, with the key scrubbed
 * and the length capped; the rest of the body is dropped.
 */
// `unknown` because an error body is whatever JSON (or text) Jina sent.
export function providerMessage(body: unknown): string | undefined {
	if (typeof body === 'string') return body.trim() || undefined;
	if (!body || typeof body !== 'object') return undefined;
	const fields = body as { message?: unknown; detail?: unknown };
	for (const value of [fields.message, fields.detail]) {
		if (typeof value === 'string' && value.trim()) return value;
	}
	return undefined;
}

const EMAIL_PATTERN = /[^\s@'"<>()]+@[^\s@'"<>()]+\.[a-z]{2,}/gi;

function withoutRequestData(error: ApiError, key: string): ApiError {
	// The key is scrubbed, and so is any email address: a message can repeat a
	// value the caller sent (an unknown `model`, say), and managed calls pass
	// this message on to Hub.
	const detail = providerMessage(error.body)
		?.split(key)
		.join('[redacted]')
		.replace(EMAIL_PATTERN, '[email]')
		.slice(0, 300);
	return new ApiError(
		{
			method: error.request.method,
			url: error.request.url.split('?')[0] ?? '',
		},
		{
			url: error.url.split('?')[0] ?? '',
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: detail ? { message: detail } : undefined,
		},
		detail
			? `Jina HTTP ${error.status}: ${detail}`
			: `Jina HTTP ${error.status}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

// Matches only core's "no DEK on this account" error
// (core/auth/key-manager.ts: `No DEK found for account ...`). An account that
// was never given a stored key has no DEK, which means "no stored key"; any
// other failure (decryption, database) is real and propagates.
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

// Jina's documented responses. A reply that doesn't match is an error, never
// an empty success (R8). Reader and Search report the tokens Jina billed in
// `meta.usage.tokens`; embeddings and rerank in `usage.total_tokens`.
const MetaUsage = z
	.object({ usage: z.object({ tokens: z.number().nullish() }).nullish() })
	.nullish();
const TotalUsage = z.object({ total_tokens: z.number().nullish() }).nullish();

const Page = z.object({
	title: z.string().nullish(),
	url: z.string().nullish(),
	description: z.string().nullish(),
	date: z.string().nullish(),
	content: z.string().nullish(),
});

const ReaderResponse = z.object({
	data: Page.extend({ content: z.string() }),
	meta: MetaUsage,
});

const SearchResponse = z.object({ data: z.array(Page), meta: MetaUsage });

const EmbeddingsResponse = z.object({
	model: z.string().nullish(),
	data: z.array(
		z.object({ embedding: z.array(z.number()), index: z.number().int() }),
	),
	usage: TotalUsage,
});

const RerankResponse = z.object({
	results: z.array(
		z.object({ index: z.number().int(), relevance_score: z.number() }),
	),
	usage: TotalUsage,
});

const Model = z.object({ id: z.string() });
const ModelsResponse = z.object({ data: z.array(Model) });

// `unknown` because the reply is unchecked JSON until the schema accepts it.
function parseReply<S extends z.ZodType>(
	schema: S,
	body: unknown,
	what: string,
): z.output<S> {
	const parsed = schema.safeParse(body);
	if (!parsed.success) {
		// The issues are left out: they can quote values from the reply.
		throw new Error(`jina: unexpected ${what} response from Jina`);
	}
	return parsed.data;
}

const orUndefined = <T>(value: T | null | undefined): T | undefined =>
	value ?? undefined;

/** The page's title, URL and text, and the tokens Jina billed. */
// `unknown` because the reply is unchecked JSON until parseReply accepts it.
export function projectReader(body: unknown): {
	title?: string;
	url?: string;
	content: string;
	tokens?: number;
} {
	const reply = parseReply(ReaderResponse, body, 'reader');
	return {
		title: orUndefined(reply.data.title),
		url: orUndefined(reply.data.url),
		content: reply.data.content,
		tokens: orUndefined(reply.meta?.usage?.tokens),
	};
}

export type SearchHit = {
	title?: string;
	url?: string;
	description?: string;
	date?: string;
	content?: string;
};

/** The hits, and the tokens Jina billed for the whole search. */
// `unknown` because the reply is unchecked JSON until parseReply accepts it.
export function projectSearch(body: unknown): {
	results: SearchHit[];
	tokens?: number;
} {
	const reply = parseReply(SearchResponse, body, 'search');
	return {
		results: reply.data.map((hit) => ({
			title: orUndefined(hit.title),
			url: orUndefined(hit.url),
			description: orUndefined(hit.description),
			date: orUndefined(hit.date),
			// A no-content search sends `content: ""`; leave it out.
			content: hit.content || undefined,
		})),
		tokens: orUndefined(reply.meta?.usage?.tokens),
	};
}

/** The vector, and the tokens Jina counted. */
// `unknown` because the reply is unchecked JSON until parseReply accepts it.
export function projectEmbeddings(body: unknown): {
	model?: string;
	tokens?: number;
	embeddings: number[][];
} {
	const reply = parseReply(EmbeddingsResponse, body, 'embeddings');
	// One input string, so one vector; anything else doesn't line up with it.
	if (reply.data.length !== 1) {
		throw new Error(
			`jina: embeddings returned ${reply.data.length} vectors for 1 input`,
		);
	}
	return {
		model: orUndefined(reply.model),
		tokens: orUndefined(reply.usage?.total_tokens),
		embeddings: reply.data.map((row) => row.embedding),
	};
}

/** Each document's index and score, and the tokens Jina counted. The documents are dropped. */
// `unknown` because the reply is unchecked JSON until parseReply accepts it.
export function projectRerank(body: unknown): {
	tokens?: number;
	results: { index: number; score: number }[];
} {
	const reply = parseReply(RerankResponse, body, 'rerank');
	return {
		tokens: orUndefined(reply.usage?.total_tokens),
		results: reply.results.map((row) => ({
			index: row.index,
			score: row.relevance_score,
		})),
	};
}

// `unknown` because the reply is unchecked JSON until parseReply accepts it.
export function projectModels(body: unknown): { models: { id: string }[] } {
	const reply = parseReply(ModelsResponse, body, 'models');
	return { models: reply.data.map((row) => ({ id: row.id })) };
}

// `unknown` because the reply is unchecked JSON until parseReply accepts it.
export function projectModel(body: unknown): { id: string } {
	return { id: parseReply(Model, body, 'model').id };
}
