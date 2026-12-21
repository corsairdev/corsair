import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

async function read(response: Response) {
	if (!response.body) return '';
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > 25 * 1024 * 1024) {
				await reader.cancel();
				throw new Error('Response too large');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts).toString('utf8');
	} finally {
		reader.releaseLock();
	}
}

function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : 'https://' + raw);
	} catch {
		throw new Error('Invalid server URL');
	}
	if (
		url.username ||
		url.password ||
		/[?#@\\]/.test(raw) ||
		!url.hostname ||
		(url.protocol !== 'https:' &&
			!(
				url.protocol === 'http:' &&
				['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
			))
	)
		throw new Error('Invalid server URL');
	return (
		url.origin +
		url.pathname.replace(/\/+$/, '').replace(/\/(?:admin|realms)(?:\/.*)?$/, '')
	);
}

import { createHmac, randomBytes } from 'node:crypto';
import { z } from 'zod';

const salt = randomBytes(32);
const grants = new Map<string, { token: string; expires: number }>();
const grantResponse = z.object({
	access_token: z.string().regex(/^[!-~]+$/),
	expires_in: z.number().positive(),
});
async function exchange(
	url: string,
	clientId: string,
	secret: string,
	scope: string,
) {
	const fingerprint = createHmac('sha256', salt)
		.update(JSON.stringify([url, clientId, secret, scope]))
		.digest('hex');
	const saved = grants.get(fingerprint);
	const started = Date.now();
	if (saved && saved.expires > started)
		return { token: saved.token, fingerprint };
	const response = await fetch(url, {
		method: 'POST',
		redirect: 'manual',
		credentials: 'omit',
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded',
			Accept: 'application/json',
		},
		body: new URLSearchParams({
			client_id: clientId,
			client_secret: secret,
			grant_type: 'client_credentials',
		}).toString(),
		signal: AbortSignal.timeout(30000),
	}).catch(() => {
		throw new Error('Unable to reach the token endpoint');
	});
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		throw new ApiError(
			{ method: 'POST', url: 'token' },
			{
				status: response.status,
				ok: false,
				statusText: 'Authorization failed',
				url: 'token',
				body: undefined,
			},
			'Authorization failed',
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		const { access_token: token, expires_in } = grantResponse.parse(
			JSON.parse(await read(response)),
		);
		if (grants.size >= 128) grants.clear();
		const expires = started + expires_in * 1000 - 30000;
		if (expires > started) grants.set(fingerprint, { token, expires });
		return { token, fingerprint };
	} catch {
		throw new Error('Invalid authorization response');
	}
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Record<string, unknown>,
): Promise<unknown> {
	const {
		scope,
		key,
		clientId,
		realm,
		baseUrl,
	}: {
		scope: string;
		key: string;
		clientId: string;
		realm: string;
		baseUrl: string;
	} = JSON.parse(resolved);
	if (!/^[a-zA-Z0-9_.-]+$/.test(realm) || realm === '.' || realm === '..')
		throw new Error('Invalid authentication realm');
	const { token, fingerprint } = await exchange(
		server(baseUrl) +
			'/realms/' +
			encodeURIComponent(realm) +
			'/protocol/openid-connect/token',
		clientId,
		key,
		scope,
	);
	const route = routes[id];
	const { method, path } = route;
	const fields: Record<string, unknown> = { ...args, ...route.fixed };
	const target = path.replace(/\{([\w.-]+)\}/g, (_, name: string) => {
		const value = fields[name];
		delete fields[name];
		if (typeof value !== 'string' && typeof value !== 'number')
			throw new Error('Invalid path');
		const parts = [String(value)];
		return parts
			.map((part) => {
				if (!part.trim() || /^(?:\.|\.\.)$|[\\/?#%\u0000-\u001f]/.test(part))
					throw new Error('Invalid path');
				return encodeURIComponent(part);
			})
			.join('/job/');
	});
	const url = new URL(server(baseUrl) + target);
	const headers = new Headers({ Accept: 'application/json' });
	headers.set('Authorization', 'Bearer ' + token);
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined)
		headers.set(
			'Content-Type',
			route.form ? 'application/x-www-form-urlencoded' : 'application/json',
		);
	for (const [k, v] of Object.entries(fields))
		if (v !== undefined) url.searchParams.set(k, String(v));
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body:
				body === undefined
					? undefined
					: route.form
						? new URLSearchParams(body as Record<string, string>).toString()
						: JSON.stringify(body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'Keycloak connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		if (response.status === 401) grants.delete(fingerprint);
		await response.body?.cancel().catch(() => undefined);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'Keycloak ' +
				id +
				' failed (' +
				response.status +
				')' +
				(route.riskLevel === 'read'
					? ''
					: '. Check the outcome before retrying.'),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		if (Number(route.status) === 204)
			return response.status === 204 ? null : undefined;
		return JSON.parse(await read(response));
	} catch {
		return undefined;
	}
}
