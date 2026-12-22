import {
	ApiError,
	FileInputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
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
	const prefix = url.pathname.replace(/\/+$/, '');
	const dashboard =
		url.searchParams.has('showFavorites') ||
		url.searchParams.has('view') ||
		url.searchParams.has('proj') ||
		url.searchParams.has('sync') ||
		url.searchParams.has('health');
	const path = dashboard ? prefix.replace(/\/applications$/, '') : prefix;
	return url.origin + path;
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Record<string, unknown>,
): Promise<unknown> {
	const { key, baseUrl }: { key: string; baseUrl: string } =
		JSON.parse(resolved);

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
			name === 'path' ||
			name === 'fileName' ||
			name === 'filePath' ||
			name === 'file_path' ||
			name === 'subresource'
				? String(value).split('/')
				: [String(value)];
		if (
			[
				'repo',
				'repo.repo',
				'source.repoURL',
				'id.value',
				'url',
				'cluster.server',
				'server',
			].includes(name) &&
			String(value).includes('/')
		)
			return encodeURIComponent(String(value));
		return parts
			.map((part) => {
				if (!part.trim() || /^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(part))
					throw new Error('Invalid path');
				return encodeURIComponent(part);
			})
			.join('/');
	});
	const url = new URL(server(baseUrl) + target);
	if (/[^\x21-\x7e]/.test(key)) throw new Error('Invalid credential format');
	const headers = new Headers({ Accept: 'application/json' });
	headers.set('Authorization', 'Bearer ' + key);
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
		if (v != null)
			for (const item of Array.isArray(v) ? v : [v]) {
				if (item == null) continue;
				url.searchParams.append(k, String(item));
			}
	const archive =
		String(route.encoding) === 'stream'
			? await resolveFileInput(
					FileInputSchema.parse(Reflect.get(body as object, 'archive')),
					{ maxBytes: 256 * 1024 * 1024 },
				)
			: undefined;
	if (
		String(route.reply) === 'binary' &&
		headers.get('Accept') === 'application/json'
	)
		headers.set('Accept', '*/*');
	if (String(route.reply) === 'textFile')
		headers.set('Accept', 'text/plain, application/xml');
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
		const effective = bad ? 401 : status;
		const hint =
			effective >= 500 && route.riskLevel !== 'read'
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
		if (data && typeof data === 'object') {
			const code = codeOf(data);
			if (
				(data.success === false ||
					data.ok === false ||
					data.errorcode ||
					data.errorCode ||
					data.status === 'error' ||
					(data.error &&
						Object.keys(data).every((k) =>
							[
								'error',
								'code',
								'message',
								'status',
								'type',
								'details',
							].includes(k),
						))) &&
				code
			)
				throw failure(400, code);
		}
		return data;
	}
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body:
				String(route.encoding) === 'stream'
					? manifestStream(body, archive!.bytes)
					: body === undefined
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
			'ArgoCD connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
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
				});
			const raw = bytes.toString('utf8');
			if (/^\s*<(?:!doctype|html)/i.test(raw)) return;
			if (format === 'logs' && !raw.trim()) return;
			function frame(value: string) {
				const parsed = JSON.parse(value);
				return JSON.stringify(sanitize(parsed));
			}
			let cleaned = raw;
			if (format === 'logs') {
				try {
					cleaned = frame(raw);
				} catch {
					cleaned = raw.trim().split(/\r?\n/).map(frame).join('\n');
				}
			}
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
			if (!value || /^\s*<(?:!doctype|html)/i.test(value)) return;
			return value;
		}

		return sanitize(decode(await read(response)), 0, id);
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
	if (Reflect.get(value, 'kind') === 'Secret')
		return Object.fromEntries(
			fields
				.filter(([key]) =>
					[
						'kind',
						'namespace',
						'name',
						'uid',
						'group',
						'version',
						'health',
						'status',
						'parentRefs',
					].includes(key),
				)
				.map(([name, item]) => [name, sanitize(item, depth + 1, op)]),
		);

	return Object.fromEntries(
		fields
			.filter(([k, v]) => {
				if (['constructor', '__proto__', 'prototype'].includes(k)) return false;
				if (
					/^(?:kube_?config|connection_?string|connection_?uri|database_?url|client_?key_?data|private_?key_?data)$/i.test(
						k,
					)
				)
					return false;
				if (v === null || typeof v === 'boolean' || typeof v === 'number')
					return true;
				if (k === 'keyData' || k === 'execProviderConfig') return false;
				if (
					k === 'value' &&
					(Reflect.get(value, 'sensitive') === true ||
						Reflect.get(value, 'type') === 'password' ||
						Reflect.get(value, 'type') === 'secret')
				)
					return false;
				if (k === 'env' && Array.isArray(v)) return false;
				return !/^(?:password|bearerToken|accessToken|token|tlsClientCertKey|sshPrivateKey|clientSecret|secret|githubAppPrivateKey|gcpServiceAccountKey|azureWorkloadIdentityToken|helmPassCredentials|cookie|awsAuthConfig|execProviderConfig)$/i.test(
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

function manifestStream(body: unknown, bytes: Uint8Array) {
	const { query } = body as { query: object };
	const chunks: string[] = [];
	for (let start = 0; start < bytes.length; start += 65536)
		chunks.push(
			Buffer.from(bytes.subarray(start, start + 65536)).toString('base64'),
		);
	return (
		[{ query }, ...chunks.map((chunk) => ({ chunk: { chunk } }))]
			.map((x) => JSON.stringify(x))
			.join('\n') + '\n'
	);
}

const destinationFields = new Set([
	'repoURL',
	'repo',
	'proxy',
	'repoUrl',
	'proxyUrl',
]);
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
