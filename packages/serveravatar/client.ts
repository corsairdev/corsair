import type { OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const base = 'https://api.serveravatar.com';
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

export function serveravatarKey(value: string): string {
	const key = value.trim();
	if (!/^[A-Za-z0-9._~+/-]{8,500}$/.test(key))
		throw new Error('ServerAvatar key is invalid');
	return key;
}

export async function serveravatarCall(args: {
	key: string;
	method: 'GET' | 'POST';
	url: string;
	query?: Record<string, string>;
	body?: { ids: number[] };
}) {
	const key = serveravatarKey(args.key);
	const config: OpenAPIConfig = {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			'Content-Type': 'application/json',
			Authorization: key,
		},
	};
	try {
		// No endpoint can trust raw JSON until its response schema validates it.
		return await request<unknown>(config, {
			method: args.method,
			url: args.url,
			...(args.query ? { query: args.query } : {}),
			...(args.body ? { body: args.body, mediaType: 'application/json' } : {}),
		});
	} catch (error) {
		if (!(error instanceof ApiError))
			throw new Error('ServerAvatar request failed');
		throw new ApiError(
			{ method: args.method, url: '' },
			{
				ok: false,
				url: base,
				status: error.status,
				statusText: '',
				body: undefined,
			},
			`ServerAvatar HTTP ${error.status}`,
			{ retryAfter: error.retryAfter },
		);
	}
}
