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
			errors?: { error_code?: ErrorField }[];
			code?: ErrorField;
			error?: { code?: ErrorField };
		} = JSON.parse(text);
		const code = data.errors?.[0]?.error_code ?? data.error?.code ?? data.code;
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
// Opaque endpoint_config can contain vendor-specific credentials. Keep unrelated user_config values.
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
			'service.service_integrations.integration_config',
			'service.user_config.password',
			'service.user_config.admin_password',
			'service.user_config.secret',
			'service.user_config.token',
			'service.user_config.access_key',
			'service.user_config.secret_key',
			'service.user_config.private_key',
			'service.user_config.api_key',
			'service.user_config.client_secret',
			'service.user_config.migration.password',
			'service.user_config.migration.uri',
			'service.user_config.migration.connection_uri',
			'service.user_config.pg_service_uri',
			'service.user_config.opensearch_dashboards.opensearch_password',
			'service.service_integrations.user_config.password',
			'service.service_integrations.user_config.admin_password',
			'service.service_integrations.user_config.secret',
			'service.service_integrations.user_config.token',
			'service.service_integrations.user_config.access_key',
			'service.service_integrations.user_config.secret_key',
			'service.service_integrations.user_config.private_key',
			'service.service_integrations.user_config.api_key',
			'service.service_integrations.user_config.client_secret',
			'service.service_integrations.user_config.migration.password',
			'service.service_integrations.user_config.migration.uri',
			'service.service_integrations.user_config.migration.connection_uri',
			'service.service_integrations.user_config.pg_service_uri',
			'service.service_integrations.user_config.opensearch_dashboards.opensearch_password',
		],
		'services.list': [
			'services.connection_info',
			'services.connection_pools.connection_uri',
			'services.service_uri',
			'services.service_uri_params',
			'services.users.access_key',
			'services.users.password',
			'services.service_integrations.integration_config',
			'services.user_config.password',
			'services.user_config.admin_password',
			'services.user_config.secret',
			'services.user_config.token',
			'services.user_config.access_key',
			'services.user_config.secret_key',
			'services.user_config.private_key',
			'services.user_config.api_key',
			'services.user_config.client_secret',
			'services.user_config.migration.password',
			'services.user_config.migration.uri',
			'services.user_config.migration.connection_uri',
			'services.user_config.pg_service_uri',
			'services.user_config.opensearch_dashboards.opensearch_password',
			'services.service_integrations.user_config.password',
			'services.service_integrations.user_config.admin_password',
			'services.service_integrations.user_config.secret',
			'services.service_integrations.user_config.token',
			'services.service_integrations.user_config.access_key',
			'services.service_integrations.user_config.secret_key',
			'services.service_integrations.user_config.private_key',
			'services.service_integrations.user_config.api_key',
			'services.service_integrations.user_config.client_secret',
			'services.service_integrations.user_config.migration.password',
			'services.service_integrations.user_config.migration.uri',
			'services.service_integrations.user_config.migration.connection_uri',
			'services.service_integrations.user_config.pg_service_uri',
			'services.service_integrations.user_config.opensearch_dashboards.opensearch_password',
		],
		'services.get': [
			'service.connection_info',
			'service.connection_pools.connection_uri',
			'service.service_uri',
			'service.service_uri_params',
			'service.users.access_key',
			'service.users.password',
			'service.service_integrations.integration_config',
			'service.user_config.password',
			'service.user_config.admin_password',
			'service.user_config.secret',
			'service.user_config.token',
			'service.user_config.access_key',
			'service.user_config.secret_key',
			'service.user_config.private_key',
			'service.user_config.api_key',
			'service.user_config.client_secret',
			'service.user_config.migration.password',
			'service.user_config.migration.uri',
			'service.user_config.migration.connection_uri',
			'service.user_config.pg_service_uri',
			'service.user_config.opensearch_dashboards.opensearch_password',
			'service.service_integrations.user_config.password',
			'service.service_integrations.user_config.admin_password',
			'service.service_integrations.user_config.secret',
			'service.service_integrations.user_config.token',
			'service.service_integrations.user_config.access_key',
			'service.service_integrations.user_config.secret_key',
			'service.service_integrations.user_config.private_key',
			'service.service_integrations.user_config.api_key',
			'service.service_integrations.user_config.client_secret',
			'service.service_integrations.user_config.migration.password',
			'service.service_integrations.user_config.migration.uri',
			'service.service_integrations.user_config.migration.connection_uri',
			'service.service_integrations.user_config.pg_service_uri',
			'service.service_integrations.user_config.opensearch_dashboards.opensearch_password',
		],
		'services.update': [
			'service.connection_info',
			'service.connection_pools.connection_uri',
			'service.service_uri',
			'service.service_uri_params',
			'service.users.access_key',
			'service.users.password',
			'service.service_integrations.integration_config',
			'service.user_config.password',
			'service.user_config.admin_password',
			'service.user_config.secret',
			'service.user_config.token',
			'service.user_config.access_key',
			'service.user_config.secret_key',
			'service.user_config.private_key',
			'service.user_config.api_key',
			'service.user_config.client_secret',
			'service.user_config.migration.password',
			'service.user_config.migration.uri',
			'service.user_config.migration.connection_uri',
			'service.user_config.pg_service_uri',
			'service.user_config.opensearch_dashboards.opensearch_password',
			'service.service_integrations.user_config.password',
			'service.service_integrations.user_config.admin_password',
			'service.service_integrations.user_config.secret',
			'service.service_integrations.user_config.token',
			'service.service_integrations.user_config.access_key',
			'service.service_integrations.user_config.secret_key',
			'service.service_integrations.user_config.private_key',
			'service.service_integrations.user_config.api_key',
			'service.service_integrations.user_config.client_secret',
			'service.service_integrations.user_config.migration.password',
			'service.service_integrations.user_config.migration.uri',
			'service.service_integrations.user_config.migration.connection_uri',
			'service.service_integrations.user_config.pg_service_uri',
			'service.service_integrations.user_config.opensearch_dashboards.opensearch_password',
		],
		'services.createUser': ['user.access_key'],
		'services.getUser': ['user.access_key', 'user.password'],
		'clickHouse.listUser': ['users.password'],
		'integrations.listEndpoint': [
			'service_integration_endpoints.endpoint_config',
			'service_integration_endpoints.user_config.password',
			'service_integration_endpoints.user_config.admin_password',
			'service_integration_endpoints.user_config.secret',
			'service_integration_endpoints.user_config.token',
			'service_integration_endpoints.user_config.access_key',
			'service_integration_endpoints.user_config.secret_key',
			'service_integration_endpoints.user_config.private_key',
			'service_integration_endpoints.user_config.api_key',
			'service_integration_endpoints.user_config.client_secret',
			'service_integration_endpoints.user_config.migration.password',
			'service_integration_endpoints.user_config.migration.uri',
			'service_integration_endpoints.user_config.migration.connection_uri',
			'service_integration_endpoints.user_config.pg_service_uri',
			'service_integration_endpoints.user_config.opensearch_dashboards.opensearch_password',
		],
		'integrations.list': [
			'service_integrations.integration_config',
			'service_integrations.user_config.password',
			'service_integrations.user_config.admin_password',
			'service_integrations.user_config.secret',
			'service_integrations.user_config.token',
			'service_integrations.user_config.access_key',
			'service_integrations.user_config.secret_key',
			'service_integrations.user_config.private_key',
			'service_integrations.user_config.api_key',
			'service_integrations.user_config.client_secret',
			'service_integrations.user_config.migration.password',
			'service_integrations.user_config.migration.uri',
			'service_integrations.user_config.migration.connection_uri',
			'service_integrations.user_config.pg_service_uri',
			'service_integrations.user_config.opensearch_dashboards.opensearch_password',
		],
		'integrations.getEndpoint': [
			'service_integration_endpoint.endpoint_config',
			'service_integration_endpoint.user_config.password',
			'service_integration_endpoint.user_config.admin_password',
			'service_integration_endpoint.user_config.secret',
			'service_integration_endpoint.user_config.token',
			'service_integration_endpoint.user_config.access_key',
			'service_integration_endpoint.user_config.secret_key',
			'service_integration_endpoint.user_config.private_key',
			'service_integration_endpoint.user_config.api_key',
			'service_integration_endpoint.user_config.client_secret',
			'service_integration_endpoint.user_config.migration.password',
			'service_integration_endpoint.user_config.migration.uri',
			'service_integration_endpoint.user_config.migration.connection_uri',
			'service_integration_endpoint.user_config.pg_service_uri',
			'service_integration_endpoint.user_config.opensearch_dashboards.opensearch_password',
		],
		'integrations.get': [
			'service_integration.integration_config',
			'service_integration.user_config.password',
			'service_integration.user_config.admin_password',
			'service_integration.user_config.secret',
			'service_integration.user_config.token',
			'service_integration.user_config.access_key',
			'service_integration.user_config.secret_key',
			'service_integration.user_config.private_key',
			'service_integration.user_config.api_key',
			'service_integration.user_config.client_secret',
			'service_integration.user_config.migration.password',
			'service_integration.user_config.migration.uri',
			'service_integration.user_config.migration.connection_uri',
			'service_integration.user_config.pg_service_uri',
			'service_integration.user_config.opensearch_dashboards.opensearch_password',
		],
		'integrations.createEndpoint': [
			'service_integration_endpoint.endpoint_config',
			'service_integration_endpoint.user_config.password',
			'service_integration_endpoint.user_config.admin_password',
			'service_integration_endpoint.user_config.secret',
			'service_integration_endpoint.user_config.token',
			'service_integration_endpoint.user_config.access_key',
			'service_integration_endpoint.user_config.secret_key',
			'service_integration_endpoint.user_config.private_key',
			'service_integration_endpoint.user_config.api_key',
			'service_integration_endpoint.user_config.client_secret',
			'service_integration_endpoint.user_config.migration.password',
			'service_integration_endpoint.user_config.migration.uri',
			'service_integration_endpoint.user_config.migration.connection_uri',
			'service_integration_endpoint.user_config.pg_service_uri',
			'service_integration_endpoint.user_config.opensearch_dashboards.opensearch_password',
		],
		'integrations.create': [
			'service_integration.integration_config',
			'service_integration.user_config.password',
			'service_integration.user_config.admin_password',
			'service_integration.user_config.secret',
			'service_integration.user_config.token',
			'service_integration.user_config.access_key',
			'service_integration.user_config.secret_key',
			'service_integration.user_config.private_key',
			'service_integration.user_config.api_key',
			'service_integration.user_config.client_secret',
			'service_integration.user_config.migration.password',
			'service_integration.user_config.migration.uri',
			'service_integration.user_config.migration.connection_uri',
			'service_integration.user_config.pg_service_uri',
			'service_integration.user_config.opensearch_dashboards.opensearch_password',
		],
		'integrations.updateEndpoint': [
			'service_integration_endpoint.endpoint_config',
			'service_integration_endpoint.user_config.password',
			'service_integration_endpoint.user_config.admin_password',
			'service_integration_endpoint.user_config.secret',
			'service_integration_endpoint.user_config.token',
			'service_integration_endpoint.user_config.access_key',
			'service_integration_endpoint.user_config.secret_key',
			'service_integration_endpoint.user_config.private_key',
			'service_integration_endpoint.user_config.api_key',
			'service_integration_endpoint.user_config.client_secret',
			'service_integration_endpoint.user_config.migration.password',
			'service_integration_endpoint.user_config.migration.uri',
			'service_integration_endpoint.user_config.migration.connection_uri',
			'service_integration_endpoint.user_config.pg_service_uri',
			'service_integration_endpoint.user_config.opensearch_dashboards.opensearch_password',
		],
		'integrations.update': [
			'service_integration.integration_config',
			'service_integration.user_config.password',
			'service_integration.user_config.admin_password',
			'service_integration.user_config.secret',
			'service_integration.user_config.token',
			'service_integration.user_config.access_key',
			'service_integration.user_config.secret_key',
			'service_integration.user_config.private_key',
			'service_integration.user_config.api_key',
			'service_integration.user_config.client_secret',
			'service_integration.user_config.migration.password',
			'service_integration.user_config.migration.uri',
			'service_integration.user_config.migration.connection_uri',
			'service_integration.user_config.pg_service_uri',
			'service_integration.user_config.opensearch_dashboards.opensearch_password',
		],
	};
// Credential removal runs on unvalidated replies before the operation schema is known.
function omitCredentials(id: keyof typeof routes, value: unknown): unknown {
	function omit(
		// A credential path may traverse arrays, objects or a scalar leaf.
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
	// The serializer handles the distinct input object of each operation.
	args: Record<string, unknown>,
	// The caller selects the response schema after the transport returns.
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
		// The server can send any JSON shape, including an invalid response.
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
