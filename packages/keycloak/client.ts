import { ApiError, FileInputSchema, resolveFileInput } from 'corsair/http';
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

export function server(raw: string) {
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
	const path = url.pathname
		.replace(/\/+$/, '')
		.replace(
			/\/(?:admin(?:\/[^/]+\/console(?:\/.*)?)?|realms\/[^/]+(?:\/.*)?)$/,
			'',
		);
	return url.origin + path;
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

// Each route has its own input and response schema. The shared transport
// handles their values as unknown until the selected schema validates them.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Record<string, unknown>,
	retried = false,
): Promise<unknown> {
	const {
		oauth,
		scope,
		key,
		clientId,
		realm,
		baseUrl,
	}: {
		oauth?: boolean;
		scope: string;
		key: string;
		clientId: string;
		realm: string;
		baseUrl: string;
	} = JSON.parse(resolved);
	if (/[\\/\u0000-\u001f\u007f]/.test(realm) || realm === '.' || realm === '..')
		throw new Error('Invalid authentication realm');
	const { token, fingerprint } = oauth
		? { token: key, fingerprint: '' }
		: await exchange(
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
		const parts =
			name === 'path' ||
			name === 'fileName' ||
			name === 'filePath' ||
			name === 'file_path' ||
			name === 'subresource'
				? String(value).replace(/^\//, '').split('/')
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
	if (/[^\x21-\x7e]/.test(token))
		throw new Error('Invalid access token format');
	const headers = new Headers({ Accept: 'application/json' });
	headers.set('Authorization', 'Bearer ' + token);
	const body = fields.body;
	fields.body = undefined;
	let upload: FormData | undefined;
	if (String(route.encoding) === 'multipart') {
		// The multipart schema validates the file and sibling fields before the
		// shared transport receives the body as an unknown value.
		const file = await resolveFileInput(
			FileInputSchema.parse(Reflect.get(body as object, 'file')),
			{ maxBytes: 256 * 1024 * 1024 },
		);
		upload = new FormData();
		for (const [name, value] of Object.entries(body as object))
			if (
				name !== 'file' &&
				name !== 'filename' &&
				name !== 'base64' &&
				value !== undefined
			)
				upload.append(name, String(value));
		upload.append('file', file.file, file.filename);
	}
	if (String(route.encoding) === 'description' && typeof body === 'string')
		headers.set('Content-Type', 'application/xml');
	else if (!upload && body !== undefined)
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
			effective === 404 && id === 'realms.list'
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
		if (id === 'localization.getLocale') return data;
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
				upload ??
				(body === undefined
					? undefined
					: (String(route.encoding) === 'description' &&
								typeof body === 'string') ||
							['text', 'xml'].includes(route.encoding)
						? String(body)
						: String(route.encoding) === 'form'
							? new URLSearchParams(
									Object.entries(body as Record<string, unknown>)
										.filter(([, v]) => v != null)
										.map(([k, v]): [string, string] => [k, String(v)]),
								).toString()
							: JSON.stringify(body)),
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
		const acceptsEmpty: readonly string[] = [
			'clients.getAuthzResourceServerPermission',
			'clients.createAuthzResourceServerPermission',
			'clients.getAuthzResourceServerPermissionSearch',
			'clients.getAuthzResourceServerPolicy',
			'clients.createAuthzResourceServerPolicy',
			'clients.getAuthzResourceServerPolicySearch',
			'clients.getAuthzResourceServerResourceSearch',
			'clients.createAuthzResourceServerScope',
			'clients.getAuthzResourceServerScopeSearch',
		];
		if (acceptsEmpty.includes(id)) {
			if (response.status === 204 || !response.body) return null;
			const raw = await read(response);
			return raw.trim() ? sanitize(decode(raw), 0, id) : null;
		}
		const format = String(route.reply);
		if (format === 'created') {
			const location = response.headers.get('Location');
			if ((await read(response)).trim()) return;
			if (!location) return null;
			const part = new URL(location, url).pathname
				.split('/')
				.filter(Boolean)
				.at(-1);
			return part ? { id: decodeURIComponent(part) } : {};
		}
		if (format === 'optional' && response.status === 204) return null;
		if (format === 'empty') {
			return (await read(response)).trim() === '' ? null : undefined;
		}
		if (format === 'xmlOrJson') {
			const text = await read(response);
			if (/^\s*<(?:\?xml|(?:[\w-]+:)?EntityDescriptor)/.test(text)) return text;
			return sanitize(JSON.parse(text));
		}
		if (id === 'localization.getTranslation') return await read(response);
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

function sanitize(value: unknown, depth = 0, op = '', parent = ''): unknown {
	if (op.startsWith('localization.') || op === 'users.getUnmanagedAttributes')
		return value;
	if (depth > 50) throw new Error('Response nesting limit exceeded');
	if (Array.isArray(value))
		return value.map((x) => sanitize(x, depth + 1, op, parent));
	if (!value || typeof value !== 'object') return value;
	const client =
		(parent === '' && op.startsWith('clients.')) ||
		parent === 'clients' ||
		Object.hasOwn(value, 'clientId');
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name, item]) => {
				if (name === 'inviteLink' && op.startsWith('organizations.'))
					return false;
				if (
					item === '**********' ||
					(typeof item === 'string' && /^\$\{vault\.[^{}\r\n]+\}$/.test(item))
				)
					return true;
				if (client && ['secret', 'registrationAccessToken'].includes(name))
					return false;
				if (parent === 'smtpServer' && name === 'password') return false;
				if (
					parent === 'config' &&
					/^(clientSecret|client_secret|privateKey|privateKeyPem|bindCredential|keystorePassword|keyPassword|secret|password)$/i.test(
						name,
					)
				)
					return false;
				if (
					((op.startsWith('users.') && parent === '') || parent === 'users') &&
					name === 'credentials'
				)
					return false;
				return true;
			})
			.map(([name, item]) => {
				if (name === 'attributes' && item && typeof item === 'object') {
					if (!client) return [name, item];
					return [
						name,
						Object.fromEntries(
							Object.entries(item).filter(
								([key]) =>
									key !== 'client.secret.rotated' &&
									!key.endsWith('private.key'),
							),
						),
					];
				}
				return [name, sanitize(item, depth + 1, op, name)];
			}),
	);
}
