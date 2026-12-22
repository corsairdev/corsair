import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { z } from 'zod';

/** Cohere v2 API. https://docs.cohere.com/v2/reference/about */
export const COHERE_BASE = 'https://api.cohere.com';

// A 429 that reports a spent allowance (a trial key's monthly call limit, an
// exhausted balance) won't clear on retry.
const ALLOWANCE_WINDOW =
	/(?:\/\s*|\bper\s+)(?:day|month)\b|\b(?:daily|monthly) (?:\w+ )?(?:limit|quota|allowance)\b/i;
const SPENT_BALANCE =
	/\b(?:insufficient|not enough|exhausted|depleted) (?:credits?|balance)\b|\b(?:credits?|balance) (?:exhausted|depleted)\b/i;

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
	if (!(error instanceof ApiError) || error.status !== 429) return false;
	const message = providerMessage(error.body) ?? '';
	return ALLOWANCE_WINDOW.test(message) || SPENT_BALANCE.test(message);
}

export async function cohereRequest<T>(
	path: string,
	key: string,
	// `unknown` because each endpoint sends its own validated input shape.
	body: Record<string, unknown>,
): Promise<T> {
	const token = key.trim();
	if (!token) throw new AuthMissingError('cohere', 'api_key');
	// A control character makes the Headers constructor throw a TypeError that
	// quotes the whole header, key included.
	if (/[\u0000-\u001f\u007f]/.test(token)) {
		throw new Error('cohere: the API key contains a control character');
	}
	const config: OpenAPIConfig = {
		BASE: COHERE_BASE,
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
 * Cohere's error body is `{ id, message }`. The message says what to fix
 * ("model 'x' not found ..."), so it is kept, with the key scrubbed and the
 * length capped; the rest of the body is dropped.
 */
// `unknown` because an error body is whatever JSON (or text) Cohere sent.
export function providerMessage(body: unknown): string | undefined {
	if (typeof body === 'string') return body.trim() || undefined;
	if (!body || typeof body !== 'object') return undefined;
	const message = (body as { message?: unknown }).message;
	return typeof message === 'string' && message.trim() ? message : undefined;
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
			? `Cohere HTTP ${error.status}: ${detail}`
			: `Cohere HTTP ${error.status}`,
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

// Cohere's documented responses, read before the echoed input is dropped. A
// reply that doesn't match is an error, never an empty success (R8).
const BilledUnits = z
	.object({
		input_tokens: z.number().nullish(),
		search_units: z.number().nullish(),
	})
	.nullish();

const EmbedResponse = z.object({
	id: z.string().nullish(),
	embeddings: z.object({ float: z.array(z.array(z.number())) }),
	meta: z.object({ billed_units: BilledUnits }).nullish(),
});

const RerankResponse = z.object({
	id: z.string().nullish(),
	results: z.array(
		z.object({ index: z.number().int(), relevance_score: z.number() }),
	),
	meta: z.object({ billed_units: BilledUnits }).nullish(),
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
		throw new Error(`cohere: unexpected ${what} response from Cohere`);
	}
	return parsed.data;
}

/** The vectors, in input order, and the tokens Cohere billed. The echoed texts are dropped. */
// `unknown` because the reply is unchecked JSON until parseReply accepts it.
export function projectEmbed(
	body: unknown,
	expected: number,
): {
	id?: string;
	tokens?: number;
	embeddings: number[][];
} {
	const reply = parseReply(EmbedResponse, body, 'embed');
	// One vector per input text, or the vectors no longer line up with the texts.
	if (reply.embeddings.float.length !== expected) {
		throw new Error(
			`cohere: embed returned ${reply.embeddings.float.length} vectors for ${expected} texts`,
		);
	}
	return {
		id: reply.id ?? undefined,
		tokens: reply.meta?.billed_units?.input_tokens ?? undefined,
		embeddings: reply.embeddings.float,
	};
}

/**
 * Each document's index and score. Cohere bills rerank in search units (one
 * query with up to 100 documents), not tokens, so that is what `search_units`
 * carries. The echoed documents are dropped.
 */
// `unknown` because the reply is unchecked JSON until parseReply accepts it.
export function projectRerank(body: unknown): {
	id?: string;
	search_units?: number;
	results: { index: number; score: number }[];
} {
	const reply = parseReply(RerankResponse, body, 'rerank');
	return {
		id: reply.id ?? undefined,
		search_units: reply.meta?.billed_units?.search_units ?? undefined,
		results: reply.results.map((row) => ({
			index: row.index,
			score: row.relevance_score,
		})),
	};
}
