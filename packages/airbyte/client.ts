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
	return (await readBytes(response)).toString('utf8');
}
const responseLimit = 32 * 1024 * 1024;
class OversizeError extends Error {
	constructor() {
		super(
			'Response too large. Limit: ' +
				responseLimit / 1024 / 1024 +
				' MiB. Use the vendor download or request a smaller page.',
		);
	}
}
async function readBytes(response: Response) {
	if (Number(response.headers.get('content-length')) > responseLimit) {
		await response.body?.cancel().catch(() => undefined);
		throw new OversizeError();
	}

	if (!response.body) return Buffer.alloc(0);
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > responseLimit) {
				await reader.cancel();
				throw new OversizeError();
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts);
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
		/[@\\]/.test(raw.split(/[?#]/)[0] ?? '') ||
		!url.hostname ||
		(url.protocol !== 'https:' &&
			!(
				url.protocol === 'http:' &&
				['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
			))
	)
		throw new Error('Invalid server URL');
	if (url.origin === 'https://cloud.airbyte.com')
		return 'https://api.airbyte.com/v1';
	const trimmed = url.pathname.replace(/\/+$/, '');
	const path = /\/v1$/.test(trimmed)
		? trimmed
		: trimmed.replace(/\/workspaces\/[^/]+(?:\/.*)?$/, '');
	return (
		url.origin +
		path +
		(/\/v1$/.test(path)
			? ''
			: url.hostname === 'api.airbyte.com'
				? '/v1'
				: '/api/public/v1')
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
const flights = new Map<
	string,
	Promise<{ token: string; fingerprint: string }>
>();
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
	const flight = flights.get(fingerprint);
	if (flight) return flight;
	const pending = (async () => {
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
	})();
	flights.set(fingerprint, pending);
	try {
		return await pending;
	} finally {
		flights.delete(fingerprint);
	}
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Record<string, unknown>,
	retried = false,
): Promise<unknown> {
	const {
		scope,
		key,
		clientId,
		baseUrl,
	}: { scope: string; key: string; clientId: string; baseUrl: string } =
		JSON.parse(resolved);
	const { token, fingerprint } = await exchange(
		server(baseUrl) + '/applications/token',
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
		const parts =
			name === 'path' ||
			name === 'fileName' ||
			name === 'filePath' ||
			name === 'file_path' ||
			name === 'subresource'
				? String(value).split('/')
				: [String(value)];
		return parts
			.map((part) => {
				if (!part.trim() || /^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(part))
					throw new Error('Invalid path');
				return encodeURIComponent(part);
			})
			.join('/');
	});
	const url = new URL(server(baseUrl) + target);
	const headers = new Headers({ Accept: 'application/json' });
	headers.set('Authorization', 'Bearer ' + token);
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined)
		headers.set(
			'Content-Type',
			String(route.encoding) === 'form'
				? 'application/x-www-form-urlencoded'
				: String(route.encoding) === 'xml'
					? 'application/xml'
					: String(route.encoding) === 'text'
						? 'text/plain'
						: 'application/json',
		);
	for (const [k, v] of Object.entries(fields))
		if (v !== undefined)
			for (const item of Array.isArray(v) ? v : [v])
				url.searchParams.append(k, String(item));
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body:
				body === undefined
					? undefined
					: ['text', 'xml'].includes(route.encoding)
						? String(body)
						: String(route.encoding) === 'form'
							? new URLSearchParams(
									Object.entries(body as Record<string, unknown>)
										.filter(([, v]) => v !== undefined)
										.map(([k, v]): [string, string] => [k, String(v)]),
								).toString()
							: JSON.stringify(body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'Airbyte connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		if (response.status === 401 && fingerprint) {
			if (grants.get(fingerprint)?.token === token) grants.delete(fingerprint);
			if (!retried) {
				await response.body?.cancel().catch(() => undefined);
				return send(resolved, id, args, true);
			}
		}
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
			'Airbyte ' +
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
		const acceptsEmpty: readonly string[] = [];
		if (acceptsEmpty.includes(id)) {
			if (response.status === 204 || !response.body) return null;
			const raw = await read(response);
			return raw.trim() ? sanitize(JSON.parse(raw)) : null;
		}
		const format = String(route.reply);
		if (format === 'optional' && response.status === 204) return null;
		if (format === 'empty') {
			return (await read(response)).trim() === '' ? null : undefined;
		}
		if (format === 'text') {
			const value = await read(response);
			if (!value || /^\s*<(?:!doctype|html)/i.test(value)) return;
			return value;
		}
		if (format === 'binary') {
			const data = await readBytes(response);
			if (data.byteLength === 0 || data.byteLength > 25 * 1024 * 1024) return;
			return { base64: Buffer.from(data).toString('base64') };
		}

		return sanitize(JSON.parse(await read(response)));
	} catch (error) {
		if (error instanceof OversizeError) throw error;
		return undefined;
	}
}

// Drop credential-bearing fields even in nested vendor extensions.
function sanitize(value: unknown, depth = 0): unknown {
	if (depth > 40) throw new Error('Response nesting limit exceeded');
	if (Array.isArray(value)) return value.map((v) => sanitize(v, depth + 1));
	if (typeof value === 'string') {
		if (/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/.test(value))
			return '[redacted]';
		return value.replace(/https?:\/\/[^\s"'<>]+/gi, (link) => {
			if (
				/[?&](?:X-Amz-Signature|X-Goog-Signature|sig|signature|token|secret|access_token|invitation|activationCode|oneTimeCode|code|key)=/i.test(
					link,
				) ||
				/\/(?:invite|activate|reset-password)\/[A-Za-z0-9_-]{10,}/i.test(link)
			)
				return '[redacted link]';
			return link;
		});
	}
	if (value === null || typeof value !== 'object') return value;
	const fields = Object.entries(value);

	return Object.fromEntries(
		fields
			.filter(([k, v]) => {
				if (['constructor', '__proto__', 'prototype'].includes(k)) return false;
				if (v === null || typeof v === 'boolean' || typeof v === 'number')
					return true;

				return !/^(?:configuration|connectionConfiguration|clientSecret|client_secret|access_token|refresh_token|password|secret|apiKey|privateKey|webhookConfigs|webhookConfig|accessToken|credential|credentials|authToken)$/i.test(
					k,
				);
			})
			.map(([k, v]) => [
				k,
				[
					'labels',
					'tags',
					'metadata',
					'preferences',
					'attributes',
					'properties',
				].includes(k) &&
				v &&
				typeof v === 'object' &&
				!Array.isArray(v)
					? v
					: sanitize(v, depth + 1),
			]),
	);
}
