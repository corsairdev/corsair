import { AuthMissingError } from 'corsair/core';
import {
	ApiError,
	FileInputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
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
		const code = data.code ?? data.status;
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
		'account.getBgp': ['password', 'pasword'],
		'bareMetals.create': ['bare_metal.kvm', 'baremetal.kvm'],
		'bareMetals.reinstall': ['bare_metal.kvm'],
		'bareMetals.get': ['bare_metal.default_password', 'bare_metal.kvm'],
		'bareMetals.list': ['bare_metals.default_password', 'bare_metals.kvm'],
		'bareMetals.update': ['bare_metal.default_password', 'bare_metal.kvm'],
		'databases.addReadReplica': [
			'database.access_key',
			'database.connection_password',
			'database.connection_string',
			'database.connection_uri',
			'database.kafka_rest_uri',
			'database.password',
			'database.schema_registry_uri',
		],
		'databases.create': [
			'database.connection_password',
			'database.connection_string',
			'database.connection_uri',
			'database.kafka_rest_uri',
			'database.schema_registry_uri',
		],
		'databases.fork': [
			'database.access_key',
			'database.connection_password',
			'database.connection_string',
			'database.connection_uri',
			'database.kafka_rest_uri',
			'database.password',
			'database.schema_registry_uri',
		],
		'databases.get': [
			'database.access_key',
			'database.connection_password',
			'database.connection_string',
			'database.connection_uri',
			'database.kafka_rest_uri',
			'database.password',
			'database.schema_registry_uri',
		],
		'databases.getMigrationStatus': ['migration.credentials.password'],
		'databases.getUser': ['user.access_key', 'user.password'],
		'databases.list': [
			'databases.access_key',
			'databases.connection_password',
			'databases.connection_string',
			'databases.connection_uri',
			'databases.kafka_rest_uri',
			'databases.password',
			'databases.schema_registry_uri',
		],
		'databases.listUsers': ['users.access_key', 'users.password'],
		'databases.restoreFromBackup': [
			'database.access_key',
			'database.kafka_rest_uri',
			'database.password',
			'database.schema_registry_uri',
		],
		'databases.setUserAcl': ['user.access_key', 'user.password'],
		'databases.startMigration': ['migration.credentials.password'],
		'databases.update': [
			'database.access_key',
			'database.connection_password',
			'database.connection_string',
			'database.connection_uri',
			'database.kafka_rest_uri',
			'database.password',
			'database.schema_registry_uri',
		],
		'databases.updateUser': ['user.access_key'],
		'instances.create': ['instance.kvm'],
		'instances.get': ['instance.default_password', 'instance.kvm'],
		'instances.list': ['instances.default_password', 'instances.kvm'],
		'instances.reinstall': ['instance.kvm'],
		'instances.update': ['instance.default_password', 'instance.kvm'],
		'kubernetes.createCluster': [
			'vke_cluster.kube_config',
			'vke_cluster.kubeconfig',
			'vke_cluster.node_pools.user_data',
		],
		'kubernetes.createNodePool': ['node_pool.user_data'],
		'kubernetes.getCluster': [
			'vke_cluster.kube_config',
			'vke_cluster.kubeconfig',
			'vke_cluster.node_pools.user_data',
		],
		'kubernetes.getNodePool': ['node_pool.user_data'],
		'kubernetes.listClusters': [
			'vke_clusters.kube_config',
			'vke_clusters.kubeconfig',
			'vke_clusters.node_pools.user_data',
		],
		'kubernetes.listNodePoolNodes': ['worker_nodes.kvm'],
		'kubernetes.listNodePools': ['node_pools.user_data'],
		'kubernetes.listNodes': ['worker_nodes.kvm'],
		'kubernetes.updateNodePool': ['node_pool.user_data'],
		'objectStorage.get': [
			'object_storage.s3_access_key',
			'object_storage.s3_secret_key',
		],
		'objectStorage.list': [
			'object_storages.s3_access_key',
			'object_storages.s3_secret_key',
		],
		'users.create': ['user.password'],
		'users.get': ['user.api_key', 'user.password'],
		'users.getApiKey': ['api_key.api_key'],
		'users.list': [
			'users.user.api_key',
			'users.user.password',
			'users.api_key',
			'users.password',
		],
		'users.listApiKeys': ['api_keys.api_key'],
		'loadBalancers.list': ['load_balancers.ssl_cert_b64'],
		'loadBalancers.get': ['load_balancer.ssl_cert_b64'],
		'loadBalancers.create': ['load_balancer.ssl_cert_b64'],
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
			if (
				(key === 'kafka_rest_uri' || key === 'schema_registry_uri') &&
				!exposesPassword(key, Reflect.get(node, key))
			)
				return;
			Reflect.deleteProperty(node, key);
			return;
		}
		omit(Reflect.get(node, key), parts, index + 1, depth + 1);
	}
	for (const path of credentialPaths[id] ?? [])
		omit(value, path.split('.'), 0, 0);
	return value;
}
// These two Kafka endpoints can be ordinary service addresses or include database credentials.
function exposesPassword(key: string, value: unknown) {
	if (
		typeof value !== 'string' ||
		(key !== 'kafka_rest_uri' && key !== 'schema_registry_uri')
	)
		return false;
	try {
		return new URL(value).password.length > 0;
	} catch {
		return false;
	}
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
			throw new Error('Invalid Vultr path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const url = new URL('https://api.vultr.com/v2' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('vultr', 'api_key');
	if (
		![
			'os.list',
			'applications.list',
			'applications.listVariables',
			'iso.listPublic',
			'objectStorage.listClusters',
			'objectStorage.listTiers',
			'objectStorage.listClusterTiers',
			'regions.list',
			'regions.listAvailablePlans',
			'plans.list',
			'plans.listBareMetal',
			'kubernetes.listVersions',
		].includes(id)
	)
		headers.set('Authorization', 'Bearer ' + key);
	const body = fields.body;
	if (
		id === 'tickets.create' &&
		body &&
		typeof body === 'object' &&
		'attachments' in body &&
		Array.isArray(body.attachments)
	) {
		const files = [];
		let remaining = 15 * 1024 * 1024;
		for (const attachment of body.attachments) {
			const file = await resolveFileInput(
				FileInputSchema.parse(attachment.file),
				{ maxBytes: remaining },
			);
			remaining -= file.bytes.length;
			files.push({
				filename: attachment.filename ?? file.filename,
				file: Buffer.from(file.bytes).toString('base64'),
			});
		}
		body.attachments = files;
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
			'Vultr connection failed.' +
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
			'Vultr ' +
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
		if (route.empty) {
			await response.body?.cancel();
			return null;
		}
		const text = await read(response);
		const decoded: unknown = JSON.parse(text);
		const safe = omitCredentials(id, decoded);
		if (
			id === 'users.create' &&
			!(
				body &&
				typeof body === 'object' &&
				'service_user' in body &&
				body.service_user === true
			) &&
			safe &&
			typeof safe === 'object' &&
			'user' in safe &&
			safe.user &&
			typeof safe.user === 'object'
		)
			Reflect.deleteProperty(safe.user, 'api_key');
		if (
			((id === 'databases.createUser' &&
				body &&
				typeof body === 'object' &&
				'password' in body &&
				typeof body.password === 'string') ||
				(id === 'databases.updateUser' &&
					!(
						body &&
						typeof body === 'object' &&
						'password' in body &&
						body.password === ''
					))) &&
			safe &&
			typeof safe === 'object' &&
			'user' in safe &&
			safe.user &&
			typeof safe.user === 'object'
		)
			Reflect.deleteProperty(safe.user, 'password');
		if (
			id === 'tickets.getReplyAttachment' &&
			safe &&
			typeof safe === 'object' &&
			'attachment' in safe &&
			safe.attachment
		) {
			const values = Array.isArray(safe.attachment)
				? safe.attachment
				: [safe.attachment];
			return {
				...safe,
				attachment: values.map((a) => ({
					...a,
					file: toFileOutput(
						Buffer.from(a.file, 'base64'),
						a.content_type ?? a.context_type,
						{
							filename: a.filename,
							includeContent: true,
							maxBytes: 25 * 1024 * 1024,
						},
					),
				})),
			};
		}

		return safe;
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
