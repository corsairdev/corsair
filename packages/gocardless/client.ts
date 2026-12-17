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

async function connection(resolved: string) {
	try {
		const { key, environment } = z
			.object({
				key: z.string().min(1),
				environment: z.enum(['live', 'sandbox']).default('live'),
			})
			.parse(JSON.parse(resolved));
		const hosts = {
			live: 'https://api.gocardless.com',
			sandbox: 'https://api-sandbox.gocardless.com',
		};
		const origin = hosts[environment];
		if (!key || /[^\x21-\x7e]/.test(key)) throw new Error();
		const headers = new Headers({
			...{ 'GoCardless-Version': '2015-07-06' },
			Accept: 'application/json',
			Authorization: 'Bearer ' + key,
		});
		return { origin, headers };
	} catch {
		throw new AuthMissingError('gocardless', 'api_key');
	}
}
export type Route = {
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
	path: string;
	fields: Record<string, ['path' | 'query' | 'header', string]>;
	empty?: number;
};
export async function send(
	resolved: string,
	id: string,
	route: Route,
	input: Record<string, unknown>,
): Promise<unknown> {
	const { origin, headers } = await connection(resolved);
	const { method } = route;
	let path = route.path;
	const query = new URLSearchParams();
	for (const [name, [location, wire]] of Object.entries(route.fields)) {
		const value = input[name];
		if (value === undefined) continue;
		if (location === 'path')
			path = path.replace('{' + wire + '}', encodeURIComponent(String(value)));
		if (location === 'query' && value !== null) {
			if (typeof value === 'object' && !Array.isArray(value)) {
				for (const [k, v] of Object.entries(value))
					if (v != null) query.append(wire + '[' + k + ']', String(v));
			} else query.append(wire, String(value));
		}
		if (location === 'header') headers.set(wire, String(value));
	}
	const url = new URL(origin + path);
	if (url.origin !== new URL(origin).origin || !path.startsWith('/'))
		throw new Error('Invalid GoCardless path');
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
			'GoCardless connection failed or timed out' +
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
			'GoCardless ' + id + ' failed (' + status + ')',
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
			'Unexpected GoCardless response. Check the outcome before retrying.',
		);
	}
	return decode(response).catch(() => undefined);
}
