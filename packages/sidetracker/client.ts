import type { OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const base = 'https://app.sidetracker.io';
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

export function sidetrackerKey(value: string): string {
	const key = value.trim();
	if (!/^[A-Za-z0-9._~+/-]{8,500}$/.test(key))
		throw new Error('Sidetracker key is invalid');
	return key;
}

export async function sidetrackerCall(args: {
	key: string;
	method: 'GET' | 'POST';
	url: string;
	query?: Record<string, string>;
}) {
	const key = sidetrackerKey(args.key);
	const config: OpenAPIConfig = {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Token ${key}`,
		},
	};
	try {
		return await request<unknown>(config, {
			method: args.method,
			url: args.url,
			...(args.query ? { query: args.query } : {}),
		});
	} catch (error) {
		if (!(error instanceof ApiError))
			throw new Error('Sidetracker request failed');
		throw new ApiError(
			{ method: args.method, url: '' },
			{
				ok: false,
				url: base,
				status: error.status,
				statusText: '',
				body: undefined,
			},
			`Sidetracker HTTP ${error.status}`,
			{ retryAfter: error.retryAfter },
		);
	}
}
