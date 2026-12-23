import type { OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { z } from 'zod';

const base = 'https://www.planyo.com';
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

export function planyoKey(value: string): string {
	const key = value.trim();
	if (!/^[A-Za-z0-9._-]{8,200}$/.test(key))
		throw new Error('Planyo key is invalid');
	return key;
}

// The method-specific schema validates data after checking the response code.
const envelope = z.object({
	response_code: z.number().int(),
	data: z.unknown().optional(),
});

function fail(status: number, message: string, retryAfter?: number): never {
	throw new ApiError(
		{ method: 'POST', url: '' },
		{
			ok: false,
			url: base + '/rest/',
			status,
			statusText: '',
			body: undefined,
		},
		message,
		{ retryAfter },
	);
}

export async function planyoCall(args: {
	key: string;
	query: Record<string, string>;
}) {
	const key = planyoKey(args.key);
	const config: OpenAPIConfig = {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: { Accept: 'application/json' },
	};
	// Untrusted HTTP JSON is validated by the envelope schema below.
	let body: unknown;
	try {
		body = await request(config, {
			method: 'POST',
			url: '/rest/',
			mediaType: 'application/x-www-form-urlencoded',
			body: new URLSearchParams({ ...args.query, api_key: key }).toString(),
		});
	} catch (error) {
		if (!(error instanceof ApiError)) throw new Error('Planyo request failed');
		fail(error.status, `Planyo HTTP ${error.status}`, error.retryAfter);
	}
	const root = envelope.safeParse(body);
	if (!root.success) throw new Error('Invalid Planyo response');
	const code = root.data.response_code;
	// Code 5 can mean an exhausted daily quota. Do not replay it.
	if (code !== 0)
		fail(code === 1 ? 401 : code === 5 ? 429 : 400, `Planyo API ${code}`);
	return root.data.data;
}
