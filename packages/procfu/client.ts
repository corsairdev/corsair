import type { OpenAPIConfig, RateLimitConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const base = 'https://procfu.com/exe';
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

export function procfuKey(value: string): string {
	const key = value.trim();
	if (!/^[A-Za-z0-9+/=_-]{8,200}$/.test(key))
		throw new Error('ProcFu key is invalid');
	return key;
}

export function procfuText(value: unknown, max = 80): string {
	return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export async function procfuCall(args: {
	key: string;
	script: string;
	fields: Record<string, string>;
}): Promise<unknown> {
	const key = procfuKey(args.key);
	const body = new URLSearchParams(args.fields).toString();
	const config: OpenAPIConfig = {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Basic ${key}`,
		},
	};
	try {
		return await request(
			config,
			{
				method: 'POST',
				url: `/${args.script}`,
				body,
				mediaType: 'application/x-www-form-urlencoded',
			},
			{ rateLimitConfig: rateLimit },
		);
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;
		const url = error.url.split(key).join('[redacted]');
		throw new ApiError(
			{ method: 'POST', url: '' },
			{
				ok: false,
				url,
				status: error.status,
				statusText: error.statusText,
				body: undefined,
			},
			`ProcFu HTTP ${error.status}`,
		);
	}
}

export function procfuValues(value: unknown): string[] {
	const rows = Array.isArray(value) ? value.slice(0, 5) : [];
	return rows.flatMap((item) => {
		if (typeof item === 'string' || typeof item === 'number') {
			const text = String(item).trim().slice(0, 40);
			return text ? [text] : [];
		}
		return [];
	});
}
