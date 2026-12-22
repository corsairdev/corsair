import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { routes } from './endpoints/routes';

const restrictedSettings = new Set([
	'primary_conninfo',
	'archive_command',
	'restore_command',
	'ssl_passphrase_command',
	'archive_cleanup_command',
	'recovery_end_command',
	'ssl_key_file',
	'ssl_password',
]);
// Vendor-defined values are validated at the endpoint boundary. Open maps keep customer-defined fields.
function safeConfiguration(data: unknown) {
	if (!data || typeof data !== 'object') return;
	if ('parameters' in data && Array.isArray(data.parameters))
		data.parameters = data.parameters.filter(
			(item) => !restrictedSettings.has(item?.name),
		);
	if (
		'postgresConfigurationParameters' in data &&
		data.postgresConfigurationParameters &&
		typeof data.postgresConfigurationParameters === 'object'
	) {
		data.postgresConfigurationParameters = Object.fromEntries(
			Object.entries(data.postgresConfigurationParameters).filter(
				([name]) => !restrictedSettings.has(name),
			),
		);
	}
	if ('configuration' in data) safeConfiguration(data.configuration);
	if ('branches' in data && Array.isArray(data.branches))
		data.branches.forEach(safeConfiguration);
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
	'apikey',
	'token',
	'accesstoken',
	'clientsecret',
	'password',
	'secret',
	'connectionstring',
	'preview',
	'privatekey',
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
			throw new Error('Invalid Xata path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});

	const url = new URL('https://api.xata.tech' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('xata', 'api_key');
	headers.set('Authorization', 'Bearer ' + key);
	const body =
		id === 'organizations.update' ? { name: fields.name } : fields.body;
	if (id === 'organizations.update') fields.name = undefined;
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
			'Xata connection failed.' +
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
			'Xata ' +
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
		if (
			!text &&
			(id === 'organizations.requestDeletion' || id === 'invitations.create')
		)
			return null;
		const raw: unknown = JSON.parse(text);
		if (id === 'keys.create' || id === 'organizations.createKey') {
			const receipt = z
				.looseObject({ key: z.looseObject({ token: z.string().optional() }) })
				.parse(raw);
			const clean = scrub(raw) as { key: Record<string, unknown> };
			if (receipt.key.token) clean.key.token = receipt.key.token;
			return clean;
		}
		const value = scrub(raw);
		if (value && typeof value === 'object') {
			if (id.startsWith('branches.') || id === 'backups.restore')
				safeConfiguration(value);
			if (
				id === 'organizations.limits' &&
				'maxBranchesPerProject' in value &&
				'maxInstancesPerBranch' in value
			)
				return {
					...value,
					max_branches: value.maxBranchesPerProject,
					max_instances: value.maxInstancesPerBranch,
				};
			if (id === 'catalog.instanceTypes' && 'instanceTypes' in value)
				return { instance_types: value.instanceTypes };
			if (
				id === 'catalog.images' ||
				id === 'catalog.regions' ||
				id === 'catalog.extensions'
			) {
				const field = id === 'catalog.regions' ? 'id' : 'name';
				const property = id.split('.')[1]!;
				const items = z
					.record(z.string(), z.array(z.record(z.string(), z.unknown())))
					.parse(value)[property];
				return { [property]: items?.map((row) => row[field]) };
			}
		}
		return value;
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
