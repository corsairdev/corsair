import type { KeyObject } from 'node:crypto';
import { createSecretKey } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import type { FileOutput } from 'corsair/http';
import { ApiError, toFileOutput } from 'corsair/http';
import { z } from 'zod';

function retryDelay(value: string | null) {
	if (!value) return undefined;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isSafeInteger(ms) ? Math.max(ms, 0) : undefined;
}

async function send(
	url: URL,
	init: RequestInit,
	maxBytes: number,
): Promise<{ bytes: Buffer; contentType: string | null }> {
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
			if (length > maxBytes) {
				await reader.cancel();
				throw new Error('Size limit');
			}
			chunks.push(value);
		}
	} catch {
		throw new Error('Invalid or oversized Openverse response');
	}
	return {
		bytes: Buffer.concat(chunks),
		contentType: res.headers.get('content-type'),
	};
}

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
async function read(url: URL, init: RequestInit = {}): Promise<unknown> {
	const { bytes } = await send(url, init, 8 * 1024 * 1024);
	try {
		return JSON.parse(bytes.toString('utf8')) as unknown;
	} catch {
		throw new Error('Invalid or oversized Openverse response');
	}
}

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

const managedCredential = z.object({
	clientId: z.string().min(1),
	clientSecret: z.string().min(1),
});
const managedToken = tokenSource();
/**
 * On managed pricing `ctx.key` is Corsair's Openverse application, packed as
 * JSON because Hub holds one string per app. Returns its bearer token.
 */
export async function resolveManagedToken(key: string): Promise<string> {
	let packed: unknown; // unknown: checked by the schema below.
	try {
		packed = JSON.parse(key);
	} catch {
		packed = undefined;
	}
	const parsed = managedCredential.safeParse(packed);
	if (!parsed.success)
		throw new Error("Corsair's Openverse credentials are incomplete");
	// One application for every tenant, so they share its token.
	return managedToken('', parsed.data.clientId, parsed.data.clientSecret);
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

/** The largest image returned: what Corsair Cloud can hold for one call. */
const MAX_IMAGE_BYTES = 25 * 1024 * 1024;

/** The image Openverse serves itself, so no request goes to the source site. */
export async function thumbnail(
	key: string,
	medium: 'images' | 'audio',
	{ id, full_size }: { id: string; full_size?: boolean },
): Promise<FileOutput> {
	const url = new URL(base + medium + '/' + id + '/thumb/');
	if (full_size !== undefined)
		url.searchParams.set('full_size', String(full_size));
	const { bytes, contentType } = await send(
		url,
		{
			headers: {
				// The audio route answers 406 to image/* alone.
				Accept: '*/*',
				...(key ? { Authorization: 'Bearer ' + key } : {}),
			},
		},
		MAX_IMAGE_BYTES,
	);
	const type = contentType?.split(';')[0]?.trim().toLowerCase() ?? '';
	if (!type.startsWith('image/'))
		throw new Error('Openverse did not return an image');
	return toFileOutput(bytes, type, {
		maxBytes: MAX_IMAGE_BYTES,
		filename: id + '.' + (type.slice(6).match(/^[a-z0-9]+/)?.[0] ?? 'img'),
		text: false,
	});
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
