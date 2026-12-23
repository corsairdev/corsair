import type { OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const base = 'https://api.helpdesk.com';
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

export function helpdeskKey(value: string): string {
	const key = value.trim();
	if (!/^[A-Za-z0-9._:+/=-]{8,500}$/.test(key))
		throw new Error('HelpDesk key is invalid');
	return key;
}

/** accountId:token is encoded once. A key without ":" is already the Basic secret. */
export function helpdeskAuthorization(key: string): string {
	const secret = key.includes(':')
		? Buffer.from(key, 'utf8').toString('base64')
		: key;
	return `Basic ${secret}`;
}

/**
 * Returns the provider reply as unknown on purpose: every endpoint parses it
 * with its own zod output schema, which is where the real type comes from.
 */
export async function helpdeskCall(args: {
	key: string;
	method: 'GET';
	url: string;
	query?: Record<string, string>;
}): Promise<unknown> {
	const key = helpdeskKey(args.key);
	const config: OpenAPIConfig = {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			Authorization: helpdeskAuthorization(key),
		},
	};
	try {
		return await request(config, {
			method: args.method,
			url: args.url,
			...(args.query ? { query: args.query } : {}),
		});
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;
		throw new ApiError(
			{ method: args.method, url: '' },
			{
				ok: false,
				url: base + args.url,
				status: error.status,
				statusText: '',
				body: undefined,
			},
			`HelpDesk HTTP ${error.status}`,
			error,
		);
	}
}
