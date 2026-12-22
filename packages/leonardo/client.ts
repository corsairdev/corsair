import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { routes } from './endpoints/routes';

async function transfer(value: unknown, file: unknown, downloadIndex: unknown) {
	if (file !== undefined) {
		const source = z
			.object({
				contentBase64: z.string(),
				fileName: z.string(),
				contentType: z.string(),
			})
			.parse(file);
		const slot = z
			.object({ fields: z.string(), url: z.string() })
			.parse(Object.values(z.record(z.string(), z.unknown()).parse(value))[0]);
		const url = new URL(slot.url);
		if (
			url.protocol !== 'https:' ||
			url.username ||
			url.password ||
			url.port ||
			!/(^|\.)s3(?:[.-][a-z0-9-]+)?\.amazonaws\.com$/.test(url.hostname)
		)
			throw new Error('Unrecognized upload host');
		const form = new FormData();
		for (const [k, v] of Object.entries(
			z.record(z.string(), z.string()).parse(JSON.parse(slot.fields)),
		))
			form.set(k, v);
		form.set(
			'file',
			new Blob([Buffer.from(source.contentBase64, 'base64')], {
				type: source.contentType,
			}),
			source.fileName,
		);
		const r = await fetch(url.toString(), {
			method: 'POST',
			body: form,
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(180000),
		});
		await r.body?.cancel();
		if (!r.ok) throw new Error('Storage upload failed');
	}
	if (typeof downloadIndex === 'number') {
		const item = z
			.object({
				generations_by_pk: z.object({
					generated_images: z.array(z.object({ url: z.string() })),
				}),
			})
			.parse(value).generations_by_pk.generated_images[downloadIndex];
		if (!item) throw new Error('Missing image');
		const url = new URL(item.url);
		if (
			url.origin !== 'https://cdn.leonardo.ai' ||
			url.username ||
			url.password
		)
			throw new Error('Unrecognized download host');
		const r = await fetch(url.toString(), {
			method: 'GET',
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(120000),
		});
		if (!r.ok) throw new Error('Image download failed');
		const bytes = await read(r);
		if (!bytes.length) throw new Error('Missing image');
		return {
			...z.record(z.string(), z.unknown()).parse(value),
			download: {
				contentType:
					r.headers.get('content-type') || 'application/octet-stream',
				contentBase64: bytes.toString('base64'),
			},
		};
	}
	return value;
}

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

async function read(response: Response) {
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

// Preserve user-defined map keys even when they overlap an account field.
const credentialFields = new Set([
	'apikey',
	'apitoken',
	'callbackapikey',
	'accesstoken',
]);
const ownedMaps = new Set([
	'metadata',
	'labels',
	'tags',
	'properties',
	'preferences',
	'custom_fields',
	'custom_attributes',
	'answerPartsValues',
	'customFields',
	'attributes',
]);
function scrub(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(scrub);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key, field]) => {
				if (['__proto__', 'prototype', 'constructor'].includes(key))
					return false;
				if (
					field == null ||
					typeof field === 'boolean' ||
					typeof field === 'number'
				)
					return true;
				return !credentialFields.has(key.toLowerCase().replace(/[_-]/g, ''));
			})
			.map(([key, field]) => [key, ownedMaps.has(key) ? field : scrub(field)]),
	);
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	key: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
): Promise<unknown> {
	const route = routes[id];
	const { method, path } = route;
	const fields = { ...args };
	const target = path.replace(/\{(\w+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(value))
		)
			throw new Error('Invalid Leonardo path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});

	const url = new URL('https://cloud.leonardo.ai/api/rest' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('leonardo', 'api_key');
	headers.set('Authorization', 'Bearer ' + key);
	const { file, downloadIndex } = fields;
	fields.file = undefined;
	fields.downloadIndex = undefined;
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		for (const item of Array.isArray(value) ? value : [value])
			if (item != null)
				url.searchParams.append(
					k,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
	}

	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: body === undefined ? undefined : JSON.stringify(body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(180000),
		});
	} catch {
		throw new Error(
			'Leonardo connection failed.' +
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
			'Leonardo ' +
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
		const text = (await read(response)).toString('utf8');
		const value: unknown = JSON.parse(text);
		if (id.startsWith('blueprint') && Array.isArray(value))
			throw new Error('Leonardo blueprint request failed');
		if (
			id === 'generations.sync' &&
			value &&
			typeof value === 'object' &&
			'generateSync' in value
		)
			return scrub(value.generateSync);
		return scrub(await transfer(value, file, downloadIndex));
	} catch {
		return undefined;
	}
}
