import { ApiError, toFileOutput } from 'corsair/http';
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
const responseLimit = 256 * 1024 * 1024;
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
	const path = url.pathname
		.replace(/\/+$/, '')
		.replace(
			/\/(?:(?:job|view|computer|user|queue)\/.+|login|manage|me\/security|me\/my-views\/view\/all)$/,
			'',
		);
	return url.origin + path;
}

// Each route has its own input and response schema. The shared transport
// handles their values as unknown until the selected schema validates them.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Record<string, unknown>,
): Promise<unknown> {
	const {
		key,
		username,
		baseUrl,
	}: { key: string; username: string; baseUrl: string } = JSON.parse(resolved);

	const route = routes[id];
	checkDestinations(args, id);
	const { method, path } = route;
	const fields: Record<string, unknown> = { ...args, ...route.fixed };
	const target = path.replace(/\{([\w.-]+)\}/g, (_, name: string) => {
		const value = fields[name];
		delete fields[name];
		if (typeof value !== 'string' && typeof value !== 'number')
			throw new Error('Invalid path');
		const parts =
			name === 'jobPath' || name === 'filePath'
				? String(value).split('/')
				: [String(value)];
		return parts
			.map((part) => {
				if (!part.trim() || /^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(part))
					throw new Error('Invalid path');
				return encodeURIComponent(part);
			})
			.join(name === 'filePath' ? '/' : '/job/');
	});
	const url = new URL(server(baseUrl) + target);
	if (/[^\x21-\x7e]/.test(key)) throw new Error('Invalid credential format');
	const headers = new Headers({ Accept: 'application/json' });
	headers.set(
		'Authorization',
		'Basic ' + Buffer.from(username + ':' + key).toString('base64'),
	);
	const itemName = String(fields.name ?? '')
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;');
	const body =
		id === 'views.create'
			? '<hudson.model.ListView><name>' +
				itemName +
				'</name></hudson.model.ListView>'
			: id === 'folders.create' || id === 'folders.createInFolder'
				? '<com.cloudbees.hudson.plugins.folder.Folder/>'
				: fields.body;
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
			effective === 404 && id === 'account.current'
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
			'Jenkins connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	const redirect = response.headers.get('location');
	if (response.status >= 300 && response.status < 400 && redirect) {
		const urlPath = new URL(redirect, url).pathname;
		const root = new URL(server(baseUrl)).pathname.replace(/\/$/, '');
		const path = urlPath.startsWith(root + '/')
			? urlPath.slice(root.length)
			: urlPath;
		if (/^\/(login|securityRealm|accessDenied)(?:\/|$)/i.test(path)) {
			await response.body?.cancel().catch(() => undefined);
			throw failure(401, 'unauthorized');
		}
	}
	if (
		id === 'builds.download' &&
		[301, 302, 303, 307, 308].includes(response.status)
	) {
		const location = response.headers.get('location');
		if (!location) throw new Error('Missing artifact location');
		await response.body?.cancel();
		try {
			const target = new URL(location, url);
			if (target.protocol !== 'https:' || target.username || target.password)
				throw new Error();
			response = await fetch(target.toString(), {
				method: 'GET',
				headers: { Accept: '*/*' },
				credentials: 'omit',
				redirect: 'manual',
				signal: AbortSignal.timeout(60000),
			});
		} catch {
			throw new Error('Could not fetch the redirected artifact');
		}
	}
	if (id === 'agents.launch' && response.ok) {
		await response.body?.cancel();
		return { redirected: true };
	}
	if (id === 'jobs.build' && response.status === 302) {
		const next = response.headers.get('location');
		if (
			next &&
			!/\/(?:login|securityRealm|accessDenied)(?:[/?]|$)/i.test(next)
		) {
			await response.body?.cancel();
			return { status: 'accepted' };
		}
	}
	if (
		String(route.reply) === 'redirect' &&
		[302, 303].includes(response.status)
	) {
		const location = response.headers.get('location');
		if (!location) return;
		let dest: URL;
		try {
			dest = new URL(location, url);
		} catch {
			return;
		}
		if (/\/(login|securityRealm|accessDenied)(?:[/?]|$)/i.test(dest.pathname))
			return;
		await response.body?.cancel().catch(() => undefined);
		return { redirected: true };
	}
	if (
		!response.ok &&
		!(
			response.status === 303 &&
			(id === 'jobs.buildWithParameters' || id === 'builds.rebuild')
		)
	) {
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
			id === 'jobs.build' ||
			id === 'jobs.buildWithParameters' ||
			id === 'builds.rebuild'
		) {
			const location = response.headers.get('location');
			if (!location && [201, 202].includes(response.status))
				return { status: 'accepted' };
			if (![201, 202, 303].includes(response.status) || !location) return;
			const queue = new URL(location, url);
			const match = /\/queue\/item\/(\d+)\/?$/.exec(queue.pathname);
			if (!match) return;
			return { queueId: Number(match[1]) };
		}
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
		if (
			format === 'binary' ||
			format === 'textFile' ||
			format === 'logs' ||
			(format === 'csv' && args.asCsv === true)
		) {
			const mime = response.headers.get('Content-Type')?.split(';')[0];
			const bytes = await readBytes(response);
			if (format === 'binary')
				return toFileOutput(bytes, mime ?? 'application/octet-stream', {
					maxBytes: 680000,
					text: false,
					filename: String(args.filePath ?? '')
						.split('/')
						.pop(),
				});
			const raw = bytes.toString('utf8');
			if (/^\s*<(?:!doctype|html)/i.test(raw)) return;
			if (format === 'logs' && !raw.trim()) return;
			const content = raw;
			const cleaned = sanitize(content);
			if (typeof cleaned !== 'string') return;
			return toFileOutput(
				Buffer.from(cleaned),
				format === 'csv' ? 'text/csv' : (mime ?? 'text/plain'),
				{ maxBytes: 680000 },
			);
		}
		if (format === 'optional' && response.status === 204) return null;
		if (format === 'empty') {
			return (await read(response)).trim() === '' ? null : undefined;
		}
		if (format === 'text') {
			const value = await read(response);
			if (/^\s*<(?:!doctype|html)/i.test(value)) return;
			return value;
		}

		const result = decode(await read(response));
		if (id === 'credentials.list')
			return {
				credentials: result.credentials?.map(
					(v: { id: string; typeName?: string }) => ({
						id: v.id,
						typeName: v.typeName,
					}),
				),
			}; // The endpoint schema projects only IDs and types.
		return sanitize(result, 0, id);
	} catch (error) {
		if (error instanceof OversizeError || error instanceof ApiError)
			throw error;
		return undefined;
	}
}

// Drop credential-bearing fields even in nested vendor extensions.
function sanitize(value: unknown, depth = 0, op = ''): unknown {
	if (depth > 40) throw new Error('Response nesting limit exceeded');
	if (Array.isArray(value)) return value.map((v) => sanitize(v, depth + 1, op));
	if (value === null || typeof value !== 'object') return value;
	const fields = Object.entries(value);
	if (Reflect.get(value, 'type') === 'PasswordParameterDefinition')
		return Object.fromEntries(
			fields.filter(([k]) => k !== 'defaultParameterValue'),
		);

	return Object.fromEntries(
		fields
			.filter(([k]) => {
				if (['constructor', '__proto__', 'prototype'].includes(k)) return false;

				if (
					k === 'value' &&
					(Reflect.get(value, 'sensitive') === true ||
						Reflect.get(value, '_class') ===
							'hudson.model.PasswordParameterValue' ||
						Reflect.get(value, 'type') === 'PasswordParameterValue' ||
						Reflect.get(value, 'type') === 'password' ||
						Reflect.get(value, 'type') === 'secret')
				)
					return false;
				return !/^(?:password|apiToken|privateKey|secret|secretKey|credentialValue|encryptedValue|secretBytes|clientSecret)$/i.test(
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
					: sanitize(protectDestination(k, v, op), depth + 1, op),
			]),
	);
}

const destinationFields = new Set(['remoteUrl', 'repositoryUrl']);
function destination(name: string, op: string) {
	return (
		destinationFields.has(name) ||
		(name === 'url' &&
			/^(?:webhooks|connections|repositories|subscriptions|hooks)\./.test(op))
	);
}
function checkDestinations(value: unknown, op: string, depth = 0) {
	if (depth > 40) throw new Error('Request nesting limit exceeded');
	if (!value || typeof value !== 'object') return;
	for (const [field, item] of Object.entries(value)) {
		if (
			destination(field, op) &&
			typeof item === 'string' &&
			/^https?:\/\/[^/@]*:(?:\*|%2a){3}@/i.test(item)
		)
			throw new Error('Enter the real password for ' + field);
		if (
			![
				'labels',
				'tags',
				'properties',
				'metadata',
				'attributes',
				'preferences',
			].includes(field)
		)
			checkDestinations(item, op, depth + 1);
	}
}
function protectDestination(name: string, value: unknown, op: string): unknown {
	if (typeof value !== 'string' || !destination(name, op)) return value;
	return value.replace(/^(https?:\/\/[^/:@]*:)[^/@]*@/i, '$1***@');
}
