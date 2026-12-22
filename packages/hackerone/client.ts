import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

const multipart = new Set<string>([
	'programs.uploadPolicyAttachments',
	'assets.importCsv',
	'assets.attachScreenshot',
	'reports.uploadAttachments',
]);
const binaryDownloads = new Set<string>(['reports.generatePdf']);
const binaryUploads = new Set<string>([]);
function encodePayload(id: string, body: unknown, headers: Headers) {
	if (body === undefined) return;
	if (binaryUploads.has(id)) {
		const file = body as { contentType: string; contentBase64: string };
		headers.set('Content-Type', file.contentType);
		return Buffer.from(file.contentBase64, 'base64');
	}
	if (!multipart.has(id)) return JSON.stringify(body);
	headers.delete('Content-Type');
	const form = new FormData();
	for (const [key, input] of Object.entries(body as Record<string, unknown>)) {
		if (input == null) continue;
		for (const value of Array.isArray(input) ? input : [input]) {
			if (value && typeof value === 'object' && 'contentBase64' in value) {
				const file = value as {
					contentType: string;
					contentBase64: string;
					fileName: string;
				};
				form.append(
					key,
					new Blob([Buffer.from(file.contentBase64, 'base64')], {
						type: file.contentType,
					}),
					file.fileName,
				);
			} else
				form.append(
					key,
					typeof value === 'object' ? JSON.stringify(value) : String(value),
				);
		}
	}
	return form;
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
	'apitoken',
	'apikey',
	'password',
	'webhooksecret',
	'signingsecret',
	'accesstoken',
	'clientsecret',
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
	encoded: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
): Promise<unknown> {
	const { key, username }: { key: string; username: string } =
		JSON.parse(encoded);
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
			throw new Error('Invalid HackerOne path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});

	const url = new URL('https://api.hackerone.com/v1' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('hackerone', 'api_key');
	if (!/^[!-~]+$/.test(username) || username.includes(':'))
		throw new Error('Invalid API identifier');
	headers.set(
		'Authorization',
		'Basic ' + Buffer.from(username + ':' + key).toString('base64'),
	);
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		if (k === 'filter[custom_fields][]' && Array.isArray(value)) {
			for (const field of value)
				for (const [name, item] of Object.entries(field))
					url.searchParams.append(k + '[' + name + ']', String(item));
			continue;
		}
		for (const item of Array.isArray(value) ? value : [value])
			if (item != null)
				url.searchParams.append(
					k,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
	}

	if (binaryDownloads.has(id)) headers.set('Accept', '*/*');
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: encodePayload(id, body, headers),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(180000),
		});
	} catch {
		throw new Error(
			'HackerOne connection failed.' +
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
			'HackerOne ' +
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
		const bytes = await read(response);
		if (binaryDownloads.has(id))
			return {
				contentBase64: bytes.toString('base64'),
				contentType:
					response.headers.get('content-type') || 'application/octet-stream',
			};
		const text = bytes.toString('utf8');
		return scrub(JSON.parse(text));
	} catch {
		return undefined;
	}
}
