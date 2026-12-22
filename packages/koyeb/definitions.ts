// Only values at these locations are private. Registry, Git and environment
// secret references are names and must survive edits.
type Data = Record<string, unknown>;
const hidden = '[Koyeb value hidden]';
function object(value: unknown): value is Data {
	return !!value && typeof value === 'object' && !Array.isArray(value);
}
function records(value: unknown) {
	return Array.isArray(value) ? value.filter(object) : [];
}
function slots(def: Data) {
	const result = new Map<
		string,
		{ get: () => unknown; set: (v: unknown) => void }
	>();
	function slot(identity: unknown[], item: Data, field: string) {
		if (typeof item[field] !== 'string') return;
		const key = JSON.stringify(identity);
		if (result.has(key))
			throw new Error('Duplicate private field identity in Koyeb definition');
		result.set(key, {
			get: () => item[field],
			set: (v) => {
				item[field] = v;
			},
		});
	}
	for (const entry of records(def.env))
		slot(['env', entry.key, entry.scopes ?? []], entry, 'value');
	for (const entry of records(def.config_files))
		slot(['file', entry.path], entry, 'content');
	for (const route of records(def.routes)) {
		const policies = route.security_policies;
		if (!object(policies)) continue;
		for (const entry of records(policies.basic_auths))
			slot(
				['password', route.path, route.port, entry.username],
				entry,
				'password',
			);
		const keys = policies.api_keys;
		if (Array.isArray(keys))
			keys.forEach((entry, index) => {
				if (typeof entry === 'string')
					result.set(JSON.stringify(['api', route.path, route.port, index]), {
						get: () => keys[index],
						set: (v) => {
							keys[index] = v;
						},
					});
			});
	}
	return result;
}
export function maskDefinitions(data: unknown) {
	if (!object(data)) return;
	for (const group of [
		'service',
		'services',
		'service_pool',
		'service_pools',
		'deployment',
		'deployments',
		'regional_deployment',
		'regional_deployments',
		'definition',
	]) {
		const groupValue = data[group];
		for (const item of Array.isArray(groupValue) ? groupValue : [groupValue]) {
			if (!object(item)) continue;
			const def = group === 'definition' ? item : item.definition;
			if (object(def)) for (const slot of slots(def).values()) slot.set(hidden);
		}
	}
}
async function liveDefinition(
	id: string,
	pool: boolean,
	read: (path: string) => Promise<unknown>,
) {
	const item = await read(
		'/v1/' + (pool ? 'service_pools/' : 'services/') + encodeURIComponent(id),
	);
	const resource = object(item)
		? item[pool ? 'service_pool' : 'service']
		: undefined;
	if (!object(resource)) throw new Error('Missing live Koyeb resource');
	if (object(resource.definition)) return resource.definition;
	const deployment =
		resource.latest_deployment_id ?? resource.active_deployment_id;
	if (
		pool ||
		typeof deployment !== 'string' ||
		!deployment ||
		/^(?:\.|\.\.)$|[\\/]/.test(deployment)
	)
		throw new Error('Missing live deployment ID');
	const current = await read(
		'/v1/deployments/' + encodeURIComponent(deployment),
	);
	if (
		!object(current) ||
		!object(current.deployment) ||
		!object(current.deployment.definition)
	)
		throw new Error('Missing live Koyeb definition');
	if (current.deployment.service_id && current.deployment.service_id !== id)
		throw new Error('Koyeb deployment belongs to a different service');
	return current.deployment.definition;
}
export async function mergeDefinition(
	op: string,
	id: string,
	body: unknown,
	read: (path: string) => Promise<unknown>,
) {
	if (!object(body)) return body;
	const partial = op === 'services.setImage' || op === 'services.setEnv';
	const pending = object(body.definition)
		? slots(body.definition)
		: new Map<string, { get: () => unknown; set: (value: unknown) => void }>();
	const marked = [...pending].filter(([, entry]) => entry.get() === hidden);
	if (!partial && !marked.length) return body;
	const live = await liveDefinition(id, op === 'servicePools.update', read);
	const current = slots(live);
	if (partial) {
		if (op === 'services.setImage') {
			if (!object(live.docker))
				throw new Error('This service does not use a Docker image');
			live.docker.image = body.image;
		} else {
			const env = records(live.env);
			const incoming = records(body.env);
			for (const item of incoming) {
				const index = env.findIndex(
					(x) =>
						x.key === item.key &&
						JSON.stringify(x.scopes ?? []) ===
							JSON.stringify(item.scopes ?? []),
				);
				if (item.value === hidden)
					throw new Error('Supply the new environment value or secret name');
				if (index < 0) env.push(item);
				else env[index] = item;
			}
			live.env = env;
		}
		return { definition: live };
	}
	for (const [identity, entry] of marked) {
		const value = current.get(identity)?.get();
		if (typeof value !== 'string' || value === hidden)
			throw new Error(
				'Could not restore a hidden Koyeb field. Read the latest definition before saving.',
			);
		entry.set(value);
	}
	return body;
}
