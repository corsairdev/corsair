import type { OpenAPIConfig, RateLimitConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const base = 'https://www.planyo.com';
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

export function planyoKey(value: string): string {
	const key = value.trim();
	if (!/^[A-Za-z0-9._-]{8,200}$/.test(key))
		throw new Error('Planyo key is invalid');
	return key;
}

function record(value: unknown): Record<string, unknown> {
	return value && typeof value === 'object'
		? (value as Record<string, unknown>)
		: {};
}

function fail(key: string, status: number, message: string): never {
	throw new ApiError(
		{ method: 'GET', url: '' },
		{
			ok: false,
			url: `${base}/rest/`.split(key).join('[redacted]'),
			status,
			statusText: '',
			body: undefined,
		},
		message,
	);
}

export async function planyoCall(args: {
	key: string;
	query: Record<string, string>;
}): Promise<unknown> {
	const key = planyoKey(args.key);
	const config: OpenAPIConfig = {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: { Accept: 'application/json' },
	};
	let body: unknown;
	try {
		body = await request(
			config,
			{
				method: 'GET',
				url: '/rest/',
				query: { ...args.query, api_key: key },
			},
			{ rateLimitConfig: rateLimit },
		);
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;
		fail(key, error.status, `Planyo HTTP ${error.status}`);
	}
	const root = record(body);
	const code = root.response_code;
	if (code !== 0) {
		const status = code === 1 ? 401 : code === 5 ? 429 : 400;
		fail(key, status, `Planyo API ${String(code)}`);
	}
	return root.data;
}
