import type { OpenAPIConfig, RateLimitConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const base = 'https://api.lmnt.com';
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

export function lmntKey(value: string): string {
	const key = value.trim();
	if (!/^[A-Za-z0-9_-]{8,200}$/.test(key))
		throw new Error('LMNT key is invalid');
	return key;
}

export async function lmntCall(args: {
	key: string;
	method: 'GET' | 'POST' | 'PUT' | 'DELETE';
	url: string;
	body?: Record<string, unknown>;
	formData?: Record<string, unknown>;
	binary?: boolean;
}): Promise<unknown> {
	const key = lmntKey(args.key);
	const config: OpenAPIConfig = {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: args.binary ? 'application/octet-stream' : 'application/json',
			'X-API-Key': key,
		},
	};
	try {
		return await request(
			config,
			{
				method: args.method,
				url: args.url,
				...(args.body
					? { body: args.body, mediaType: 'application/json' }
					: {}),
				...(args.formData ? { formData: args.formData } : {}),
				...(args.binary ? { responseType: 'binary' as const } : {}),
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
			`LMNT HTTP ${error.status}`,
		);
	}
}

export function voiceRow(
	value: unknown,
): { id: string; name: string; state: string } | undefined {
	if (!value || typeof value !== 'object' || Array.isArray(value))
		return undefined;
	const row = value as Record<string, unknown>;
	const nested =
		row.voice && typeof row.voice === 'object'
			? (row.voice as Record<string, unknown>)
			: row;
	const id = typeof nested.id === 'string' ? nested.id.trim() : '';
	const name =
		typeof nested.name === 'string' ? nested.name.trim().slice(0, 80) : '';
	const state =
		typeof nested.state === 'string' ? nested.state.trim().slice(0, 40) : '';
	if (!id) return undefined;
	return { id, name, state };
}
