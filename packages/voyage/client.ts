import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { z } from 'zod';

/** Voyage embeddings and rerank. https://docs.voyageai.com */
export const VOYAGE_BASE = 'https://api.voyageai.com';

// A 429 that reports a spent allowance (a monthly limit, an exhausted
// balance) won't clear on retry.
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

export async function voyageRequest<T>(
	path: string,
	key: string,
	// `unknown` because each endpoint sends its own validated input shape.
	body: Record<string, unknown>,
): Promise<T> {
	const token = key.trim();
	if (!token) throw new AuthMissingError('voyage', 'api_key');
	// A control character makes the Headers constructor throw a TypeError that
	// quotes the whole header, key included.
	if (/[\u0000-\u001f\u007f]/.test(token)) {
		throw new Error('voyage: the API key contains a control character');
	}
	const config: OpenAPIConfig = {
		BASE: VOYAGE_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${token}`,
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
			rateLimitConfig: RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) throw withoutRequestData(error, token);
		throw error;
	}
}

/**
 * Voyage's error body is `{ detail }`. The message says what to fix, so it is kept,
 * with the key scrubbed and the length capped; the rest of the body is dropped.
 */
// `unknown` because an error body is whatever JSON (or text) the provider sent.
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
			? `Voyage HTTP ${error.status}: ${detail}`
			: `Voyage HTTP ${error.status}`,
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

// Voyage's documented responses, read before the echoed input is dropped. A
// reply that doesn't match is an error, never an empty success (R8).
const Usage = z.object({ total_tokens: z.number().nullish() }).nullish();

const EmbedResponse = z.object({
	model: z.string().nullish(),
	data: z.array(
		z.object({ embedding: z.array(z.number()), index: z.number().int() }),
	),
	usage: Usage,
});

const RerankResponse = z.object({
	model: z.string().nullish(),
	data: z.array(
		z.object({ index: z.number().int(), relevance_score: z.number() }),
	),
	usage: Usage,
});

// `unknown` because the reply is unchecked JSON until the schema accepts it.
function parseReply<S extends z.ZodType>(
	schema: S,
	body: unknown,
	what: string,
): z.output<S> {
	const parsed = schema.safeParse(body);
	if (!parsed.success) {
		// The issues are left out: they can quote values from the reply.
		throw new Error(`voyage: unexpected ${what} response from Voyage`);
	}
	return parsed.data;
}

/** The vector, and the tokens Voyage counted. The echoed input is dropped. */
// `unknown` because the reply is unchecked JSON until parseReply accepts it.
export function projectEmbed(body: unknown): {
	model?: string;
	tokens?: number;
	embeddings: number[][];
} {
	const reply = parseReply(EmbedResponse, body, 'embed');
	// One input string, so one vector; anything else doesn't line up with it.
	if (reply.data.length !== 1) {
		throw new Error(
			`voyage: embed returned ${reply.data.length} vectors for 1 input`,
		);
	}
	return {
		model: reply.model ?? undefined,
		tokens: reply.usage?.total_tokens ?? undefined,
		embeddings: reply.data.map((row) => row.embedding),
	};
}

/** Each document's index and score, and the tokens Voyage counted. The documents are dropped. */
// `unknown` because the reply is unchecked JSON until parseReply accepts it.
export function projectRerank(body: unknown): {
	model?: string;
	tokens?: number;
	results: { index: number; score: number }[];
} {
	const reply = parseReply(RerankResponse, body, 'rerank');
	return {
		model: reply.model ?? undefined,
		tokens: reply.usage?.total_tokens ?? undefined,
		results: reply.data.map((row) => ({
			index: row.index,
			score: row.relevance_score,
		})),
	};
}
