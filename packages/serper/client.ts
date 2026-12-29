import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/** Serper Google search API. https://serper.dev */
export const SERPER_BASE = 'https://google.serper.dev';

// A 429 that reports a spent allowance (no credits left) won't clear on retry.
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

export async function serperRequest<T>(
	path: string,
	key: string,
	// `unknown` because each search sends its own validated input.
	body: Record<string, unknown>,
): Promise<T> {
	const token = key.trim();
	if (!token) throw new AuthMissingError('serper', 'api_key');
	// A control character makes the Headers constructor throw a TypeError that
	// quotes the whole header, key included.
	if (/[\u0000-\u001f\u007f]/.test(token)) {
		throw new Error('serper: the API key contains a control character');
	}
	const config: OpenAPIConfig = {
		BASE: SERPER_BASE,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: { Accept: 'application/json', 'X-API-KEY': token },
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
 * Serper's error body is `{ message, statusCode }`. The message says what
 * went wrong ("Not enough credits"), so it is kept, with the key scrubbed and the
 * length capped; the rest of the body is dropped.
 */
// `unknown` because an error body is whatever JSON (or text) Serper sent.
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
			? `Serper HTTP ${error.status}: ${detail}`
			: `Serper HTTP ${error.status}`,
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

/**
 * One result row, the same shape for every search type. Each type fills the
 * fields it has: shopping a price, places an address and rating, news a date,
 * images an `imageUrl` beside the page `link`, scholar `year` and `citedBy`.
 */
export type Hit = {
	title?: string;
	link?: string;
	snippet?: string;
	position?: number;
	date?: string;
	source?: string;
	imageUrl?: string;
	price?: string;
	rating?: number;
	ratingCount?: number;
	address?: string;
	category?: string;
	phoneNumber?: string;
	website?: string;
	latitude?: number;
	longitude?: number;
	year?: number;
	citedBy?: number;
	publicationInfo?: string;
	duration?: string;
	channel?: string;
};

/** The list each search type answers with. */
export type SerperList =
	| 'organic'
	| 'images'
	| 'videos'
	| 'places'
	| 'news'
	| 'shopping'
	| 'suggestions';

const STRING_FIELDS = [
	'date',
	'source',
	'imageUrl',
	'price',
	'address',
	'category',
	'phoneNumber',
	'website',
	'publicationInfo',
	'duration',
	'channel',
] as const;
const NUMBER_FIELDS = [
	'position',
	'rating',
	'ratingCount',
	'latitude',
	'longitude',
	'year',
	'citedBy',
] as const;

// `unknown` because a row is unchecked JSON; each field is read by its type.
function row(item: Record<string, unknown>): Hit {
	const hit: Hit = {};
	const text = (value: unknown) =>
		typeof value === 'string' && value ? value : undefined;
	const title = text(item.title) ?? text(item.value);
	if (title) hit.title = title;
	// Places and maps rows carry their destination in `website`.
	const link = text(item.link) ?? text(item.website);
	if (link) hit.link = link;
	const snippet = text(item.snippet) ?? text(item.description);
	if (snippet) hit.snippet = snippet;
	for (const field of STRING_FIELDS) {
		const value = text(item[field]);
		if (value) hit[field] = value;
	}
	for (const field of NUMBER_FIELDS) {
		const value = item[field];
		if (typeof value === 'number' && Number.isFinite(value)) hit[field] = value;
	}
	return hit;
}

// `unknown` because a value is unchecked JSON until it is shown to be an object.
function isRecord(value: unknown): value is Record<string, unknown> {
	return !!value && typeof value === 'object' && !Array.isArray(value);
}

/**
 * The rows of the search type's list, and the credits Serper charged. Every
 * Serper answer echoes `searchParameters`; a body without it, or whose list
 * isn't an array of rows, is an error, not an empty search (R8). A real
 * search with no matches answers with the list empty or left out.
 */
// `unknown` because the reply is unchecked JSON until it is checked here.
export function project(
	body: unknown,
	list: SerperList,
): { credits?: number; results: Hit[] } {
	if (!isRecord(body) || !isRecord(body.searchParameters)) {
		throw new Error('serper: unexpected response from Serper');
	}
	const rows = body[list] ?? [];
	if (!Array.isArray(rows) || !rows.every(isRecord)) {
		throw new Error(`serper: unexpected \`${list}\` list from Serper`);
	}
	const results: Hit[] = [];
	// A web search can lead with a knowledge-graph card.
	if (list === 'organic' && isRecord(body.knowledgeGraph)) {
		const card = row(body.knowledgeGraph);
		if (card.title || card.link) results.push(card);
	}
	for (const item of rows) {
		const hit = row(item);
		if (hit.title || hit.link) results.push(hit);
	}
	const credits = typeof body.credits === 'number' ? body.credits : undefined;
	return credits === undefined ? { results } : { credits, results };
}
