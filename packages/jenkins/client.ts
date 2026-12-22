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
		.replace(/\/(?:job|view|computer|user|queue)\/.+$/, '');
	return url.origin + path;
}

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
	if (
		String(route.reply) === 'binary' &&
		headers.get('Accept') === 'application/json'
	)
		headers.set('Accept', '*/*');
	if (String(route.reply) === 'textFile')
		headers.set('Accept', 'text/plain, application/xml');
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
			'Jenkins connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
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
		if (
			dest.origin !== url.origin ||
			/\/(login|securityRealm|accessDenied)(?:[/?]|$)/i.test(dest.pathname)
		)
			return;
		await response.body?.cancel().catch(() => undefined);
		return { redirected: true };
	}
	if (
		!response.ok &&
		!(response.status === 303 && id === 'jobs.buildWithParameters')
	) {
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
			'Jenkins ' +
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
		if (
			id === 'jobs.build' ||
			id === 'jobs.buildWithParameters' ||
			id === 'builds.rebuild'
		) {
			const location = response.headers.get('location');
			if (![201, 303].includes(response.status) || !location) return;
			const queue = new URL(location, url);
			const match = /\/queue\/item\/(\d+)\/?$/.exec(queue.pathname);
			if (!match) return;
			return { queueId: Number(match[1]) };
		}
		const acceptsEmpty: readonly string[] = [];
		if (acceptsEmpty.includes(id)) {
			if (response.status === 204 || !response.body) return null;
			const raw = await read(response);
			return raw.trim() ? sanitize(JSON.parse(raw)) : null;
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
			const content = raw
				.replace(
					/((?:password|token|api[_-]?key|secret|authorization)\s*[:=]\s*)[^\r\n]+/gi,
					'$1[redacted]',
				)
				.replaceAll(key, '[redacted]');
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
			return value
				.replace(
					/((?:password|token|api[_-]?key|secret|authorization)\s*[:=]\s*)[^\r\n]+/gi,
					'$1[redacted]',
				)
				.replaceAll(key, '[redacted]');
		}

		const result = JSON.parse(await read(response));
		if (id === 'credentials.list')
			return {
				credentials: result.credentials?.map(
					(v: { id: string; typeName?: string }) => ({
						id: v.id,
						typeName: v.typeName,
					}),
				),
			}; // The endpoint schema projects only IDs and types.
		return sanitize(result);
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
	const sensitive = fields.some(
		([k, v]) =>
			/^(?:name|key)$/i.test(k) &&
			typeof v === 'string' &&
			/secret|password|token|credential|private.?key|api.?key|^env\./i.test(v),
	);

	return Object.fromEntries(
		fields
			.filter(([k, v]) => {
				if (['constructor', '__proto__', 'prototype'].includes(k)) return false;
				if (v === null || typeof v === 'boolean' || typeof v === 'number')
					return true;
				if (k === 'value' && sensitive) return false;
				return !/^(?:password|apiToken|privateKey|secret|secretKey|credentialValue|actions|encryptedValue|secretBytes|clientSecret)$/i.test(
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
