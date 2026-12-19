import { ApiError } from 'corsair/http';

function retryDelay(value: string | null) {
	if (!value) return undefined;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isSafeInteger(ms) ? Math.max(ms, 0) : undefined;
}

async function read(url: URL, init: RequestInit = {}): Promise<unknown> {
	const base = url.origin,
		method = init.method === 'POST' ? 'POST' : 'GET';
	let res: Response;
	try {
		res = await fetch(url.toString(), {
			...init,
			method,
			headers: {
				Accept: 'application/json',
				'User-Agent': 'Corsair-Openverse/0.1 (https://corsair.dev)',
				...init.headers,
			},
			signal: AbortSignal.timeout(20000),
			redirect: 'manual',
			credentials: 'omit',
		});
	} catch {
		throw new Error('Could not reach Openverse');
	}
	const status = res.status;
	if (!res.ok) {
		void res.body?.cancel().catch(() => {});
		throw new ApiError(
			{ url: base, method },
			{
				url: base,
				status,
				statusText: 'Request failed',
				ok: false,
				body: undefined,
			},
			'Openverse returned HTTP ' + status,
			{ retryAfter: retryDelay(res.headers.get('retry-after')) },
		);
	}
	const reader = res.body?.getReader();
	if (!reader) throw new Error('Missing Openverse response');
	const chunks: Uint8Array[] = [];
	let length = 0;
	try {
		while (true) {
			const { value, done } = await reader.read();
			if (done) break;
			length += value.byteLength;
			if (length > 8 * 1024 * 1024) {
				await reader.cancel();
				throw new Error('Size limit');
			}
			chunks.push(value);
		}
		return JSON.parse(Buffer.concat(chunks).toString('utf8')) as unknown;
	} catch {
		throw new Error('Invalid or oversized Openverse response');
	}
}

import { AuthMissingError } from 'corsair/core';

import { z } from 'zod';

const base = 'https://api.openverse.org/v1/';
const grant = z.object({
	access_token: z.string().regex(/^[!-~]+$/),
	expires_in: z.number().positive(),
	token_type: z.string().regex(/^Bearer$/i),
});
// Bound to the plugin instance. Reuse only an exact credential pair and
// leave 30 seconds for clock skew. A rotation never reuses the old token.
export function tokenSource() {
	let last:
		| { clientId: string; secret: string; expiry: number; value: string }
		| undefined;
	return async (clientId: string, secret: string) => {
		if (
			last &&
			last.clientId === clientId &&
			last.secret === secret &&
			last.expiry > Date.now()
		)
			return last.value;
		const start = Date.now();
		const data = await read(new URL(base + 'auth_tokens/token/'), {
			method: 'POST',
			body: new URLSearchParams({
				client_id: clientId,
				client_secret: secret,
				grant_type: 'client_credentials',
			}),
		});
		const response = grant.safeParse(data);
		if (!response.success) throw new Error('Invalid Openverse grant response');
		const { access_token: value, expires_in } = response.data;
		last = {
			clientId,
			secret,
			value,
			expiry: start + (expires_in - 30) * 1000,
		};
		return value;
	};
}
export async function request(
	key: string,
	path: string,
	params: Record<string, string | number | boolean | undefined> = {},
) {
	if (path === 'rate_limit/' && !key)
		throw new AuthMissingError('openverse', 'api_key');
	const url = new URL(base + path);
	for (const [k, v] of Object.entries(params))
		if (v !== undefined) url.searchParams.set(k, String(v));
	return read(url, { headers: key ? { Authorization: 'Bearer ' + key } : {} });
}

export async function report(
	key: string,
	medium: 'images' | 'audio',
	payload: { id: string; reason: string; description: string },
) {
	if (!key) throw new AuthMissingError('openverse', 'api_key');
	const { id, reason, description } = payload;
	const result = await read(new URL(base + medium + '/' + id + '/report/'), {
		method: 'POST',
		headers: {
			Authorization: 'Bearer ' + key,
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({ identifier: id, reason, description }),
	});
	if (
		!result ||
		typeof result !== 'object' ||
		!('identifier' in result) ||
		result.identifier !== id
	)
		throw new Error('Unexpected Openverse report acknowledgement');
	return result;
}
