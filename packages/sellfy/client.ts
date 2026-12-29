import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

export async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

function retryAfter(response: Response) {
	const value = response.headers.get('Retry-After');
	if (!value) return undefined;
	const ms = Number.isFinite(Number(value))
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

// Decoding only removes the wire encoding. The selected endpoint validates the result.
async function decode(response: Response): Promise<unknown> {
	if (!response.body) return;
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const { value, done } = await reader.read();
			if (done) break;
			size += value.length;
			if (size > 25 * 1024 * 1024) {
				await reader.cancel();
				throw new Error('Response too large');
			}
			parts.push(value);
		}
		const text = Buffer.concat(parts).toString('utf8');
		return text.trim() ? JSON.parse(text) : undefined;
	} finally {
		reader.releaseLock();
	}
}

async function connection(resolved: string, storefront: boolean) {
	try {
		const pair = z
			.object({
				key: z.string().min(1).optional(),
				store_key: z.string().min(1).optional(),
			})
			.parse(JSON.parse(resolved));
		const origin = 'https://api.sellfy.com';
		const key = storefront ? pair.store_key : pair.key;
		if (!key || /[^\x21-\x7e]/.test(key)) throw new Error();
		const headers = new Headers({
			...{},
			Accept: 'application/json',
			...(storefront
				? { 'X-Sellfy-Store-Key': key }
				: { Authorization: 'Bearer ' + key }),
		});
		return { origin, headers };
	} catch {
		throw new AuthMissingError('sellfy', 'api_key');
	}
}
export type Route = {
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
	path: string;
	fields: Record<string, ['path' | 'query' | 'header', string]>;
	empty?: number;
};
// Routes share a transport, but each endpoint validates its own input and output shapes.
export async function send(
	resolved: string,
	id: string,
	route: Route,
	input: Record<string, unknown>,
): Promise<unknown> {
	const { origin, headers } = await connection(
		resolved,
		route.path.startsWith('/v1/storefront/'),
	);
	const { method } = route;
	let path = route.path;
	const query = new URLSearchParams();
	for (const [name, [location, wire]] of Object.entries(route.fields)) {
		const value = input[name];
		if (value === undefined || (location === 'query' && value === null))
			continue;
		if (location === 'path')
			path = path.replace('{' + wire + '}', encodeURIComponent(String(value)));
		if (location === 'query') query.append(wire, String(value));
		if (location === 'header') headers.set(wire, String(value));
	}
	const url = new URL(origin + path);
	if (url.origin !== new URL(origin).origin || !path.startsWith('/'))
		throw new Error('Invalid Sellfy path');
	url.search = query.toString();
	const body = input.body;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: body === undefined ? undefined : JSON.stringify(body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(90000),
		});
	} catch {
		throw new Error(
			'Sellfy connection failed or timed out' +
				(method === 'GET' ? '' : '. Check the outcome before retrying.'),
		);
	}
	const status = response.status;
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		throw new ApiError(
			{ url: id, method },
			{
				url: id,
				status,
				statusText: 'Request failed',
				body: undefined,
				ok: false,
			},
			'Sellfy ' + id + ' failed (' + status + ')',
			{ retryAfter: retryAfter(response) },
		);
	}
	if (route.empty !== undefined) {
		if (
			route.empty === status &&
			(await decode(response).catch(() => null)) === undefined
		)
			return { status };
		throw new Error(
			'Unexpected Sellfy response. Check the outcome before retrying.',
		);
	}
	return decode(response).catch(() => undefined);
}
