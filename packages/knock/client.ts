// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.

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

class ResponseTooLarge extends Error {
	constructor() {
		super(
			'Response too large. The maximum is 128 MiB. Check the outcome before retrying a write.',
		);
	}
}
async function readBytes(response: Response) {
	const max = 128 * 1024 * 1024;
	if (Number(response.headers.get('content-length')) > max) {
		await response.body?.cancel().catch(() => undefined);
		throw new ResponseTooLarge();
	}
	const reader = response.body?.getReader();
	if (!reader) return Buffer.alloc(0);
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.byteLength;
			if (size > max) {
				await reader.cancel();
				throw new ResponseTooLarge();
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts);
	} finally {
		reader.releaseLock();
	}
}
async function read(response: Response) {
	return (await readBytes(response)).toString('utf8');
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
): Promise<unknown> {
	const route = routes[id];
	const { method, path } = route;
	const fields = { ...args };
	const target = path.replace(/\{([\w-]+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(value))
		)
			throw new Error('Invalid Knock path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const { key, region } = JSON.parse(resolved) as {
		key: string;
		region: string;
	};
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new Error('Invalid credential characters');
	const headers = new Headers({ Accept: 'application/json' });
	if (typeof fields.retryKey === 'string') {
		headers.set('Idempotency-Key', fields.retryKey);
		fields.retryKey = undefined;
	}
	const zone = region?.toLowerCase() || 'us';
	if (zone !== 'eu' && zone !== 'us')
		throw new Error('Use the us or eu Knock region.');
	const url = new URL(
		(zone === 'eu' ? 'https://api.eu.knock.app' : 'https://api.knock.app') +
			target,
	);
	headers.set('Authorization', 'Bearer ' + key);
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	function append(name: string, value: unknown) {
		if (value == null) return;
		if (Array.isArray(value)) {
			value.forEach((v, i) =>
				append(name + '[' + (typeof v === 'object' ? i : '') + ']', v),
			);
			return;
		}
		if (typeof value === 'object') {
			for (const [k, v] of Object.entries(value))
				append(name + '[' + k + ']', v);
			return;
		}
		url.searchParams.append(name, String(value));
	}
	for (const [k, v] of Object.entries(fields))
		append(k.replace(/\[\]$/, ''), v);
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: body === undefined ? undefined : JSON.stringify(body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'Knock connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		const code = await errorCode(response);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'Knock ' +
				id +
				' failed (' +
				response.status +
				')' +
				(code ? ' ' + code : '') +
				(route.riskLevel !== 'read' && response.status >= 500
					? '. Check the outcome before retrying.'
					: ''),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		if (route.empty && (!response.body || response.status === 204)) return null;
		if (route.empty) {
			const data = await read(response);
			if (!data.trim()) return null;
			return project(id, JSON.parse(data));
		}
		const text = await read(response);
		const failures = Array.from(response.headers)
			.filter(([name]) => name.startsWith('x-ratelimited-'))
			.flatMap(([name, value]) =>
				value
					.split(',')
					.map((x) => x.trim())
					.filter(Boolean)
					.map((id) => ({
						id,
						code: 'rate_limited' as const,
						parameter: name.slice(14),
					})),
			);
		if (failures.length) {
			const rows = project(id, JSON.parse(text));
			if (
				rows &&
				typeof rows === 'object' &&
				!Array.isArray(rows) &&
				'id' in rows
			)
				return { ...rows, failures };
			const failed = new Set(failures.map((x) => x.id));
			const successful = Array.isArray(rows)
				? rows.filter(
						(item) =>
							(typeof item?.id === 'string' || typeof item?.id === 'number') &&
							!failed.has(String(item.id)),
					)
				: [];
			if (!successful.length)
				throw new Error('Partial batch failure. No items confirmed.');
			return { successful, failures };
		}
		return project(id, JSON.parse(text));
	} catch (error) {
		if (error instanceof ResponseTooLarge) throw error;
		if (
			error instanceof Error &&
			error.message.startsWith('Partial batch failure')
		)
			throw error;
		return undefined;
	}
}
function fixedCode(value: unknown): string | undefined {
	return (typeof value === 'string' || typeof value === 'number') &&
		/^[a-zA-Z0-9_.:-]{1,96}$/.test(String(value))
		? String(value)
		: undefined;
}
function details(payload: unknown) {
	const obj =
		payload && typeof payload === 'object'
			? (payload as Record<string, unknown>)
			: {};
	const item = Array.isArray(obj.errors) ? obj.errors[0] : undefined;
	const error =
		obj.error && typeof obj.error === 'object'
			? (obj.error as Record<string, unknown>)
			: undefined;
	const code = fixedCode(
		obj.errorcode ??
			obj.code ??
			obj.errorCode ??
			obj['error-code'] ??
			item?.code ??
			error?.code ??
			obj.type,
	);
	const type = fixedCode(item?.type);
	return [...new Set([code, type].filter(Boolean))].join(' ');
}
async function errorCode(response: Response) {
	try {
		return details(JSON.parse(await read(response)));
	} catch {
		return '';
	}
}

// Only provider-owned paths carry credentials. A star selects each item of a documented array.
const protectedFields: Readonly<Record<string, readonly string[]>> = {
	'messages.batchGetContents': [
		'*.data.connection.incoming_webhook',
		'items.*.data.connection.incoming_webhook',
	],
	'messages.getContents': ['data.connection.incoming_webhook'],
	'objects.get': ['channel_data'],
	'objects.list': ['entries.*.channel_data'],
	'objects.set': ['channel_data'],
	'users.get': ['channel_data'],
	'users.identify': ['channel_data'],
	'users.list': ['entries.*.channel_data'],
};

// Payloads vary by endpoint. Traverse only the fields named by that endpoint's schema.
function visit(
	value: unknown,
	path: string[],
	action: 'hide' | 'mask' | 'check',
): void {
	if (!value || typeof value !== 'object') return;
	const [field, ...rest] = path;
	if (!field) return;
	if (field === '*') {
		if (Array.isArray(value))
			for (const item of value) visit(item, rest, action);
		return;
	}
	if (!Object.hasOwn(value, field)) return;
	const obj = value as Record<string, unknown>;
	if (rest.length) {
		visit(obj[field], rest, action);
		return;
	}
	if (action === 'hide') Reflect.deleteProperty(obj, field);
}
function project(id: string, value: unknown) {
	for (const path of protectedFields[id] ?? [])
		visit(value, path.split('.'), 'hide');

	return value;
}
