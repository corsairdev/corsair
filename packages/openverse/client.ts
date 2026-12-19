import type { KeyObject } from 'node:crypto';
import { createSecretKey } from 'node:crypto';
import { ApiError } from 'corsair/http';

function retryDelay(value: string | null) {
	if (!value) return undefined;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isSafeInteger(ms) ? Math.max(ms, 0) : undefined;
}

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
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
		// Keep the decoded value untrusted until its schema succeeds.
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
// Cache per tenant and registered client. An in-flight grant can only be
// shared with the same secret. Rotation replaces the entry immediately.
export function tokenSource() {
	type Entry = {
		secret: KeyObject;
		task: Promise<z.infer<typeof grant>>;
		expiresAt: number;
	};
	const grants = new Map<string, Entry>();
	async function exchange(clientId: string, secret: string) {
		const data = await read(new URL(base + 'auth_tokens/token/'), {
			method: 'POST',
			body: new URLSearchParams({
				client_id: clientId,
				client_secret: secret,
				grant_type: 'client_credentials',
			}),
		});
		const result = grant.safeParse(data);
		if (!result.success) throw new Error('Invalid Openverse grant response');
		return result.data;
	}
	return async (tenantId: string, clientId: string, secret: string) => {
		const id = JSON.stringify([tenantId, clientId]);
		const credential = createSecretKey(Buffer.from(secret));
		const active = grants.get(id);
		const now = Date.now();
		if (active && active.expiresAt > now && active.secret.equals(credential))
			return (await active.task).access_token;
		const entry: Entry = {
			secret: credential,
			task: exchange(clientId, secret),
			expiresAt: Infinity,
		};
		grants.set(id, entry);
		const discard = () => {
			if (grants.get(id) === entry) grants.delete(id);
		};
		try {
			const token = await entry.task;
			// Leave a safety margin for transit and never hold a grant beyond one day.
			entry.expiresAt =
				now + Math.min(token.expires_in * 1000, 86400000) - 30000;
			const delay = entry.expiresAt - Date.now();
			if (delay > 0) setTimeout(discard, delay).unref();
			else discard();
			return token.access_token;
		} catch (error) {
			discard();
			throw error;
		}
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
