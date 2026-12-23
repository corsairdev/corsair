import { FileInputSchema, resolveFileInput } from 'corsair/http';

function server(value: string) {
	const invalid = new Error('Enter the HTTPS site URL, without credentials.');
	if (/[\\\u0000-\u001f]/.test(value)) throw invalid;
	let u: URL;
	try {
		u = new URL(value);
	} catch {
		throw invalid;
	}
	if (
		u.username ||
		u.password ||
		!(
			u.protocol === 'https:' ||
			(u.protocol === 'http:' &&
				['localhost', '127.0.0.1', '[::1]'].includes(u.hostname))
		)
	)
		throw invalid;
	return (
		u.origin +
		u.pathname.replace(/\/(?:admin|api)(?:\/.*)?$/, '').replace(/\/+$/, '') +
		'/api'
	);
}
// Strapi uses qs syntax. Field names are defined by the customer's content types.
function append(url: URL, name: string, value: unknown, depth = 0): void {
	if (value === undefined) return;
	if (value === null || depth > 12)
		throw new Error('Invalid nested query at ' + name.split('[')[0]);
	if (typeof value === 'object') {
		for (const [k, v] of Object.entries(value)) {
			if (
				/[\[\]]/.test(k) ||
				['__proto__', 'prototype', 'constructor'].includes(k)
			)
				throw new Error('Invalid query field');
			append(url, name + '[' + k + ']', v, depth + 1);
		}
	} else url.searchParams.append(name, String(value));
}

import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

// Surface only the provider's short machine code. Error messages can echo credentials.
function errorCode(text: string, credential: string) {
	try {
		const data: {
			code?: unknown;
			id?: unknown;
			status?: unknown;
			type?: unknown;
			name?: unknown;
			error?: {
				code?: unknown;
				name?: unknown;
				details?: { errors?: { path?: unknown }[] };
			};
		} = JSON.parse(text);
		const code = data.error?.name ?? data.error?.code ?? data.code;
		if (typeof code !== 'string' && typeof code !== 'number') return '';
		const value = String(code);
		const path = data.error?.details?.errors?.[0]?.path;
		const suffix =
			Array.isArray(path) &&
			path.length <= 12 &&
			path.every(
				(x) => /^[a-zA-Z0-9_-]{1,64}$/.test(String(x)) && x !== credential,
			)
				? ' at ' + path.join('.')
				: '';

		return /^[A-Za-z0-9_.:-]{1,96}$/.test(value) && value !== credential
			? ' ' + value + suffix
			: '';
	} catch {
		return '';
	}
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
				throw new RangeError('Response too large (25 MiB limit)');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts).toString('utf8');
	} finally {
		reader.releaseLock();
	}
}

// Only these response paths contain provider credentials. Array entries follow the
// same contract. Do not search customer-defined maps, headers or text for secrets.
const credentialPaths: Partial<Record<keyof typeof routes, readonly string[]>> =
	{};
function omitCredentials(id: keyof typeof routes, value: unknown): unknown {
	function omit(
		node: unknown,
		parts: string[],
		index: number,
		depth: number,
	): void {
		if (depth > 48) throw new Error('Response too deep');
		if (Array.isArray(node)) {
			for (const item of node) omit(item, parts, index, depth + 1);
			return;
		}
		const key = parts[index];
		if (!node || typeof node !== 'object' || !key || !Object.hasOwn(node, key))
			return;
		if (index === parts.length - 1) {
			Reflect.deleteProperty(node, key);
			return;
		}
		omit(Reflect.get(node, key), parts, index + 1, depth + 1);
	}
	for (const path of credentialPaths[id] ?? [])
		omit(value, path.split('.'), 0, 0);
	return value;
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	credential: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
): Promise<unknown> {
	const { key, baseUrl } = JSON.parse(credential) as {
		key: string;
		baseUrl: string;
	};
	const route = routes[id];
	const { method, path } = route;
	const fields = { ...args };
	if (id === 'collections.createDraft' || id === 'collections.saveDraft') {
		const types = (await send(credential, 'contentTypes.list', {
			kind: 'collectionType',
		})) as {
			data?: Array<{
				schema?: { pluralName?: string; draftAndPublish?: boolean };
			}>;
		};
		if (
			!Array.isArray(types?.data) ||
			!types.data.some(
				(t) =>
					t?.schema?.pluralName === args.contentType &&
					t.schema?.draftAndPublish === true,
			)
		)
			throw new Error('Draft & Publish must be enabled for this collection.');
		fields.status = 'draft';
	}
	const target = path.replace(/\{([\w-]+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(value))
		)
			throw new Error('Invalid Strapi path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const url = new URL(server(baseUrl) + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('strapi', 'api_key');
	headers.set('Authorization', 'Bearer ' + key);
	const body = fields.body;
	fields.body = undefined;
	for (const [k, value] of Object.entries(fields)) append(url, k, value);
	let payload: string | FormData | undefined;
	if (id === 'media.upload' || id === 'media.replace') {
		const data = body as {
			file: unknown;
			folder?: number | null;
			fileInfo?: object;
		};
		const file = await resolveFileInput(FileInputSchema.parse(data.file));
		const form = new FormData();
		form.append('files', file.file, file.filename);
		// New uploads take the folder separately. The literal "null" selects the library root.
		if (id === 'media.upload' && data.folder !== undefined)
			form.append('folder', String(data.folder));
		if (data.fileInfo) form.append('fileInfo', JSON.stringify(data.fileInfo));
		payload = form;
	} else if (body !== undefined) {
		headers.set('Content-Type', 'application/json');
		payload = JSON.stringify(body);
	}
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: payload,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'Strapi connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		const code = errorCode(await read(response).catch(() => ''), key);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'Strapi ' +
				id +
				' failed (' +
				response.status +
				')' +
				code +
				(response.status < 500 || route.riskLevel === 'read'
					? ''
					: '. Check the outcome before retrying.'),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		const text = await read(response);
		if (!text && route.empty) return null;
		const decoded: unknown = JSON.parse(text);
		return omitCredentials(id, decoded);
	} catch (error) {
		if (error instanceof RangeError) {
			if (route.riskLevel === 'read') throw error;
			throw new RangeError(
				id + ': ' + error.message + '. Check the outcome before retrying.',
			);
		}
		return undefined;
	}
}
