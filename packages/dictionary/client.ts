import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const TRANSPORT_RETRY_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
	isRateLimitError: (status) => status === 429,
};

const WORD = /^[\p{L}\p{N}][\p{L}\p{N}' .-]{0,63}$/u;

export function dictionaryWord(value: string): string {
	const word = value.normalize('NFC').trim().toLowerCase();
	if (!WORD.test(word)) throw new Error('word is invalid');
	return word;
}

export async function dictionaryRequest<T>(args: {
	word: string;
	key: string;
}): Promise<T> {
	if (!args.key.trim() || /[\r\n]/.test(args.key)) {
		throw new AuthMissingError('dictionary', 'api_key');
	}
	const config: OpenAPIConfig = {
		BASE: 'https://www.dictionaryapi.com',
		VERSION: '3',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: { Accept: 'application/json' },
	};
	const options: ApiRequestOptions = {
		method: 'GET',
		url: `/api/v3/references/collegiate/json/${encodeURIComponent(args.word)}`,
		query: { key: args.key },
	};
	try {
		return await request<T>(config, options, {
			rateLimitConfig: TRANSPORT_RETRY_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) throw withoutSecrets(error, args.key);
		throw error;
	}
}

function withoutSecrets(error: ApiError, key: string): ApiError {
	const url = (error.request.url.split('?')[0] ?? '').split(key).join('');
	return new ApiError(
		{ method: error.request.method, url },
		{
			url: '',
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body: undefined,
		},
		`Dictionary API HTTP ${error.status}`,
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
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

function record(value: unknown): Record<string, unknown> | undefined {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

export function projectEntry(body: unknown): {
	entries: { part_of_speech?: string; definitions: string[] }[];
	suggestions: string[];
} {
	// An invalid or unsubscribed key comes back as HTTP 200 text/plain; never
	// turn that (or any other non-array body) into an empty result.
	if (!Array.isArray(body)) {
		throw new Error(
			'Dictionary API returned an unexpected response (check that the key is subscribed to the Collegiate reference)',
		);
	}
	if (body.every((item) => typeof item === 'string')) {
		return {
			entries: [],
			suggestions: body.filter((item) => typeof item === 'string').slice(0, 8),
		};
	}
	return {
		suggestions: [],
		entries: body.flatMap((item) => {
			const row = record(item);
			if (!row) throw new Error('Dictionary API returned a malformed entry');
			if (
				row.shortdef !== undefined &&
				(!Array.isArray(row.shortdef) ||
					!row.shortdef.every((line) => typeof line === 'string'))
			) {
				throw new Error('Dictionary API returned a malformed entry');
			}
			const defs = Array.isArray(row.shortdef) ? row.shortdef.slice(0, 5) : [];
			return [
				{
					...(typeof row.fl === 'string' ? { part_of_speech: row.fl } : {}),
					definitions: defs,
				},
			];
		}),
	};
}
