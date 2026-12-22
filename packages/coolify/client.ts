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
		const code = data.code;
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
		'applications.get': [
			'custom_ssl_cert_key',
			'docker_compose',
			'docker_compose_raw',
			'environment_variables',
			'http_basic_auth_password',
			'manual_webhook_secret_bitbucket',
			'manual_webhook_secret_gitea',
			'manual_webhook_secret_github',
			'manual_webhook_secret_gitlab',
		],
		'applications.list': [
			'custom_ssl_cert_key',
			'docker_compose',
			'docker_compose_raw',
			'environment_variables',
			'http_basic_auth_password',
			'manual_webhook_secret_bitbucket',
			'manual_webhook_secret_gitea',
			'manual_webhook_secret_github',
			'manual_webhook_secret_gitlab',
		],
		'databases.get': [
			'clickhouse_admin_password',
			'database_url',
			'destination.server.settings.logdrain_axiom_api_key',
			'destination.server.settings.logdrain_custom_config',
			'destination.server.settings.logdrain_newrelic_license_key',
			'destination.server.settings.sentinel_token',
			'dragonfly_password',
			'external_db_url',
			'internal_db_url',
			'keydb_conf',
			'keydb_password',
			'mariadb_conf',
			'mariadb_password',
			'mariadb_root_password',
			'mongo_conf',
			'mongo_initdb_root_password',
			'mysql_conf',
			'mysql_password',
			'mysql_root_password',
			'postgres_conf',
			'postgres_password',
			'redis_conf',
			'redis_password',
		],
		'databases.list': [
			'clickhouse_admin_password',
			'database_url',
			'destination.server.settings.logdrain_axiom_api_key',
			'destination.server.settings.logdrain_custom_config',
			'destination.server.settings.logdrain_newrelic_license_key',
			'destination.server.settings.sentinel_token',
			'dragonfly_password',
			'external_db_url',
			'internal_db_url',
			'keydb_conf',
			'keydb_password',
			'mariadb_conf',
			'mariadb_password',
			'mariadb_root_password',
			'mongo_conf',
			'mongo_initdb_root_password',
			'mysql_conf',
			'mysql_password',
			'mysql_root_password',
			'postgres_conf',
			'postgres_password',
			'redis_conf',
			'redis_password',
		],
		'servers.get': [
			'keydb_conf',
			'logdrain_custom_config',
			'postgres_conf',
			'redis_conf',
			'settings.logdrain_axiom_api_key',
			'settings.logdrain_custom_config',
			'settings.logdrain_newrelic_license_key',
			'settings.sentinel_token',
		],
		'servers.getSentinel': ['sentinel_token'],
		'servers.list': [
			'keydb_conf',
			'logdrain_custom_config',
			'postgres_conf',
			'redis_conf',
			'settings.logdrain_axiom_api_key',
			'settings.logdrain_custom_config',
			'settings.logdrain_newrelic_license_key',
			'settings.sentinel_token',
		],
		'servers.update': [
			'keydb_conf',
			'logdrain_custom_config',
			'postgres_conf',
			'redis_conf',
			'settings.logdrain_axiom_api_key',
			'settings.logdrain_custom_config',
			'settings.logdrain_newrelic_license_key',
			'settings.sentinel_token',
		],
		'services.get': [
			'docker_compose',
			'docker_compose_raw',
			'environment_variables',
		],
		'services.getDatabase': [
			'external_db_url',
			'internal_db_url',
			'mysql_password',
			'postgres_password',
		],
		'services.list': [
			'docker_compose',
			'docker_compose_raw',
			'environment_variables',
		],
		'services.updateDatabase': [
			'external_db_url',
			'internal_db_url',
			'mysql_password',
			'postgres_password',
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
			throw new Error('Invalid Coolify path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const connection: { key: string; baseUrl: string } = JSON.parse(key);
	key = connection.key;
	let host: URL;
	try {
		host = new URL(
			connection.baseUrl.includes('://')
				? connection.baseUrl
				: 'https://' + connection.baseUrl,
		);
	} catch {
		throw new Error('Invalid Coolify URL');
	}
	if (
		host.username ||
		host.password ||
		/[\\]/.test(connection.baseUrl) ||
		!(
			host.protocol === 'https:' ||
			(host.protocol === 'http:' &&
				['localhost', '127.0.0.1', '[::1]'].includes(host.hostname))
		)
	)
		throw new Error('Invalid Coolify URL');
	const segments = host.pathname
		.replace(/\/+$/, '')
		.replace(/\/api\/v1$/, '')
		.replace(
			/\/(?:project|server|application|service|database)\/[^/]+(?:\/.*)?$/,
			'',
		)
		.replace(
			/\/(?:dashboard|settings|projects|servers|applications|services|databases|security|keys)(?:\/(?:api|keys|tokens))?$/,
			'',
		);
	const origin = host.origin + segments;
	const url = new URL(origin + '/api/v1' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('coolify', 'api_key');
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
			'Coolify connection failed.' +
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
			'Coolify ' +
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
		return undefined;
	}
}
