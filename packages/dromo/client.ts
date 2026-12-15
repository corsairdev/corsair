import type { OpenAPIConfig, RateLimitConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const base = 'https://app.dromo.io/api/v1';
const noDek = /no dek found/i;
const uploadHost =
	/^dromo-headless-imports-[a-z0-9-]+\.s3\.[a-z0-9-]+\.amazonaws\.com$/;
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

export function dromoKey(value: string): string {
	const key = value.trim();
	if (!/^[A-Za-z0-9._-]{8,200}$/.test(key))
		throw new Error('Dromo key is invalid');
	return key;
}

export async function dromoCall(args: {
	key: string;
	method: 'GET' | 'POST' | 'PUT' | 'DELETE';
	url: string;
	query?: Record<string, string>;
	body?: Record<string, unknown>;
}): Promise<unknown> {
	const key = dromoKey(args.key);
	const config: OpenAPIConfig = {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			'X-Dromo-License-Key': key,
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
			`Dromo HTTP ${error.status}`,
		);
	}
}

export function dromoUploadTarget(value: unknown): string {
	if (typeof value !== 'string') throw new Error('Dromo upload URL is invalid');
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		throw new Error('Dromo upload URL is invalid');
	}
	if (url.protocol !== 'https:' || !uploadHost.test(url.hostname))
		throw new Error('Dromo upload URL is invalid');
	return url.toString();
}

export function fileBytes(value: string): Buffer {
	const text = value.replace(/\s/g, '');
	if (
		text.length < 4 ||
		text.length > 2_800_000 ||
		text.length % 4 !== 0 ||
		!/^[A-Za-z0-9+/]+={0,2}$/.test(text)
	)
		throw new Error('file is invalid');
	const bytes = Buffer.from(text, 'base64');
	if (bytes.length < 1 || bytes.length > 2_000_000)
		throw new Error('file is invalid');
	return bytes;
}
