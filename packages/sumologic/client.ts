export function deployment(raw: string) {
	const value = raw.trim().toLowerCase();
	if (/^(?:us1|us2|esc|au|ca|ch|de|eu|fed|jp|kr)$/.test(value)) return value;
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		throw new Error('Unknown Sumo Logic deployment');
	}
	const match =
		/^(?:service|api|app)(?:\.(us2|esc|au|ca|ch|de|eu|fed|jp|kr))?\.sumologic\.com$/.exec(
			url.hostname,
		);
	if (
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.port ||
		!match
	)
		throw new Error('Unknown Sumo Logic deployment');
	return match[1] ?? 'us1';
}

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
async function readBytes(response: Response) {
	if (!response.body) return Buffer.alloc(0);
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
		return Buffer.concat(parts);
	} finally {
		reader.releaseLock();
	}
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Record<string, unknown>,
): Promise<unknown> {
	const {
		oauth,
		key,
		accessId,
		region,
	}: { oauth: boolean; key: string; accessId: string; region: string } =
		JSON.parse(resolved);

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
	const code = deployment(region);
	const url = new URL(
		'https://api.' +
			(code === 'us1' ? '' : code + '.') +
			'sumologic.com/api' +
			target,
	);
	if (/[^\x21-\x7e]/.test(key)) throw new Error('Invalid credential format');
	const headers = new Headers({ Accept: 'application/json' });
	headers.set(
		'Authorization',
		oauth
			? 'Bearer ' + key
			: 'Basic ' + Buffer.from(accessId + ':' + key).toString('base64'),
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
	const commaSeparated: Record<string, string[]> = {
		'/v1/partitions': ['viewTypes'],
		'/v1/monitors/playbooksDetails': ['ids'],
		'/v1/threatIndicators': ['indicatorType', 'source'],
		'/v1/sourceTemplates': ['fleetIds'],
	};
	for (const k of commaSeparated[path] ?? []) {
		const values = fields[k];
		if (Array.isArray(values)) fields[k] = values.join(',');
	}
	if (String(route.encoding) === 'scim')
		headers.set('Content-Type', 'application/scim+json');
	if (String(route.reply) === 'binary')
		headers.set('Accept', 'application/pdf, image/png');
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
			'SumoLogic connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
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
			'SumoLogic ' +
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

	return Object.fromEntries(
		fields
			.filter(([k, v]) => {
				if (['constructor', '__proto__', 'prototype'].includes(k)) return false;
				if (v === null || typeof v === 'boolean' || typeof v === 'number')
					return true;

				return !/^(?:accessKey|accessKeySecret|clientSecret|secret|apiKey|webhookSecret|authorizationToken|privateKey|password|bearerToken|authToken|connectionUrl)$/i.test(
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
