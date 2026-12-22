// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { hetzner } from './index';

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
const plugin = hetzner({
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).hetzner.api;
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
		expect(url.origin + url.pathname).toBe(
			'https://api.hetzner.cloud/v1' + c.path,
		);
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
		expect(h.get('Authorization')).toBe('Bearer ' + key);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		if (c.status !== 204 && c.response !== null) {
			mock.mockResolvedValueOnce(new Response('invalid JSON'));
			await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		}
	},
);
it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'servers.list') =>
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
	expect(endpointSchemas[c.id].output.parse(c.response)).toBeDefined();
});
it('rejects empty reads and preserves customer-defined field names', async () => {
	const c = cases.find((item) => item.id === 'servers.list')!;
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

it('drops secondary DNS credentials but keeps zone metadata and user labels', async () => {
	const item = {
		id: 1,
		labels: { env: 'prod' },
		primary_nameservers: [{ tsig_key: key, tsig_algorithm: 'hmac-sha256' }],
	};
	mock.mockResolvedValueOnce(Response.json({ zones: [item] }));
	expect(await call('zones.list', {})).toMatchObject({
		zones: [
			{
				labels: { env: 'prod' },
				primary_nameservers: [{ tsig_algorithm: 'hmac-sha256' }],
			},
		],
	});
});

it('returns a generated password only on provisioning', async () => {
	const c = cases.find((x) => x.id === 'servers.create')!;
	const data = structuredClone(c.response) as Record<string, unknown>;
	const target = data;
	target.root_password = key;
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

it.each([
	['floatingIps.create', { server: null, description: null }],
	['floatingIps.update', { description: null }],
	['primaryIps.create', { assignee_id: null }],
	['zones.createRrset', { ttl: null }],
	['zones.addRrsetRecords', { ttl: null }],
] as const)('accepts documented nullable fields for %s', async (op, patch) => {
	const c = cases.find((x) => x.id === op)!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(op, { ...c.args, body: { ...(c.args.body as object), ...patch } });
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toMatchObject(patch);
});

it.each(cases.filter((item) => item.response === null))(
	'accepts a documented empty $id reply',
	async (c) => {
		mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
		expect(await call(c.id, c.args)).toBeNull();
	},
);

it('isolates networks.createWithRoutes inputs from ordinary edits', () => {
	const args = cases.find(
		(item) => item.id === 'networks.createWithRoutes',
	)!.args;
	expect(endpointSchemas['networks.create'].input.safeParse(args).success).toBe(
		false,
	);
	expect(endpointMeta['networks.createWithRoutes'].riskLevel).toBe(
		'destructive',
	);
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

it('passes through the machine code without echoing the error message', async () => {
	const change = cases.find(
		(x) =>
			x.risk === 'destructive' && x.args.body && !/upload|deploy/i.test(x.id),
	)!;
	mock.mockResolvedValueOnce(
		Response.json(
			{ error: { code: 'NOT_ALLOWED', message: key } },
			{ status: 400 },
		),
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
	'actions.list',
	'certificates.list',
	'certificates.listActions',
	'certificates.listActionsForCertificate',
	'firewalls.list',
	'firewalls.listActions',
	'firewalls.listActionsForFirewall',
	'floatingIps.list',
	'floatingIps.listActions',
	'floatingIps.listActionsForIp',
	'images.list',
	'images.listActions',
	'images.listActionsForImage',
	'isos.list',
	'loadBalancerTypes.list',
	'loadBalancers.list',
	'loadBalancers.listActions',
	'loadBalancers.listActionsForBalancer',
	'locations.list',
	'networks.list',
	'networks.listActions',
	'networks.listActionsForNetwork',
	'networks.listMembers',
	'placementGroups.list',
	'primaryIps.list',
	'primaryIps.listActions',
	'primaryIps.listActionsForIp',
	'serverTypes.list',
	'servers.list',
	'servers.listActions',
	'servers.listActionsForServer',
	'sshKeys.list',
	'volumes.list',
	'volumes.listActions',
	'volumes.listActionsForVolume',
	'zones.list',
	'zones.listActions',
	'zones.listActionsForZone',
	'zones.listRrsets',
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
	const source = cases.find((x) => x.id === 'floatingIps.get')!;
	const save = cases.find((x) => x.id === 'floatingIps.update')!;
	mock
		.mockResolvedValueOnce(
			reply(
				{
					...(source.response as object),
					floating_ip: { id: 1, name: 'site', description: content },
				},
				source.status,
			),
		)
		.mockResolvedValueOnce(reply(save.response, save.status));
	const result = (await call(source.id, source.args)) as {
		floating_ip: { description: string };
	};
	const value = result.floating_ip!.description!;
	expect(value).toBe(content);
	await call(save.id, { ...save.args, body: { description: value } });
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body)).description).toBe(
		content,
	);
});

it('uses the provisioned server id to look up its public address', async () => {
	const create = cases.find((x) => x.id === 'servers.create')!;
	mock.mockResolvedValueOnce(Response.json(create.response));
	const created = (await call(create.id, create.args)) as {
		server: { id: number };
	};
	mock.mockResolvedValueOnce(
		Response.json({
			server: {
				id: created.server.id,
				status: 'running',
				public_net: { ipv4: { ip: '192.0.2.15' } },
			},
		}),
	);
	const server = await api.servers.get({ id: String(created.server.id) });
	const address: string | null | undefined = server.server.public_net?.ipv4?.ip;
	expect(address).toBe('192.0.2.15');
	expect(server).toMatchObject({
		server: { public_net: { ipv4: { ip: '192.0.2.15' } } },
	});
	expect(String(mock.mock.calls[1]![0])).toBe(
		'https://api.hetzner.cloud/v1/servers/' + created.server.id,
	);
});
it('names a missing server type before making the request', async () => {
	await expect(
		call('servers.create', { body: { name: 'test', image: 'ubuntu-24.04' } }),
	).rejects.toThrow('body.server_type');
	expect(mock).not.toHaveBeenCalled();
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
	['actions.list', 'actions'],
	['certificates.list', 'certificates'],
	['certificates.listActions', 'actions'],
	['certificates.listActionsForCertificate', 'actions'],
	['firewalls.list', 'firewalls'],
	['firewalls.listActions', 'actions'],
	['firewalls.listActionsForFirewall', 'actions'],
	['floatingIps.list', 'floating_ips'],
	['floatingIps.listActions', 'actions'],
	['floatingIps.listActionsForIp', 'actions'],
	['images.list', 'images'],
	['images.listActions', 'actions'],
	['images.listActionsForImage', 'actions'],
	['isos.list', 'isos'],
	['loadBalancerTypes.list', 'load_balancer_types'],
	['loadBalancers.list', 'load_balancers'],
	['loadBalancers.listActions', 'actions'],
	['loadBalancers.listActionsForBalancer', 'actions'],
	['locations.list', 'locations'],
	['networks.list', 'networks'],
	['networks.listActions', 'actions'],
	['networks.listActionsForNetwork', 'actions'],
	['networks.listMembers', 'members'],
	['placementGroups.list', 'placement_groups'],
	['primaryIps.list', 'primary_ips'],
	['primaryIps.listActions', 'actions'],
	['primaryIps.listActionsForIp', 'actions'],
	['serverTypes.list', 'server_types'],
	['servers.list', 'servers'],
	['servers.listActions', 'actions'],
	['servers.listActionsForServer', 'actions'],
	['sshKeys.list', 'ssh_keys'],
	['volumes.list', 'volumes'],
	['volumes.listActions', 'actions'],
	['volumes.listActionsForVolume', 'actions'],
	['zones.list', 'zones'],
	['zones.listActions', 'actions'],
	['zones.listActionsForZone', 'actions'],
	['zones.listRrsets', 'rrsets'],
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

it('round-trips customer label names through a server update', async () => {
	const labels = {
		secret: 'one',
		token: 'two',
		authorization: 'three',
		webhook_url: 'four',
	};
	mock
		.mockResolvedValueOnce(Response.json({ server: { id: 1, labels } }))
		.mockResolvedValueOnce(Response.json({ server: { id: 1, labels } }));
	const server = await api.servers.get({ id: 1 });
	await call('servers.update', {
		id: 1,
		body: { labels: server.server.labels },
	});
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({ labels });
});

it.each([
	[
		'certificates.get',
		'certificates.update',
		'certificate',
		'labels',
		'labels',
	],
	['firewalls.get', 'firewalls.update', 'firewall', 'labels', 'labels'],
	['floatingIps.get', 'floatingIps.update', 'floating_ip', 'labels', 'labels'],
	['images.get', 'images.update', 'image', 'labels', 'labels'],
	[
		'loadBalancers.get',
		'loadBalancers.update',
		'load_balancer',
		'labels',
		'labels',
	],
	['networks.get', 'networks.update', 'network', 'labels', 'labels'],
	[
		'placementGroups.get',
		'placementGroups.update',
		'placement_group',
		'labels',
		'labels',
	],
	['primaryIps.get', 'primaryIps.update', 'primary_ip', 'labels', 'labels'],
	['servers.get', 'servers.update', 'server', 'labels', 'labels'],
	['sshKeys.get', 'sshKeys.update', 'ssh_key', 'labels', 'labels'],
	['volumes.get', 'volumes.update', 'volume', 'labels', 'labels'],
	['zones.get', 'zones.update', 'zone', 'labels', 'labels'],
	['zones.getRrset', 'zones.updateRrset', 'rrset', 'labels', 'labels'],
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

it('edits and saves firewall rules without losing a nullable description or sending a null ICMP port', async () => {
	const rule = {
		direction: 'in',
		protocol: 'icmp',
		source_ips: ['192.0.2.0/24'],
		destination_ips: [],
		description: null,
		port: null,
	};
	mock
		.mockResolvedValueOnce(
			Response.json({ firewall: { id: 42, rules: [rule] } }),
		)
		.mockResolvedValueOnce(Response.json({ actions: [] }));
	const result = await api.firewalls.get({ id: 42 });
	const rules = result.firewall.rules!.map((entry) => ({
		...(entry as object),
		source_ips: ['192.0.2.16/32'],
	}));
	await call('firewalls.setRules', { id: 42, body: { rules } });
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({
		rules: [
			{
				direction: 'in',
				protocol: 'icmp',
				description: null,
				source_ips: ['192.0.2.16/32'],
				destination_ips: [],
			},
		],
	});
});
it('never falls back to certificate upload or accepts private keys', async () => {
	const item = cases.find((x) => x.id === 'certificates.createManaged')!;
	const body = { name: 'web', domain_names: ['example.com'] };
	for (const extra of [{ private_key: key }, { type: 'uploaded' }])
		await expect(
			call(item.id, { body: { ...body, ...extra } }),
		).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(Response.json(item.response, { status: 201 }));
	expect(await call(item.id, { body })).toMatchObject({
		action: { id: 13 },
		certificate: { id: 897 },
	});
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		...body,
		type: 'managed',
	});
});
it('accepts null address choices and an inherited record TTL', () => {
	expect(
		endpointSchemas['servers.create'].input.safeParse({
			body: {
				name: 'web',
				server_type: 'cx23',
				image: 'ubuntu-24.04',
				public_net: { ipv4: null, ipv6: null },
			},
		}).success,
	).toBe(true);
	expect(
		endpointSchemas['zones.create'].input.safeParse({
			body: {
				name: 'example.org',
				mode: 'primary',
				rrsets: [
					{
						name: 'www',
						type: 'A',
						ttl: null,
						records: [{ value: '192.0.2.1' }],
					},
				],
			},
		}).success,
	).toBe(true);
});

it.each(['loadBalancers.addTarget', 'loadBalancers.removeTarget'] as const)(
	'requires the matching target for %s',
	async (id) => {
		for (const type of ['server', 'label_selector', 'ip'])
			await expect(call(id, { id: 1, body: { type } })).rejects.toThrow(
				'body.' + type,
			);
		expect(mock).not.toHaveBeenCalled();
	},
);
it('only accepts SSH key metadata as a write', () => {
	expect(endpointMeta['sshKeys.update'].riskLevel).toBe('write');
	for (const field of ['public_key', 'force', 'overwrite', 'source'])
		expect(
			endpointSchemas['sshKeys.update'].input.safeParse({
				id: 1,
				body: { [field]: 'value' },
			}).success,
		).toBe(false);
});
it('types one-time passwords on create and rebuild', async () => {
	const create = cases.find((x) => x.id === 'servers.create')!,
		rebuild = cases.find((x) => x.id === 'servers.rebuild')!;
	mock
		.mockResolvedValueOnce(
			Response.json({ ...(create.response as object), root_password: key }),
		)
		.mockResolvedValueOnce(
			Response.json({ ...(rebuild.response as object), root_password: null }),
		);
	const result = await api.servers.create({
		body: { name: 'demo', server_type: 'cx23', image: 'ubuntu-24.04' },
	});
	const password: string | null | undefined = result.root_password;
	expect(password).toBe(key);
	expect(
		(await api.servers.rebuild({ id: 1, body: { image: 'ubuntu-24.04' } }))
			.root_password,
	).toBeNull();
});
