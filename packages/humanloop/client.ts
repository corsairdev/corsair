import type { OpenAPIConfig, RateLimitConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const base = 'https://api.humanloop.com/v4';
const noDek = /no dek found/i;
const rateLimit: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

export async function tryGetStoredKey(
	getter: (() => Promise<string | null | undefined>) | undefined,
): Promise<string | undefined> {
	if (!getter) return undefined;
	try {
		const value = await getter();
		return value?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && noDek.test(error.message)) return undefined;
		throw error;
	}
}

export function humanloopKey(value: string): string {
	const key = value.trim();
	if (!/^[A-Za-z0-9._-]{8,200}$/.test(key))
		throw new Error('Humanloop key is invalid');
	return key;
}

export async function humanloopCall(args: {
	key: string;
	method: 'GET' | 'POST' | 'DELETE';
	url: string;
	query?: Record<string, string>;
	body?: Record<string, unknown>;
}): Promise<unknown> {
	const key = humanloopKey(args.key);
	const config: OpenAPIConfig = {
		BASE: base,
		VERSION: '4',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			'X-API-KEY': key,
		},
	};
	try {
		return await request(
			config,
			{
				method: args.method,
				url: args.url,
				...(args.query ? { query: args.query } : {}),
				...(args.body
					? { body: args.body, mediaType: 'application/json' }
					: {}),
			},
			{ rateLimitConfig: rateLimit },
		);
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;
		throw new ApiError(
			{ method: args.method, url: '' },
			{
				ok: false,
				url: error.url.split(key).join('[redacted]'),
				status: error.status,
				statusText: error.statusText,
				body: undefined,
			},
			`Humanloop HTTP ${error.status}`,
		);
	}
}
