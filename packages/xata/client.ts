import type { OpenAPIConfig, RateLimitConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const base = 'https://api.xata.tech';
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

export function xataKey(value: string): string {
	const key = value.trim();
	if (!/^[A-Za-z0-9._-]{8,200}$/.test(key))
		throw new Error('Xata key is invalid');
	return key;
}

export async function xataCall(args: {
	key: string;
	method: 'GET' | 'PUT';
	url: string;
	query?: Record<string, string>;
	body?: Record<string, unknown>;
}): Promise<unknown> {
	const key = xataKey(args.key);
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
		const url = error.url.split(key).join('[redacted]');
		throw new ApiError(
			{ method: args.method, url: '' },
			{
				ok: false,
				url,
				status: error.status,
				statusText: error.statusText,
				body: undefined,
			},
			`Xata HTTP ${error.status}`,
		);
	}
}

export function textList(body: unknown, key: string): string[] {
	const row =
		body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
	const items = Array.isArray(row[key]) ? row[key] : [];
	return items
		.flatMap((item) => {
			if (typeof item === 'string') return [item.slice(0, 80)];
			if (!item || typeof item !== 'object') return [];
			const record = item as Record<string, unknown>;
			const value = record.id ?? record.name;
			return typeof value === 'string' && value.trim()
				? [value.trim().slice(0, 80)]
				: [];
		})
		.slice(0, 50);
}
