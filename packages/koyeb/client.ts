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
		const code = data.code ?? data.type;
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
const credentialPaths: Partial<Record<keyof typeof routes, readonly string[]>> =
	{
		'deployments.get': [
			'definition.env',
			'definition.routes.security_policies.api_keys',
			'deployment.connection_string',
			'deployment.connection_uri',
			'deployment.definition.config_files',
			'deployment.definition.database.neon_postgres.roles.secret',
			'deployment.definition.docker.image_registry_secret',
			'deployment.definition.env',
			'deployment.definition.git.credential_source',
			'deployment.definition.routes.security_policies.api_keys',
			'deployment.definition.routes.security_policies.basic_auths.password',
		],
		'deployments.list': [
			'deployments.definition.config_files',
			'deployments.definition.database.neon_postgres.roles.secret',
			'deployments.definition.docker.image_registry_secret',
			'deployments.definition.env',
			'deployments.definition.git.credential_source',
			'deployments.definition.routes.security_policies.api_keys',
			'deployments.definition.routes.security_policies.basic_auths.password',
		],
		'regionalDeployments.get': [
			'regional_deployment.definition.config_files',
			'regional_deployment.definition.docker.image_registry_secret',
			'regional_deployment.definition.env',
			'regional_deployment.definition.git.credential_source',
			'regional_deployment.definition.routes.security_policies.api_keys',
			'regional_deployment.definition.routes.security_policies.basic_auths.password',
		],
		'regionalDeployments.list': [
			'regional_deployments.definition.config_files',
			'regional_deployments.definition.docker.image_registry_secret',
			'regional_deployments.definition.env',
			'regional_deployments.definition.git.credential_source',
			'regional_deployments.definition.routes.security_policies.api_keys',
			'regional_deployments.definition.routes.security_policies.basic_auths.password',
		],
		'servicePools.create': [
			'service_pool.definition.config_files',
			'service_pool.definition.database.neon_postgres.roles.secret',
			'service_pool.definition.docker.image_registry_secret',
			'service_pool.definition.env',
			'service_pool.definition.git.credential_source',
			'service_pool.definition.routes.security_policies.api_keys',
			'service_pool.definition.routes.security_policies.basic_auths.password',
		],
		'servicePools.get': [
			'service_pool.definition.config_files',
			'service_pool.definition.database.neon_postgres.roles.secret',
			'service_pool.definition.docker.image_registry_secret',
			'service_pool.definition.env',
			'service_pool.definition.git.credential_source',
			'service_pool.definition.routes.security_policies.api_keys',
			'service_pool.definition.routes.security_policies.basic_auths.password',
		],
		'servicePools.list': [
			'service_pools.definition.config_files',
			'service_pools.definition.database.neon_postgres.roles.secret',
			'service_pools.definition.docker.image_registry_secret',
			'service_pools.definition.env',
			'service_pools.definition.git.credential_source',
			'service_pools.definition.routes.security_policies.api_keys',
			'service_pools.definition.routes.security_policies.basic_auths.password',
		],
		'servicePools.update': [
			'service_pool.definition.config_files',
			'service_pool.definition.database.neon_postgres.roles.secret',
			'service_pool.definition.docker.image_registry_secret',
			'service_pool.definition.env',
			'service_pool.definition.git.credential_source',
			'service_pool.definition.routes.security_policies.api_keys',
			'service_pool.definition.routes.security_policies.basic_auths.password',
		],
		'services.create': [
			'service.connection_string',
			'service.connection_uri',
			'service.definition.config_files',
			'service.definition.docker.image_registry_secret',
			'service.definition.env',
			'service.definition.git.credential_source',
			'service.definition.routes.security_policies.api_keys',
			'service.definition.routes.security_policies.basic_auths.password',
		],
		'services.get': [
			'service.connection_string',
			'service.connection_uri',
			'service.definition.config_files',
			'service.definition.docker.image_registry_secret',
			'service.definition.env',
			'service.definition.git.credential_source',
			'service.definition.routes.security_policies.api_keys',
			'service.definition.routes.security_policies.basic_auths.password',
		],
		'services.list': [
			'services.definition.config_files',
			'services.definition.docker.image_registry_secret',
			'services.definition.env',
			'services.definition.git.credential_source',
			'services.definition.routes.security_policies.api_keys',
			'services.definition.routes.security_policies.basic_auths.password',
		],
		'services.redeploy': [
			'deployment.connection_string',
			'deployment.connection_uri',
			'deployment.definition.config_files',
			'deployment.definition.database.neon_postgres.roles.secret',
			'deployment.definition.docker.image_registry_secret',
			'deployment.definition.env',
			'deployment.definition.git.credential_source',
			'deployment.definition.routes.security_policies.api_keys',
			'deployment.definition.routes.security_policies.basic_auths.password',
		],
		'services.update': [
			'service.connection_string',
			'service.connection_uri',
			'service.definition.config_files',
			'service.definition.docker.image_registry_secret',
			'service.definition.env',
			'service.definition.git.credential_source',
			'service.definition.routes.security_policies.api_keys',
			'service.definition.routes.security_policies.basic_auths.password',
		],
		'subscriptions.get': [
			'subscription.payment_failure.stripe_sdk.client_secret_key',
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
	key: string,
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
			throw new Error('Invalid Koyeb path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const url = new URL('https://app.koyeb.com' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('koyeb', 'api_key');
	headers.set('Authorization', 'Bearer ' + key);
	const body =
		id === 'apps.create'
			? { ...(fields.body as object), life_cycle: { delete_when_empty: false } }
			: fields.body;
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
			'Koyeb connection failed.' +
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
			'Koyeb ' +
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
		return omitCredentials(id, JSON.parse(text));
	} catch (error) {
		if (error instanceof RangeError) {
			if (route.riskLevel === 'read') throw error;
			throw new RangeError(
				id + ': ' + error.message + '. Check the outcome before retrying.',
			);
		}
		if (route.riskLevel !== 'read')
			throw new Error(
				'Invalid or empty Koyeb ' +
					id +
					' response after HTTP ' +
					response.status +
					'. Check the outcome before retrying.',
			);
		return undefined;
	}
}
