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
	if (url.origin === 'https://cloud.airbyte.com')
		return 'https://api.airbyte.com/v1';
	return (
		url.origin +
		url.pathname
			.replace(/\/+$/, '')
			.replace(/\/(?:workspaces|settings)(?:\/.*)?$/, '')
			.replace(/\/$/, '') +
		(url.hostname === 'cloud.airbyte.com'
			? ''
			: /\/(?:api\/public\/)?v1$/.test(url.pathname.replace(/\/+$/, ''))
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
							? new URLSearchParams(body as Record<string, string>).toString()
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
		const format = String(route.reply);
		if (format === 'empty') {
			if (response.status !== Number(route.status)) return;
			return (await read(response)).trim() === '' ? null : undefined;
		}
		if (format === 'text') {
			const value = await read(response);
			if (!value || /^\s*<(?:!doctype|html)/i.test(value)) return;
			return value;
		}
		if (format === 'binary') {
			const data = await response.arrayBuffer();
			if (data.byteLength === 0 || data.byteLength > 25 * 1024 * 1024) return;
			return { base64: Buffer.from(data).toString('base64') };
		}

		return sanitize(JSON.parse(await read(response)));
	} catch {
		return undefined;
	}
}

// Drop credential-bearing fields even in nested vendor extensions.
function sanitize(value: unknown, depth = 0): unknown {
	if (depth > 40) throw new Error('Response nesting limit exceeded');
	if (Array.isArray(value)) return value.map((v) => sanitize(v, depth + 1));
	if (value === null || typeof value !== 'object') return value;
	const fields = Object.entries(value);
	const sensitive = fields.some(
		([k, v]) =>
			/^(?:name|key)$/i.test(k) &&
			typeof v === 'string' &&
			/secret|password|token|credential|private.?key|api.?key|^env\./i.test(v),
	);
	return Object.fromEntries(
		fields
			.filter(([k]) => {
				if (sensitive && /^value$/i.test(k)) return false;
				if (
					/^(?:nextToken|pageToken|continuationToken|nextPageToken)$/i.test(k)
				)
					return true;
				return !/(?:password|credential|private.?key|token|secret|signature|authorization|api.?key|access.?key|bypass.?code|recovery.?code|connection.?string|^env$|^environmentVariables$|^configuration$|^notifications$|^headers$|^__proto__$|^prototype$|^constructor$)/i.test(
					k,
				);
			})
			.map(([k, v]) => [k, sanitize(v, depth + 1)]),
	);
}
