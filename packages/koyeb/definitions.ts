// Only values at these locations are private. Registry, Git and environment
// secret references are names and must survive edits.
// Service and pool definitions can contain arbitrary provider extensions.
type Data = Record<string, unknown>;
const hidden = '[Koyeb value hidden]';
// Check each node of the provider JSON before inspecting its properties.
function object(value: unknown): value is Data {
	return !!value && typeof value === 'object' && !Array.isArray(value);
}
// Unset collections in live definitions can be absent or null.
function records(value: unknown) {
	return Array.isArray(value) ? value.filter(object) : [];
}
// This also detects placeholders outside the documented private fields.
function containsMarker(value: unknown): boolean {
	if (value === hidden) return true;
	if (Array.isArray(value)) return value.some(containsMarker);
	return object(value) && Object.values(value).some(containsMarker);
}
function requireValues() {
	throw new Error(
		'Supply the actual value or a secret name instead of a hidden Koyeb marker.',
	);
}
type Slot = {
	identity: string;
	value: string;
	set: (value: string) => void;
	apiKeyCount?: number;
};
function slots(def: Data) {
	const result: Slot[] = [];
	function slot(
		identity: (string | number | null | undefined | string[])[],
		item: Data,
		field: string,
	) {
		const value = item[field];
		if (typeof value === 'string')
			result.push({
				identity: JSON.stringify(identity),
				value,
				set: (v) => {
					item[field] = v;
				},
			});
	}
	for (const entry of records(def.env))
		slot(
			[
				'env',
				String(entry.key),
				Array.isArray(entry.scopes) ? entry.scopes.map(String).sort() : [],
			],
			entry,
			'value',
		);
	for (const entry of records(def.config_files))
		slot(['file', String(entry.path)], entry, 'content');
	for (const route of records(def.routes)) {
		const policies = route.security_policies;
		if (!object(policies)) continue;
		for (const entry of records(policies.basic_auths))
			slot(
				[
					'password',
					String(route.path),
					String(route.port),
					String(entry.username),
				],
				entry,
				'password',
			);
		const keys = policies.api_keys;
		// Keys have no stable ID. Only a single key on a unique route can be restored.
		if (Array.isArray(keys))
			keys.forEach((value, index) => {
				if (typeof value === 'string')
					result.push({
						identity: JSON.stringify(['api', route.path, route.port]),
						value,
						set: (v) => {
							keys[index] = v;
						},
						apiKeyCount: keys.length,
					});
			});
	}
	return result;
}
// Traverse only known resource envelopes before validating the route-specific reply.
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
			if (object(def)) for (const slot of slots(def)) slot.set(hidden);
		}
	}
}
async function liveDefinition(
	id: string,
	pool: boolean,
	// The lookup can return a service, pool or deployment envelope.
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
	// Full definitions and targeted edits use different request shapes.
	body: unknown,
	// The lookup can return a service, pool or deployment envelope.
	read: (path: string) => Promise<unknown>,
) {
	if (!object(body)) return body;
	const partial = op === 'services.setImage' || op === 'services.setEnv';
	if (partial || op === 'services.create' || op === 'servicePools.create') {
		if (containsMarker(body)) requireValues();
		if (!partial) return body;
	}
	const pending = object(body.definition) ? slots(body.definition) : [];
	const marked = pending.filter((entry) => entry.value === hidden);
	if (!partial && !marked.length) {
		if (containsMarker(body)) requireValues();
		return body;
	}
	const live = await liveDefinition(id, op === 'servicePools.update', read);

	if (partial) {
		if (op === 'services.setImage') {
			if (!object(live.docker))
				throw new Error('This service does not use a Docker image');
			live.docker.image = body.image;
		} else {
			const env = records(live.env);
			const incoming = records(body.env);
			for (const item of incoming) {
				const matches = env.filter(
					(x) =>
						x.key === item.key &&
						(item.scopes === undefined ||
							JSON.stringify(x.scopes ?? []) === JSON.stringify(item.scopes)),
				);
				if (matches.length > 1)
					throw new Error(
						'Multiple Koyeb variables match this key. Specify unique scopes before saving.',
					);
				const match = matches[0];
				if (!match) env.push(item);
				else
					env[env.indexOf(match)] =
						item.scopes === undefined
							? { ...item, scopes: match.scopes }
							: item;
			}
			live.env = env;
		}
		if (containsMarker(live)) requireValues();
		return { definition: live };
	}
	const current = slots(live);
	for (const entry of marked) {
		const matches = current.filter((x) => x.identity === entry.identity);
		const previous = matches[0];
		if (
			entry.apiKeyCount !== undefined &&
			(entry.apiKeyCount !== 1 ||
				matches.length !== 1 ||
				previous?.apiKeyCount !== 1)
		)
			throw new Error(
				'Cannot identify a hidden API key. Supply the full new list of API keys.',
			);
		if (
			!previous ||
			matches.length !== 1 ||
			pending.filter((x) => x.identity === entry.identity).length !== 1 ||
			previous.value === hidden
		)
			throw new Error(
				'Could not restore a hidden Koyeb field. Read the latest definition and provide unambiguous values.',
			);
		entry.set(previous.value);
	}
	if (containsMarker(body)) requireValues();
	return body;
}
