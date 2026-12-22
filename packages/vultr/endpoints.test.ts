// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { vultr } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const plugin = vultr({
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).vultr.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
function reply(data: unknown, status: number) {
	return new Response(status === 204 ? null : JSON.stringify(data), { status });
}
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe('https://api.vultr.com/v2' + c.path);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(
				routes[c.id].path.matchAll(/\{([\w-]+)\}/g),
				(match) => match[1],
			),
		);
		const expected = new URLSearchParams();
		for (const [name, value] of Object.entries(c.args)) {
			if (name === 'body' || value == null || pathNames.has(name)) continue;
			for (const item of Array.isArray(value) ? value : [value])
				expected.append(
					name,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
		}
		expected.sort();
		url.searchParams.sort();
		expect([...url.searchParams]).toEqual([...expected]);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.args.body,
		);
		const h = new Headers(init?.headers);
		expect(h.get('Accept')).toBe('application/json');
		expect(h.get('Content-Type')).toBe(
			c.args.body === undefined ? null : 'application/json',
		);
		expect(h.get('Authorization')).toBe(
			[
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
			].includes(c.id)
				? null
				: 'Bearer ' + key,
		);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		if (c.status !== 204 && c.response !== null) {
			mock.mockResolvedValueOnce(new Response('invalid JSON'));
			await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		}
	},
);
it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'account.get') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(await resolve(scope)).toContain(key);
	expect(await resolve(scope, { get_api_key: async () => saved })).toContain(
		saved,
	);
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});

it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and never repeats a mutation',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive')!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
const examples: { id: Id; response: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'reference-examples.json'), 'utf8'),
);
it.each(examples)('accepts the published $id response', (c) => {
	if (c.id !== 'tickets.getReplyAttachment')
		expect(endpointSchemas[c.id].output.parse(c.response)).toBeDefined();
});
it('rejects empty reads and preserves customer-defined field names', async () => {
	const c = cases.find((item) => item.id === 'account.get')!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow();
	const data = structuredClone(c.response);
	const item = Array.isArray(data) ? data[0] : data;
	const custom = {
		secret: 'red',
		token: 'label',
		authorization: 'approved',
		webhook_url: 'https://example.org/receiver',
	};
	if (!item || typeof item !== 'object')
		throw new Error('Expected a resource fixture');
	Object.assign(item, { custom });
	mock.mockResolvedValueOnce(reply(data, c.status));
	const result = await call(c.id, c.args);
	expect(Array.isArray(result) ? result[0] : result).toMatchObject({ custom });
});
it('returns a generated password only on provisioning', async () => {
	const c = cases.find((x) => x.id === 'instances.create')!;
	const data = structuredClone(c.response) as Record<string, unknown>;
	const target = data.instance as Record<string, unknown>;
	target.default_password = key;
	mock.mockResolvedValueOnce(Response.json(data));
	expect(JSON.stringify(await call(c.id, c.args))).toContain(key);
});
it('rejects a malformed token without exposing its contents', async () => {
	const broken = key + '\ninvalid';
	const e = await Promise.resolve(
		plugin.keyBuilder!(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: { get_api_key: async () => broken },
			} as never,
			'endpoint',
		),
	).catch((error: unknown) => error);
	expect(e).toBeInstanceOf(Error);
	expect(String(e)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('accepts encoded punctuation in identifiers and rejects traversal', async () => {
	for (const c of cases) {
		const id = routes[c.id].path.match(/\{([\w-]+)\}/)?.[1];
		if (!id || typeof c.args[id] !== 'string') continue;
		const args = { ...c.args, [id]: 'ref%?#' };
		if (!endpointSchemas[c.id].input.safeParse(args).success) continue;
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		await call(c.id, args);
		expect(String(mock.mock.calls[0]![0])).toContain('ref%25%3F%23');
		for (const bad of ['.', '..', 'a\\b', 'a\nb'])
			await expect(call(c.id, { ...args, [id]: bad })).rejects.toThrow();
		expect(mock).toHaveBeenCalledTimes(1);
		return;
	}
	throw new Error('Expected an operation with a string identifier');
});
it('accepts any successful no-content response for documented empty routes', async () => {
	const c = cases.find((c) => c.response === null);
	if (!c) return;
	mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(call(c.id, c.args)).resolves.toBeNull();
});
it.each(examples)(
	'passes the published $id response through the client',
	async (ex) => {
		const c = cases.find((item) => item.id === ex.id)!;
		mock.mockResolvedValueOnce(reply(ex.response, c.status));
		const value = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(value).success).toBe(true);
	},
);

it('marks CDN purges destructive and hides Kafka access keys', async () => {
	expect(endpointMeta['cdns.purgePullZone'].riskLevel).toBe('destructive');
	const c = cases.find((x) => x.id === 'databases.get')!;
	const data = structuredClone(c.response) as {
		database: Record<string, unknown>;
	};
	data.database.access_key = key;
	mock.mockResolvedValueOnce(Response.json(data));
	expect(JSON.stringify(await call(c.id, c.args))).not.toContain(key);
});

it.each(cases.filter((item) => item.response === null))(
	'accepts a documented empty $id reply',
	async (c) => {
		mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
		expect(await call(c.id, c.args)).toBeNull();
	},
);

it('encodes support files and returns attachment bytes through the shared file format', async () => {
	const c = cases.find((x) => x.id === 'tickets.create')!;
	mock.mockResolvedValueOnce(Response.json(c.response));
	await call(c.id, {
		body: {
			subject: 'Issue',
			description: 'Details',
			attachments: [{ file: { base64: 'SGk=', filename: 'note.txt' } }],
		},
	});
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body)).attachments).toEqual([
		{ filename: 'note.txt', file: 'SGk=' },
	]);
	const get = cases.find((x) => x.id === 'tickets.getReplyAttachment')!;
	mock.mockResolvedValueOnce(
		Response.json({
			attachment: [
				{ file: 'SGk=', filename: 'note.txt', content_type: 'text/plain' },
			],
		}),
	);
	expect(await call(get.id, get.args)).toMatchObject({
		attachment: [{ file: { byteLength: 2, filename: 'note.txt' } }],
	});
});

const providerSamples: { id: Id; response: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'provider-samples.json'), 'utf8'),
);
it.each(providerSamples)(
	'accepts a sanitized provider sample for $id',
	async (example) => {
		const c = cases.find((x) => x.id === example.id)!;
		mock.mockResolvedValueOnce(reply(example.response, c.status));
		const value = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(value).success).toBe(true);
	},
);

it.each([
	'vpcs.listNatGateways',
	'vpcs.listNatGatewayFirewallRules',
	'vpcs.listNatGatewayPortForwardingRules',
	'vpcs.listNatGatewayVirtualIps',
	'vpcs.listNatGatewayDnsOverrides',
] as const)('sends the cursor and page size for %s', async (id) => {
	const c = cases.find((x) => x.id === id)!;
	mock.mockResolvedValueOnce(Response.json(c.response));
	await call(id, { ...c.args, per_page: 5, cursor: 'next' });
	const q = new URL(String(mock.mock.calls[0]![0])).searchParams;
	expect(q.get('cursor')).toBe('next');
	expect(q.get('per_page')).toBe('5');
});
it('accepts Kafka REST and registry URI strings', async () => {
	const c = cases.find((x) => x.id === 'databases.get')!;
	const data = structuredClone(c.response) as {
		database: Record<string, unknown>;
	};
	data.database.kafka_rest_uri = 'https://kafka.example.org';
	data.database.schema_registry_uri = 'https://registry.example.org';
	mock.mockResolvedValueOnce(Response.json(data));
	expect(await call(c.id, c.args)).toMatchObject({
		database: { kafka_rest_uri: 'https://kafka.example.org' },
	});
});

it('passes through the machine code without echoing the error message', async () => {
	const change = cases.find(
		(x) =>
			x.risk === 'destructive' && x.args.body && !/upload|deploy/i.test(x.id),
	)!;
	mock.mockResolvedValueOnce(
		Response.json({ code: 'NOT_ALLOWED', message: key }, { status: 400 }),
	);
	const failure = await call(change.id, change.args).catch(
		(error: unknown) => error,
	);
	expect(failure).toBeInstanceOf(ApiError);
	expect(String(failure)).toContain('NOT_ALLOWED');
	expect(String(failure)).not.toContain(key);
	expect(String(failure)).not.toContain('before retrying');
});

it.each([
	'cdns.listPullZones',
	'cdns.listPushZones',
	'vpcs.list',
	'vpcs.listAttachments',
	'vpcs.listNatGateways',
	'vpcs.listNatGatewayFirewallRules',
	'vpcs.listNatGatewayPortForwardingRules',
	'vpcs.listNatGatewayVirtualIps',
	'vpcs.listNatGatewayDnsOverrides',
	'users.listIpAllowlist',
	'users.list',
	'sshKeys.list',
	'snapshots.list',
	'reservedIps.list',
	'os.list',
	'applications.list',
	'applications.listVariables',
	'account.listBgpPrefixes',
	'account.listCustomSubscriptions',
	'backups.list',
	'blocks.list',
	'blocks.listSnapshots',
	'firewalls.listGroups',
	'firewalls.listRules',
	'iso.list',
	'iso.listPublic',
	'objectStorage.list',
	'objectStorage.listClusters',
	'objectStorage.listTiers',
	'objectStorage.listClusterTiers',
	'domains.list',
	'domains.listRecords',
	'regions.list',
	'regions.listAvailablePlans',
	'loadBalancers.list',
	'loadBalancers.listForwardingRules',
	'loadBalancers.listGlobalRegions',
	'plans.list',
	'bareMetals.list',
	'bareMetals.listReverseIpv6',
	'instances.list',
	'instances.listVpcs',
	'instances.listIpv6Reverse',
	'instances.listUpgrades',
	'bareMetals.listUpgrades',
	'bareMetals.listVpcs',
	'loadBalancers.listFirewallRules',
	'kubernetes.listClusters',
	'kubernetes.listResources',
	'kubernetes.listNodes',
	'kubernetes.listUpgrades',
	'kubernetes.listApplications',
	'kubernetes.listClusterApplications',
	'kubernetes.listNodePools',
	'kubernetes.listNodePoolNodes',
	'kubernetes.listVersions',
	'billing.listHistory',
	'billing.listInvoices',
	'billing.listInvoiceItems',
	'databases.listPlans',
	'databases.list',
	'databases.listUsers',
	'databases.listSchemas',
	'databases.listTopics',
	'databases.listQuotas',
	'databases.listAvailableConnectors',
	'databases.listConnectors',
	'databases.listMaintenanceUpdates',
	'databases.listConnectionPools',
	'databases.listAdvancedOptions',
	'databases.listAdvancedOptionsPgbouncer',
	'databases.listAdvancedOptionsKafkaRest',
	'databases.listAdvancedOptionsSchemaRegistry',
	'databases.listAdvancedOptionsKafkaConnect',
	'databases.listAvailableVersions',
	'tickets.list',
	'tickets.listSeverityOptions',
	'tickets.listReplies',
	'vfs.listRegions',
	'vfs.list',
	'vfs.listAttachments',
	'policies.list',
	'policies.listGroups',
	'policies.listUsers',
	'roles.list',
	'roles.listGroups',
	'roles.listUsers',
	'roles.listPolicies',
	'groups.list',
	'groups.listMembers',
	'groups.listRoles',
	'groups.listPolicies',
	'users.listCurrentGroups',
	'users.listCurrentRoles',
	'users.listCurrentPolicies',
	'users.listGroups',
] as const)('rejects a missing collection envelope for %s', async (id) => {
	const c = cases.find((x) => x.id === id)!;
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(id, c.args)).rejects.toThrow('Invalid or empty');
});

it('round-trips customer text that contains a reset link and a verification code', async () => {
	const content = JSON.stringify({
		secret: 'secret label',
		token: 'token label',
		authorization: 'approved',
		webhook_url:
			'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456',
	});
	const source = cases.find((x) => x.id === 'domains.getRecord')!;
	const save = cases.find((x) => x.id === 'domains.updateRecord')!;
	mock
		.mockResolvedValueOnce(
			reply(
				{
					...(source.response as object),
					record: {
						id: 'rec',
						name: '@',
						type: 'TXT',
						data: content,
						ttl: 600,
					},
				},
				source.status,
			),
		)
		.mockResolvedValueOnce(reply(save.response, save.status));
	const result = (await call(source.id, source.args)) as {
		record: { data: string };
	};
	const value = result.record!.data!;
	expect(value).toBe(content);
	await call(save.id, { ...save.args, body: { data: value } });
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body)).data).toBe(content);
});

it('rejects an eleventh ticket file before preparing any attachments', async () => {
	const file = { filename: 'a.txt', file: { base64: 'SGk=' } };
	const body = {
		subject: 'request',
		description: 'details',
		attachments: Array(10).fill(file),
	};
	expect(
		endpointSchemas['tickets.create'].input.safeParse({ body }).success,
	).toBe(true);
	await expect(
		call('tickets.create', {
			body: { ...body, attachments: Array(11).fill(file) },
		}),
	).rejects.toThrow('attachments');
	expect(mock).not.toHaveBeenCalled();
});
it('keeps the API key identifier without exposing the credential', async () => {
	const c = cases.find((x) => x.id === 'users.getApiKey')!;
	mock.mockResolvedValueOnce(
		Response.json({ api_key: { id: 'key-id', api_key: key } }),
	);
	expect(await call(c.id, c.args)).toEqual({ api_key: { id: 'key-id' } });
});

it('rejects an empty object in place of a resource or collection', () => {
	const acknowledgements: string[] = [];
	for (const c of cases) {
		if (acknowledgements.includes(c.id)) continue;
		if (endpointSchemas[c.id].output.safeParse({}).success)
			throw new Error(c.id + ' accepted an empty object');
	}
});
it('warns about an uncertain write after a connection reset', async () => {
	const c = cases.find(
		(x) =>
			x.risk === 'destructive' && x.args.body && !/upload|deploy/i.test(x.id),
	)!;
	mock.mockRejectedValueOnce(new Error('ECONNRESET'));
	await expect(call(c.id, c.args)).rejects.toThrow(
		'Check the outcome before retrying',
	);
	expect(mock).toHaveBeenCalledTimes(1);
});

it.each([
	['cdns.listPullZones', 'pull_zones'],
	['cdns.listPushZones', 'push_zones'],
	['vpcs.list', 'vpcs'],
	['vpcs.listAttachments', 'attachments'],
	['vpcs.listNatGateways', 'nat_gateways'],
	['vpcs.listNatGatewayFirewallRules', 'firewall_rules'],
	['vpcs.listNatGatewayPortForwardingRules', 'port_forwarding_rules'],
	['vpcs.listNatGatewayVirtualIps', 'virtual_ips'],
	['vpcs.listNatGatewayDnsOverrides', 'dns_overrides'],
	['users.listIpAllowlist', 'ip_whitelist'],
	['users.list', 'users'],
	['sshKeys.list', 'ssh_keys'],
	['snapshots.list', 'snapshots'],
	['reservedIps.list', 'reserved_ips'],
	['os.list', 'os'],
	['applications.list', 'applications'],
	['applications.listVariables', 'variables'],
	['account.listBgpPrefixes', 'prefixes'],
	['account.listCustomSubscriptions', 'custom_subscriptions'],
	['backups.list', 'backups'],
	['blocks.list', 'blocks'],
	['blocks.listSnapshots', 'snapshots'],
	['firewalls.listGroups', 'firewall_groups'],
	['firewalls.listRules', 'firewall_rules'],
	['iso.list', 'isos'],
	['iso.listPublic', 'public_isos'],
	['objectStorage.list', 'object_storages'],
	['objectStorage.listClusters', 'clusters'],
	['objectStorage.listTiers', 'tiers'],
	['objectStorage.listClusterTiers', 'tiers'],
	['domains.list', 'domains'],
	['domains.listRecords', 'records'],
	['regions.list', 'regions'],
	['loadBalancers.list', 'load_balancers'],
	['loadBalancers.listForwardingRules', 'forwarding_rules'],
	['loadBalancers.listGlobalRegions', 'global_regions'],
	['plans.list', 'plans'],
	['bareMetals.list', 'bare_metals'],
	['bareMetals.listReverseIpv6', 'reverse_ipv6s'],
	['instances.list', 'instances'],
	['instances.listVpcs', 'vpcs'],
	['instances.listIpv6Reverse', 'reverse_ipv6s'],
	['bareMetals.listVpcs', 'vpcs'],
	['loadBalancers.listFirewallRules', 'firewall_rules'],
	['kubernetes.listClusters', 'vke_clusters'],
	['kubernetes.listNodes', 'worker_nodes'],
	['kubernetes.listUpgrades', 'available_upgrades'],
	['kubernetes.listApplications', 'apps'],
	['kubernetes.listClusterApplications', 'app_deployments'],
	['kubernetes.listNodePools', 'node_pools'],
	['kubernetes.listNodePoolLabels', 'labels'],
	['kubernetes.listNodePoolTaints', 'taints'],
	['kubernetes.listNodePoolNodes', 'worker_nodes'],
	['kubernetes.listVersions', 'versions'],
	['billing.listHistory', 'billing_history'],
	['billing.listInvoices', 'billing_invoices'],
	['billing.listInvoiceItems', 'invoice_items'],
	['databases.listPlans', 'plans'],
	['databases.list', 'databases'],
	['databases.listUsers', 'users'],
	['databases.listSchemas', 'dbs'],
	['databases.listTopics', 'topics'],
	['databases.listQuotas', 'quotas'],
	['databases.listAvailableConnectors', 'available_connectors'],
	['databases.listConnectors', 'connectors'],
	['databases.listMaintenanceUpdates', 'available_updates'],
	['databases.listAlerts', 'alerts'],
	['databases.listConnectionPools', 'connection_pools'],
	['databases.listAdvancedOptions', 'available_options'],
	['databases.listAdvancedOptionsPgbouncer', 'available_options'],
	['databases.listAdvancedOptionsKafkaRest', 'available_options'],
	['databases.listAdvancedOptionsSchemaRegistry', 'available_options'],
	['databases.listAdvancedOptionsKafkaConnect', 'available_options'],
	['databases.listAvailableVersions', 'available_versions'],
	['tickets.list', 'tickets'],
	['tickets.listReplies', 'replies'],
	['vfs.listRegions', 'regions'],
	['vfs.list', 'vfs'],
	['vfs.listAttachments', 'attachments'],
	['policies.list', 'policies'],
	['policies.listGroups', 'policy_group_relationships'],
	['policies.listUsers', 'policy_user_relationships'],
	['roles.list', 'roles'],
	['roles.listGroups', 'role_group_relationships'],
	['roles.listUsers', 'role_user_relationships'],
	['roles.listPolicies', 'role_policy_relationships'],
	['groups.list', 'groups'],
	['groups.listMembers', 'members'],
	['groups.listRoles', 'role_group_relationships'],
	['groups.listPolicies', 'policy_group_relationships'],
	['users.listCurrentGroups', 'groups'],
	['users.listCurrentRoles', 'roles'],
	['users.listCurrentPolicies', 'policies'],
	['users.listGroups', 'groups'],
] as const)(
	'requires the collection in %s but accepts an empty array',
	(id, field) => {
		const c = cases.find((x) => x.id === id)!;
		const schema = endpointSchemas[id].output;
		expect(schema.safeParse({ meta: {} }).success).toBe(false);
		expect(
			schema.safeParse({ ...(c.response as object), [field]: [] }).success,
		).toBe(true);
	},
);

it('omits database URLs with embedded passwords', async () => {
	const item = cases.find((x) => x.id === 'databases.get')!;
	const raw = structuredClone(item.response) as {
		database: Record<string, unknown>;
	};
	raw.database.kafka_rest_uri = 'https://user:' + key + '@example.org/path';
	raw.database.schema_registry_uri = 'https://example.org';
	mock.mockResolvedValueOnce(Response.json(raw));
	const result = await call(item.id, item.args);
	expect(JSON.stringify(result)).not.toContain(key);
	expect(result).toMatchObject({
		database: { schema_registry_uri: 'https://example.org' },
	});
});

it('accepts the database alert object in the schema as well as the documented list', async () => {
	const c = cases.find((x) => x.id === 'databases.listAlerts')!;
	const alerts = { id: 'alert-id', message_type: 'MAINTENANCE SCHEDULED' };
	mock.mockResolvedValueOnce(Response.json({ alerts }));
	await expect(call(c.id, c.args)).resolves.toMatchObject({ alerts });
});

it('removes the cluster config only from its documented resource', async () => {
	const item = cases.find((x) => x.id === 'kubernetes.getCluster')!;
	const raw = structuredClone(item.response) as {
		vke_cluster: Record<string, unknown>;
	};
	raw.vke_cluster.kube_config = key;
	raw.vke_cluster.labels = { token: 'keep', secret: 'label' };
	mock.mockResolvedValueOnce(Response.json(raw));
	const result = await call(item.id, item.args);
	expect(JSON.stringify(result)).not.toContain(key);
	expect(result).toMatchObject({
		vke_cluster: { labels: { token: 'keep', secret: 'label' } },
	});
});

it.each([
	[
		'kubernetes.getNodePool',
		'kubernetes.updateNodePool',
		'node_pool',
		'labels',
		'labels',
	],
	[
		'databases.getConnector',
		'databases.updateConnector',
		'connector',
		'config',
		'config',
	],
	[
		'policies.get',
		'policies.update',
		'policy',
		'policy_document',
		'policy_document',
	],
] as const)(
	'round-trips customer keys from %s through %s',
	async (read, edit, resource, field, argument) => {
		const load = cases.find((x) => x.id === read)!;
		const save = cases.find((x) => x.id === edit)!;
		const customer = {
			secret: 'one',
			token: 'two',
			authorization: 'three',
			webhook_url: 'four',
		};
		const payload: unknown =
			String(field) === 'tags'
				? Object.keys(customer)
				: String(field) === 'custom_labels'
					? JSON.stringify(customer)
					: customer;
		const data = structuredClone(load.response) as Record<
			string,
			Record<string, unknown>
		>;
		const target = resource ? data[resource]! : data;
		Object.assign(target, { [field]: payload });
		mock
			.mockResolvedValueOnce(Response.json(data))
			.mockResolvedValueOnce(reply(save.response, save.status));
		const result = (await call(read, load.args)) as Record<
			string,
			Record<string, unknown>
		>;
		const value = (resource ? result[resource]! : result)[field];
		expect(value).toEqual(payload);
		await call(edit, {
			...save.args,
			body: { ...(save.args.body as object), [argument]: value },
		});
		expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))[argument]).toEqual(
			payload,
		);
	},
);

const requestExamples: { id: Id; body: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'request-examples.json'), 'utf8'),
);
it.each(requestExamples)(
	'accepts the provider request for $id',
	({ id, body }) => {
		const c = cases.find((x) => x.id === id)!;
		expect(endpointSchemas[id].input.parse({ ...c.args, body })).toBeDefined();
	},
);

it.each([
	'loadBalancers.list',
	'loadBalancers.get',
	'loadBalancers.create',
] as const)('hides the encoded private key in %s', async (id) => {
	const ex = cases.find((x) => x.id === id)!;
	const item = { id: 'example', has_ssl: true, ssl_cert_b64: key };
	const payload =
		id === 'loadBalancers.list'
			? { load_balancers: [item] }
			: { load_balancer: item };
	mock.mockResolvedValueOnce(Response.json(payload, { status: ex.status }));
	const out = JSON.stringify(await call(id, ex.args));
	expect(out).not.toContain(key);
	expect(out).toContain('has_ssl');
});
it('shows a generated API key only when creating a service user', async () => {
	const item = { id: 'service', api_key: key };
	const create = cases.find((x) => x.id === 'users.create')!;
	mock.mockResolvedValueOnce(Response.json({ user: item }, { status: 201 }));
	expect(
		await call(create.id, {
			body: { ...(create.args.body as object), service_user: true },
		}),
	).toMatchObject({ user: item });
	for (const id of ['users.get', 'users.list', 'users.create'] as const) {
		const ex = cases.find((x) => x.id === id)!;
		mock.mockResolvedValueOnce(
			Response.json(
				id === 'users.list'
					? { users: [item, { user: item }] }
					: { user: item },
			),
		);
		const args =
			id === 'users.create'
				? { body: { ...(ex.args.body as object), service_user: false } }
				: ex.args;
		expect(JSON.stringify(await call(id, args))).not.toContain(key);
	}
});
it.each([
	['instances.reinstall', 'instances.get', 'instance', 'default_password'],
	['bareMetals.reinstall', 'bareMetals.get', 'bare_metal', 'default_password'],
	['databases.create', 'databases.get', 'database', 'password'],
	['databases.createUser', 'databases.getUser', 'user', 'password'],
	[
		'objectStorage.create',
		'objectStorage.get',
		'object_storage',
		's3_secret_key',
	],
] as const)(
	'returns a generated credential on %s only',
	async (create, read, field, credential) => {
		for (const id of [create, read]) {
			const ex = cases.find((x) => x.id === id)!;
			const copy = structuredClone(ex.response) as Record<
				string,
				Record<string, unknown>
			>;
			copy[field]![credential] = key;
			mock.mockResolvedValueOnce(Response.json(copy, { status: ex.status }));
			const value = await call(
				id,
				id === 'databases.createUser'
					? { ...ex.args, body: { username: 'reader' } }
					: ex.args,
			);
			expect(JSON.stringify(value).includes(key)).toBe(id === create);
		}
	},
);

it.each([
	'bareMetals.list',
	'bareMetals.get',
	'bareMetals.create',
	'bareMetals.update',
	'bareMetals.reinstall',
] as const)(
	'hides the console address in the complete %s response',
	async (id) => {
		const ex = cases.find((x) => x.id === id)!;
		const response = structuredClone(ex.response) as {
			bare_metals?: Record<string, unknown>[];
			bare_metal?: Record<string, unknown>;
		};
		const record =
			id === 'bareMetals.list'
				? response.bare_metals![0]!
				: response.bare_metal!;
		const kvm = 'https://console.vultr.com/subs/vps/novnc/api.php?data=' + key;
		Object.assign(record, {
			kvm,
			default_password: 'one-time',
			metadata: { kvm: 'customer value' },
		});
		mock.mockResolvedValueOnce(Response.json(response, { status: ex.status }));
		const result = (await call(id, ex.args)) as typeof response;
		const saved =
			id === 'bareMetals.list' ? result.bare_metals![0]! : result.bare_metal!;
		expect(saved).not.toHaveProperty('kvm');
		expect(saved.id).toBe(record.id);
		expect(saved.metadata).toEqual({ kvm: 'customer value' });
		expect(saved.default_password).toBe(
			id === 'bareMetals.create' || id === 'bareMetals.reinstall'
				? 'one-time'
				: undefined,
		);
	},
);
it('protects the alternate baremetal create envelope and accepts a null password', async () => {
	const ex = cases.find((x) => x.id === 'bareMetals.create')!;
	mock.mockResolvedValueOnce(
		Response.json(
			{ baremetal: { id: 'created', kvm: key, default_password: null } },
			{ status: 202 },
		),
	);
	expect(await call(ex.id, ex.args)).toEqual({
		baremetal: { id: 'created', default_password: null },
	});
});
it.each(['', 'provided'])(
	'returns a database reset credential only for an empty input (%s)',
	async (password) => {
		const ex = cases.find((x) => x.id === 'databases.updateUser')!;
		mock.mockResolvedValueOnce(
			Response.json(
				{ user: { username: 'reader', password: key, access_key: key } },
				{ status: 202 },
			),
		);
		const result = await call(ex.id, { ...ex.args, body: { password } });
		expect(result).toEqual({
			user: {
				username: 'reader',
				...(password === '' ? { password: key } : {}),
			},
		});
		expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
			password,
		});
	},
);
it.each([
	'instances.create',
	'instances.reinstall',
	'bareMetals.reinstall',
	'databases.create',
	'databases.createUser',
	'users.create',
	'objectStorage.create',
] as const)('accepts nullable one-time fields in %s', (id) => {
	const ex = cases.find((x) => x.id === id)!;
	const response = structuredClone(ex.response) as Record<
		string,
		Record<string, unknown>
	>;
	Object.assign(Object.values(response)[0]!, {
		default_password: null,
		password: null,
		access_key: null,
		api_key: null,
		s3_access_key: null,
		s3_secret_key: null,
	});
	expect(endpointSchemas[id].output.safeParse(response).success).toBe(true);
});
