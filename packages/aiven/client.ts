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
			error?: { code?: unknown };
		} = JSON.parse(text);
		const code = data.error?.code ?? data.code;
		if (typeof code !== 'string' && typeof code !== 'number') return '';
		const value = String(code);
		return /^[A-Za-z0-9_.:-]{1,96}$/.test(value) && value !== credential
			? ' ' + value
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
// These particular configuration objects are opaque per provider and may contain credentials.
// https://aiven.io/docs/tools/api/secret-redaction
const credentialPaths: Partial<Record<keyof typeof routes, readonly string[]>> =
	{
		'services.create': [
			'service.connection_info',
			'service.connection_pools.connection_uri',
			'service.service_uri',
			'service.service_uri_params',
			'service.users.access_key',
			'service.users.password',
			'service.user_config',
			'service.service_integrations.user_config',
			'service.service_integrations.integration_config',
		],
		'services.list': [
			'services.connection_info',
			'services.connection_pools.connection_uri',
			'services.service_uri',
			'services.service_uri_params',
			'services.users.access_key',
			'services.users.password',
			'services.user_config',
			'services.service_integrations.user_config',
			'services.service_integrations.integration_config',
		],
		'services.get': [
			'service.connection_info',
			'service.connection_pools.connection_uri',
			'service.service_uri',
			'service.service_uri_params',
			'service.users.access_key',
			'service.users.password',
			'service.user_config',
			'service.service_integrations.user_config',
			'service.service_integrations.integration_config',
		],
		'services.update': [
			'service.connection_info',
			'service.connection_pools.connection_uri',
			'service.service_uri',
			'service.service_uri_params',
			'service.users.access_key',
			'service.users.password',
			'service.user_config',
			'service.service_integrations.user_config',
			'service.service_integrations.integration_config',
		],
		'services.createUser': ['user.access_key', 'user.password'],
		'services.getUser': ['user.access_key', 'user.password'],
		'clickHouse.createUser': ['user.password'],
		'clickHouse.listUser': ['users.password'],
		'integrations.listEndpoint': [
			'service_integration_endpoints.endpoint_config',
			'service_integration_endpoints.user_config',
		],
		'integrations.list': [
			'service_integrations.integration_config',
			'service_integrations.user_config',
		],
		'integrations.getEndpoint': [
			'service_integration_endpoint.endpoint_config',
			'service_integration_endpoint.user_config',
		],
		'integrations.get': [
			'service_integration.integration_config',
			'service_integration.user_config',
		],
		'integrations.createEndpoint': [
			'service_integration_endpoint.endpoint_config',
			'service_integration_endpoint.user_config',
		],
		'integrations.create': [
			'service_integration.integration_config',
			'service_integration.user_config',
		],
		'integrations.updateEndpoint': [
			'service_integration_endpoint.endpoint_config',
			'service_integration_endpoint.user_config',
		],
		'integrations.update': [
			'service_integration.integration_config',
			'service_integration.user_config',
		],
	};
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
	const key = credential;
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
			throw new Error('Invalid Aiven path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const url = new URL('https://api.aiven.io/v1' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('aiven', 'api_key');
	headers.set('Authorization', 'Bearer ' + key);
	const body = fields.body;
	// Aiven escapes punctuation in a few example keys. Only translate those schema fields.
	if (body && typeof body === 'object') {
		const aliases: Record<string, string> =
			id === 'kafka.createQuota'
				? { 'client\\-id': 'client-id' }
				: id === 'kafkaMirrorMaker.createReplicationFlow' ||
						id === 'kafkaMirrorMaker.patchReplicationFlow'
					? {
							'topics\\.exclude': 'topics.exclude',
							'topics\\.blacklist': 'topics.blacklist',
						}
					: {};
		for (const [name, field] of Object.entries(aliases)) {
			if (!Object.hasOwn(body, name)) continue;
			if (Object.hasOwn(body, field))
				throw new Error('Duplicate field body.' + field);
			Reflect.set(body, field, Reflect.get(body, name));
			Reflect.deleteProperty(body, name);
		}
	}
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		for (const item of Array.isArray(value) ? value : [value])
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
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'Aiven connection failed.' +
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
			'Aiven ' +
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
