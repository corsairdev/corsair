import type { OpenAPIConfig, RateLimitConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const base = 'https://api.breeze.pm';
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

export function breezeKey(value: string): string {
	const key = value.trim();
	if (!/^[A-Za-z0-9_-]{8,80}$/.test(key))
		throw new Error('Breeze key is invalid');
	return key;
}

export function breezeId(value: string): string {
	const id = value.trim();
	if (!/^[1-9]\d{0,11}$/.test(id)) throw new Error('id is invalid');
	return id;
}

export function breezeName(value: string): string {
	const name = value.trim();
	if (!/^[\p{L}\p{N} .,'-]{1,120}$/u.test(name))
		throw new Error('name is invalid');
	return name;
}

export function breezeEmail(value: string): string {
	const email = value.trim();
	if (!/^[^\s@]{1,80}@[^\s@]{1,80}$/.test(email))
		throw new Error('email is invalid');
	return email;
}

function config(): OpenAPIConfig {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: { Accept: 'application/json' },
	};
}

export async function breezeCall(args: {
	key: string;
	method: 'GET' | 'POST' | 'PUT' | 'DELETE';
	path: string;
	body?: unknown;
	query?: Record<string, string>;
}): Promise<unknown> {
	const key = breezeKey(args.key);
	try {
		return await request(
			config(),
			{
				method: args.method,
				url: args.path,
				query: { api_token: key, ...args.query },
				...(args.body === undefined
					? {}
					: { body: args.body, mediaType: 'application/json' }),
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
			`Breeze HTTP ${error.status}`,
		);
	}
}

export function breezeRecord(
	value: unknown,
): Record<string, unknown> | undefined {
	if (!value || typeof value !== 'object' || Array.isArray(value))
		return undefined;
	return value as Record<string, unknown>;
}

export function breezeRows(value: unknown): unknown[] {
	return Array.isArray(value) ? value.slice(0, 20) : [];
}

export function breezeText(value: unknown, max = 80): string {
	return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export function breezeNumber(value: unknown): number {
	return typeof value === 'number' && Number.isFinite(value) ? value : 0;
}
