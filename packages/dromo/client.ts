import type { OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const base = 'https://app.dromo.io/api/v1';
const noDek = /no dek found/i;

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
	if (!/^[\x21-\x7e]{8,500}$/.test(key))
		throw new Error('Dromo key is invalid');
	return key;
}

export async function dromoCall(args: {
	key: string;
	method: 'GET' | 'POST' | 'PUT' | 'DELETE';
	url: string;
	query?: Record<string, number>;
	body?: Record<string, unknown>;
}) {
	const key = dromoKey(args.key);
	const config: OpenAPIConfig = {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			'Content-Type': 'application/json',
			'X-Dromo-License-Key': key,
		},
	};
	try {
		return await request<unknown>(config, {
			method: args.method,
			url: args.url,
			...(args.query ? { query: args.query } : {}),
			...(args.body ? { body: args.body, mediaType: 'application/json' } : {}),
		});
	} catch (error) {
		if (!(error instanceof ApiError)) throw new Error('Dromo request failed');
		throw new ApiError(
			{ method: args.method, url: '' },
			{
				ok: false,
				url: base,
				status: error.status,
				statusText: '',
				body: undefined,
			},
			`Dromo HTTP ${error.status}`,
			{ retryAfter: error.retryAfter },
		);
	}
}

export async function dromoUpload(args: {
	key: string;
	url: string;
	bytes: Uint8Array;
}) {
	dromoKey(args.key);
	const target = new URL(args.url);
	if (target.protocol !== 'https:') throw new Error('Invalid Dromo upload URL');
	const response = await fetch(target, {
		method: 'PUT',
		body: args.bytes,
	});
	if (!response.ok) throw new Error(`Dromo HTTP ${response.status}`);
}
