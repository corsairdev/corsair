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

import { createHash } from 'node:crypto';

const hosts = {
	'rest.zuora.com': 'https://rest.zuora.com',
	'rest.test.zuora.com': 'https://rest.test.zuora.com',
	'rest.sandbox.na.zuora.com': 'https://rest.sandbox.na.zuora.com',
	'rest.apisandbox.zuora.com': 'https://rest.apisandbox.zuora.com',
	'rest.na.zuora.com': 'https://rest.na.zuora.com',
	'rest.test.eu.zuora.com': 'https://rest.test.eu.zuora.com',
	'rest.sandbox.eu.zuora.com': 'https://rest.sandbox.eu.zuora.com',
	'rest.eu.zuora.com': 'https://rest.eu.zuora.com',
	'rest.test.ap.zuora.com': 'https://rest.test.ap.zuora.com',
	'rest.ap.zuora.com': 'https://rest.ap.zuora.com',
};
const credentials = z.object({
	key: z.string().min(1),
	client_id: z.string().min(1),
	environment: z
		.enum([
			'rest.zuora.com',
			'rest.test.zuora.com',
			'rest.sandbox.na.zuora.com',
			'rest.apisandbox.zuora.com',
			'rest.na.zuora.com',
			'rest.test.eu.zuora.com',
			'rest.sandbox.eu.zuora.com',
			'rest.eu.zuora.com',
			'rest.test.ap.zuora.com',
			'rest.ap.zuora.com',
		])
		.default('rest.zuora.com'),
});
const tokens = new Map<string, { token: string; expires: number }>();
export async function connection(
	resolved: string,
): Promise<{ origin: string; headers: Headers; invalidate: () => boolean }> {
	let pair: z.output<typeof credentials>;
	try {
		pair = credentials.parse(JSON.parse(resolved));
	} catch {
		throw new AuthMissingError('zuora', 'api_key');
	}
	const { key, client_id, environment } = pair;
	const origin = hosts[environment];
	const cacheKey = createHash('sha256')
		.update(JSON.stringify([origin, client_id, key]))
		.digest('hex');
	let entry = tokens.get(cacheKey);
	if (!entry || entry.expires <= Date.now()) {
		const start = Date.now();
		const response = await fetch(origin + '/oauth/token', {
			method: 'POST',
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
			body: new URLSearchParams({
				client_id,
				client_secret: key,
				grant_type: 'client_credentials',
			}).toString(),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(30000),
		}).catch(() => {
			throw new Error('Token exchange failed');
		});
		if (!response.ok) {
			const status = response.status;
			await response.body?.cancel().catch(() => undefined);
			throw new ApiError(
				{ url: 'oauth', method: 'POST' },
				{
					url: 'oauth',
					status,
					statusText: 'Token exchange failed',
					body: undefined,
					ok: false,
				},
				'Token exchange failed',
				{ retryAfter: retryAfter(response) },
			);
		}
		const auth = z
			.object({
				access_token: z.string().regex(/^[!-~]+$/),
				expires_in: z.number().positive(),
			})
			.safeParse(await decode(response).catch(() => undefined));
		if (!auth.success) throw new Error('Invalid token response');
		entry = {
			token: auth.data.access_token,
			expires: start + auth.data.expires_in * 1000 - 30000,
		};
		if (tokens.size >= 128) tokens.delete(tokens.keys().next().value ?? '');
		tokens.set(cacheKey, entry);
	}
	return {
		origin,
		headers: new Headers({
			Accept: 'application/json',
			Authorization: 'Bearer ' + entry.token,
		}),
		invalidate: () => tokens.delete(cacheKey),
	};
}

export type Route = {
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
	path: string;
	fields: Record<string, ['path' | 'query' | 'header', string]>;
	empty?: number;
};
const rejected = z.union([
	z.object({ success: z.literal(false) }),
	z.object({ Success: z.literal(false) }),
]);
export async function send(
	resolved: string,
	id: string,
	route: Route,
	input: Record<string, unknown>,
): Promise<unknown> {
	const { origin, headers, invalidate } = await connection(resolved);
	const { method } = route;
	let path = route.path;
	const query = new URLSearchParams();
	for (const [name, [location, wire]] of Object.entries(route.fields)) {
		const value = input[name];
		if (value === undefined) continue;
		if (location === 'path')
			path = path.replace('{' + wire + '}', encodeURIComponent(String(value)));
		if (location === 'query') {
			if (wire.endsWith('[]') && Array.isArray(value)) {
				for (const part of value) query.append(wire, String(part));
				// Object queries project only the selected fields. Keep the resource ID
				// required by the response schema without changing unprojected reads.
				if (
					wire === 'fields[]' &&
					id.startsWith('objectQueries.') &&
					value.length &&
					!value.includes('id')
				)
					query.append(wire, 'id');
			} else query.append(wire, String(value));
		}
		if (location === 'header') headers.set(wire, String(value));
	}
	const url = new URL(origin + path);
	if (url.origin !== new URL(origin).origin || !path.startsWith('/'))
		throw new Error('Invalid Zuora path');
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
			'Zuora connection failed or timed out' +
				(method === 'GET' ? '' : '. Check the outcome before retrying.'),
		);
	}
	const status = response.status;
	if (status === 401) invalidate();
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
			'Zuora ' + id + ' failed (' + status + ')',
			{ retryAfter: retryAfter(response) },
		);
	}
	if (route.empty === status) return { status };
	const payload = await decode(response).catch(() => undefined);
	if (rejected.safeParse(payload).success)
		throw new Error('Zuora rejected ' + id);
	if (
		id.startsWith('actions.') &&
		Array.isArray(payload) &&
		payload.some((item) => rejected.safeParse(item).success)
	)
		throw new Error(
			'Zuora rejected one or more items in ' +
				id +
				'. Check individual outcomes before retrying.',
		);
	return payload;
}
