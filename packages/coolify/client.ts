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

// Coolify exposes the same records directly, in environments, and under a
// destination. Walk resource relationships only. Compose and user maps stay intact.
const databaseFields = [
	'database_url',
	'internal_db_url',
	'external_db_url',
	'init_scripts',
	'postgres_password',
	'redis_password',
	'keydb_password',
	'mariadb_password',
	'mariadb_root_password',
	'mysql_password',
	'mysql_root_password',
	'mongo_initdb_root_password',
	'dragonfly_password',
	'clickhouse_admin_password',
	'postgres_conf',
	'mariadb_conf',
	'mysql_conf',
	'mongo_conf',
	'redis_conf',
	'keydb_conf',
	'clickhouse_conf',
	'dragonfly_conf',
];
const applicationFields = [
	'git_https_password',
	'http_basic_auth_password',
	'custom_ssl_cert_key',
	'manual_webhook_secret_github',
	'manual_webhook_secret_gitlab',
	'manual_webhook_secret_bitbucket',
	'manual_webhook_secret_gitea',
];
const serverFields = [
	'logdrain_axiom_api_key',
	'logdrain_newrelic_license_key',
	'logdrain_custom_config',
	'sentinel_token',
	'geoip_maxmind_license_key',
	'logdrain_cloudwatch_access_key',
	'logdrain_cloudwatch_secret_key',
	'private_key',
];
const environmentFields = ['value', 'real_value'];
function omitCredentials(id: keyof typeof routes, value: unknown) {
	const resourceFields = [
		...databaseFields,
		...applicationFields,
		...serverFields,
	];
	function visit(record: unknown, fields: string[], depth = 0) {
		if (!record || typeof record !== 'object') return;
		if (depth > 32) throw new Error('Response too deep');
		if (Array.isArray(record)) {
			for (const item of record) visit(item, fields, depth + 1);
			return;
		}
		for (const field of fields) Reflect.deleteProperty(record, field);
		if (fields !== resourceFields) return;
		for (const key of [
			'applications',
			'application',
			'services',
			'service',
			'databases',
			'database',
			'postgresqls',
			'redis',
			'mysqls',
			'mariadbs',
			'mongodbs',
			'keydbs',
			'clickhouses',
			'dragonflies',
			'sqlites',
			'server',
			'servers',
			'destination',
			'destinations',
			'environments',
			'environment',
			'resources',
		]) {
			visit(Reflect.get(record, key), resourceFields, depth + 1);
		}
		for (const key of [
			'environment_variables',
			'runtime_environment_variables',
			'build_environment_variables',
			'preview_environment_variables',
		])
			visit(Reflect.get(record, key), environmentFields, depth + 1);
		visit(Reflect.get(record, 'settings'), serverFields, depth + 1);
		visit(
			Reflect.get(record, 'proxy'),
			['last_saved_proxy_configuration'],
			depth + 1,
		);
	}
	if (
		/^(applications|databases|services)\.(listEnv|createEnv|updateEnv|updateEnvBulk)$/.test(
			id,
		)
	)
		visit(value, environmentFields);
	else if (
		/^(resources\.list|projects\.|servers\.|applications\.|services\.|databases\.|destinations\.)/.test(
			id,
		)
	)
		visit(value, resourceFields);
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
		.replace(
			/\/(?:api(?:\/v1)?|login|dashboard|security|keys|settings|sources|destinations|team|profile|onboarding|notifications|terminal|tags|storages|shared-variables|projects?|servers?|applications?|services?|databases?)(?:\/.*)?$/,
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
		if (
			!text.trim() &&
			(id.endsWith('.removeTag') ||
				id.endsWith('.deleteStorageBackupSchedule') ||
				id === 'databases.updateBackupSchedule' ||
				id === 'databases.update')
		)
			return null;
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
