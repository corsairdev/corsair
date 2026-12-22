import { AuthMissingError } from 'corsair/core';
import { ApiError, FileInputSchema, resolveFileInput } from 'corsair/http';
import { routes } from './endpoints/routes';

// The documented headless upload bucket is separate from Dromo's authenticated API.
// Vendor-defined values are validated at the endpoint boundary. Open maps keep customer-defined fields.
async function sendFile(args: Record<string, unknown>) {
	const target = new URL(String(args.upload_url));
	if (
		target.origin !==
			'https://dromo-headless-imports-prod.s3.us-west-2.amazonaws.com' ||
		target.username ||
		target.password ||
		target.hash ||
		target.pathname === '/' ||
		!target.searchParams.get('X-Amz-Signature')
	)
		throw new Error('Invalid Dromo upload URL');
	const input = FileInputSchema.parse(
		args.file ?? { base64: args.content_base64 },
	);
	const source = await resolveFileInput(input, { maxBytes: 80_000_000 });
	if (!source.bytes.length) throw new Error('Missing Dromo upload bytes');
	let response: Response;
	try {
		response = await fetch(target.toString(), {
			method: 'PUT',
			body: new Uint8Array(source.bytes),
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(180000),
		});
	} catch {
		throw new Error(
			'Dromo storage connection failed. Check the outcome before retrying.',
		);
	}
	await response.body?.cancel().catch(() => undefined);
	if (!response.ok)
		throw new ApiError(
			{ method: 'PUT', url: 'imports.upload' },
			{
				status: response.status,
				ok: false,
				statusText: 'Storage rejected the upload',
				url: 'imports.upload',
				body: undefined,
			},
			'Dromo storage HTTP ' +
				response.status +
				(response.status >= 500 ? '. Check the outcome before retrying.' : ''),
			{ retryAfter: retryAfter(response) },
		);
	return { ok: true };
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
				throw new Error('Response too large');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts).toString('utf8');
	} finally {
		reader.releaseLock();
	}
}

// Preserve user-defined map keys even when they overlap an account field.
const credentialFields = new Set([
	'licensekey',
	'apikey',
	'password',
	'privatekey',
	'accesstoken',
	'clientsecret',
	'webhooksecret',
]);
const ownedMaps = new Set([
	'import_metadata',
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
			throw new Error('Invalid Dromo path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});

	const url = new URL('https://app.dromo.io' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('dromo', 'api_key');
	headers.set('X-Dromo-License-Key', '' + key);
	if (id === 'imports.upload') return sendFile(args);
	const flat =
		id === 'schemas.create' ||
		id === 'schemas.update' ||
		id === 'imports.create';
	const body = flat ? { ...fields } : fields.body;
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	for (const [k, value] of Object.entries(flat ? {} : fields)) {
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
			'Dromo connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		const code = await failureCode(response, key, headers);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'Dromo ' +
				id +
				(code ? ' failed with ' + code + ' (' : ' failed (') +
				response.status +
				')' +
				(route.riskLevel === 'read' || response.status < 500
					? ''
					: '. Check the outcome before retrying.'),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		if (route.empty) {
			const data = await read(response);
			return data.length === 0 ? null : undefined;
		}
		const text = await read(response);
		if (response.status === 204 && !text) return null;
		if (!text && (id === 'uploads.delete' || id === 'sessions.delete'))
			return null;
		const value: unknown = JSON.parse(text);
		if (id === 'schemas.list') return { schemas: scrub(value) };
		if (
			id === 'uploads.list' &&
			value &&
			typeof value === 'object' &&
			'data' in value &&
			Array.isArray(value.data)
		) {
			const { data, ...paging } = value;
			return {
				...(scrub(paging) as object),
				uploads: data.map((item) => ({
					id: item.id,
					filename: item.raw_upload?.filename,
					status: item.upload_status,
				})),
			};
		}
		if (
			id.startsWith('schemas.') &&
			value &&
			typeof value === 'object' &&
			'settings' in value &&
			value.settings &&
			typeof value.settings === 'object'
		) {
			for (const [name, address] of Object.entries(value.settings)) {
				if (
					!['webhookUrl', 'needsReviewWebhookUrl'].includes(name) ||
					typeof address !== 'string'
				)
					continue;
				const url = URL.parse(address);
				if (url?.password) {
					url.password = '***';
					Object.assign(value.settings, { [name]: url.href });
				}
			}
		}
		return scrub(value);
	} catch (error) {
		if (
			error instanceof ApiError ||
			(error instanceof Error && error.message === 'Response too large')
		)
			throw error;
		return undefined;
	}
}

// Only short machine codes are safe to expose. The server may echo credentials in free text.
function providerCode(
	value: unknown,
	key: string,
	headers: Headers,
): string | undefined {
	if (!value || typeof value !== 'object') return;
	const record = value as Record<string, unknown>;
	const detail =
		record.error ??
		(Array.isArray(record.errors) ? record.errors[0] : undefined);
	const error =
		detail && typeof detail === 'object'
			? (detail as Record<string, unknown>)
			: record;
	const code =
		error.code ??
		error.errorcode ??
		error.errorCode ??
		error.type ??
		record.code;
	if (typeof code !== 'string' && typeof code !== 'number') return;
	const token = String(code);
	if (!/^[A-Za-z0-9_.:-]{1,96}$/.test(token) || token.includes(key)) return;
	if (
		Object.values(Object.fromEntries(headers.entries())).some(
			(v) => v === token || v === 'Bearer ' + token,
		)
	)
		return;
	if (key.startsWith('{')) {
		try {
			if (Object.values(JSON.parse(key)).includes(token)) return;
		} catch {
			return;
		}
	}
	return token;
}
async function failureCode(response: Response, key: string, headers: Headers) {
	if (!response.body) return;
	const reader = response.body.getReader();
	try {
		let size = 0;
		const parts: Uint8Array[] = [];
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.byteLength;
			if (size > 16384) {
				await reader.cancel();
				return;
			}
			parts.push(chunk.value);
		}
		return providerCode(
			JSON.parse(Buffer.concat(parts).toString('utf8')),
			key,
			headers,
		);
	} catch {
		return;
	} finally {
		reader.releaseLock();
	}
}
