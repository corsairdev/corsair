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
		: trimmed.replace(
				/\/(?:workspaces|organization|login|settings\/applications)(?:\/.*)?$|\/api(?:\/public)?$/,
				'',
			);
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

// Connector settings have vendor-specific shapes. Inspect unknown children without interpreting manifest templates.
function hasMask(value: unknown): boolean {
	if (value === '**********') return true;
	return (
		!!value && typeof value === 'object' && Object.values(value).some(hasMask)
	);
}
function maskedWebhook(value: unknown): boolean {
	if (!value || typeof value !== 'object') return false;
	const target = Reflect.get(value, 'webhook')?.url;
	return (
		(typeof target === 'string' &&
			/^https?:\/\/[^/@]*:(?:\*|%2a){3}@/i.test(target)) ||
		Object.values(value).some(maskedWebhook)
	);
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
	if (args.body && typeof args.body === 'object') {
		if (
			/^(sources|destinations)\.(create|update)$/.test(id) &&
			hasMask(Reflect.get(args.body, 'configuration'))
		)
			throw new Error(
				'Enter a real secret or leave the field out to keep the saved secret.',
			);
		if (
			id.startsWith('workspaces.') &&
			maskedWebhook(Reflect.get(args.body, 'notifications'))
		)
			throw new Error('Enter the real webhook password before saving.');
	}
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

	for (const [k, v] of Object.entries(fields))
		if (v != null)
			for (const item of Array.isArray(v) ? v : [v]) {
				if (item == null) continue;
				url.searchParams.append(k, String(item));
			}
	function codeOf(data: unknown): string | undefined {
		if (!data || typeof data !== 'object') return;
		const info =
			Reflect.get(data, 'error') ?? Reflect.get(data, 'errors')?.[0] ?? data;
		const code =
			typeof info === 'string'
				? info
				: (info?.code ??
					info?.errorcode ??
					info?.errorCode ??
					info?.type ??
					info?.extensions?.code);
		if (
			(typeof code === 'string' || typeof code === 'number') &&
			/^[A-Za-z0-9_.:-]{1,96}$/.test(String(code)) &&
			String(code) !== key
		)
			return String(code);
		return;
	}
	function failure(status: number, code?: string) {
		const bad =
			code &&
			/^(?:invalid_?(?:token|api_?key|grant)|bad_?token|unauthenticated|unauthorized|token_expired|invalidcredentials)$/i.test(
				code,
			);
		const effective = response.ok && bad ? 401 : status;
		const hint =
			effective === 404 && id === 'workspaces.list'
				? '. Paste only the server address.'
				: effective >= 500 && route.riskLevel !== 'read'
					? '. Check the outcome before retrying.'
					: '';
		const error = new ApiError(
			{ method, url: id },
			{
				status: effective,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			id + ' failed (' + effective + ')' + (code ? ' ' + code : '') + hint,
			{ retryAfter: retryAfter(response) },
		);
		if (code) Object.assign(error, { code });
		return error;
	}
	function decode(text: string) {
		const data = JSON.parse(text);
		// Successful records may have their own status, error and code fields.
		if (
			data?.ok === false &&
			typeof data.error?.code === 'string' &&
			Object.keys(data).every((k) => k === 'ok' || k === 'error')
		) {
			const code = codeOf(data);
			if (code) throw failure(400, code);
		}
		return data;
	}
	headers.set('Accept', route.accept);
	if (route.contentType) headers.set('Content-Type', route.contentType);
	else headers.delete('Content-Type');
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
										.filter(([, v]) => v != null)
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
		const body = await read(response).then(
			(text) => {
				try {
					return JSON.parse(text);
				} catch {
					return undefined;
				}
			},
			() => undefined,
		);
		throw failure(response.status, codeOf(body));
	}
	try {
		if (
			String(route.reply) === 'json' &&
			method === 'POST' &&
			response.status === 202 &&
			!response.body &&
			route.riskLevel === 'destructive'
		)
			return { status: 'accepted' };
		const acceptsEmpty: readonly string[] = [];
		if (acceptsEmpty.includes(id)) {
			if (response.status === 204 || !response.body) return null;
			const raw = await read(response);
			return raw.trim() ? sanitize(decode(raw), 0, id) : null;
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

		return sanitize(decode(await read(response)), 0, id);
	} catch (error) {
		if (error instanceof OversizeError || error instanceof ApiError)
			throw error;
		return undefined;
	}
}

function sanitize(
	value: unknown,
	depth = 0,
	op = '',
	config = false,
	notification = false,
	webhook = false,
): unknown {
	if (depth > 50) throw new Error('Response nesting limit exceeded');
	if (Array.isArray(value))
		return value
			.filter((v) => !config || v !== '**********')
			.map((x) => sanitize(x, depth + 1, op, config, notification, webhook));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name, item]) => {
				if (config && item === '**********') return false;
				if (
					config &&
					/^(?:client_?secret|access_?token|refresh_?token|password|secret|api_?key|private_?key|token|auth_?token|secret_?access_?key|connection_?string|kube_?config|connection_?uri|database_?url)$/i.test(
						name,
					)
				)
					return false;
				return !(
					op.startsWith('workspaces.') &&
					['webhookConfigs', 'webhookConfig'].includes(name)
				);
			})
			.map(([name, item]) => [
				name,
				webhook && name === 'url' && typeof item === 'string'
					? item.replace(/^(https?:\/\/[^/:@]*:)[^/@]*@/i, '$1***@')
					: name === 'manifest' && !config
						? item
						: sanitize(
								item,
								depth + 1,
								op,
								config ||
									(/^(sources|destinations)\./.test(op) &&
										['configuration', 'connectionConfiguration'].includes(
											name,
										)),
								notification ||
									(op.startsWith('workspaces.') &&
										['notifications', 'notificationSettings'].includes(name)),
								notification && name === 'webhook',
							),
			]),
	);
}
