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
	// Keep installation prefixes even when they contain an api or admin segment.
	const path = u.pathname.replace(/\/+$/, '');
	const suffix = path.match(/^(.*)\/admin(?:\/.*)?$/);
	const root = path.endsWith('/api')
		? path.slice(0, -4)
		: (suffix?.[1] ?? path);
	return u.origin + root + '/api';
}
// Strapi uses qs syntax. Field names are defined by the customer's content types.
// Nested filters can be objects, lists or scalar parameters.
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
// Error bodies are untrusted. Only a checked string or numeric code can reach the caller.
// The route selects the JSON shape. Its schema validates this value before use.
type ErrorField = unknown;
function errorCode(text: string, credential: string) {
	try {
		const data: {
			code?: ErrorField;
			error?: {
				code?: ErrorField;
				name?: ErrorField;
				details?: { errors?: { path?: ErrorField }[] };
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

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	credential: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	// The serializer handles the distinct input object of each operation.
	args: Record<string, unknown>,
	// The caller selects the response schema after the transport returns.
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
			// Upload inputs can be links or inline data, checked by FileInputSchema below.
			file: unknown;
			folder?: number | null;
			fileInfo?: object;
		};
		const file = await resolveFileInput(FileInputSchema.parse(data.file), {
			maxBytes: 25 * 1024 * 1024,
		});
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
		// The server can send any JSON shape, including an invalid response.
		const decoded: unknown = JSON.parse(text);
		if (
			(id === 'collections.createDraft' || id === 'collections.saveDraft') &&
			decoded &&
			typeof decoded === 'object'
		) {
			const document = 'data' in decoded ? decoded.data : null;
			if (
				!document ||
				typeof document !== 'object' ||
				!('publishedAt' in document) ||
				document.publishedAt !== null
			) {
				// The write already landed. Keep its receipt and flag possible publication.
				return {
					...decoded,
					publicationWarning:
						'This document may already be published. Check its status before retrying.',
				};
			}
		}
		return decoded;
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
