// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { scaleway } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	// Each route has its own fields, validated by the corresponding input schema.
	args: Record<string, unknown>;
	// Fixtures span multiple response shapes and are validated by operation ID.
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
const plugin = scaleway({
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).scaleway.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	// The fixture chooses the group at runtime, so check it before looking up a method.
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	// The method name comes from a fixture and must resolve to a callable.
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
// The session, build and release APIs return different unvalidated envelopes.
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
		mock.mockResolvedValueOnce(
			c.id === 'userData.get'
				? new Response(String(c.response))
				: reply(c.response, c.status),
		);
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe('https://api.scaleway.com' + c.path);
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
		expect(
			c.id === 'userData.set'
				? init?.body
				: init?.body
					? JSON.parse(String(init.body))
					: undefined,
		).toEqual(
			c.id === 'images.create'
				? { ...(c.args.body as object), public: false }
				: c.args.body,
		);
		const h = new Headers(init?.headers);
		expect(h.get('Accept')).toBe(
			c.id === 'userData.get' ? 'text/plain' : 'application/json',
		);
		expect(h.get('Content-Type')).toBe(
			c.id === 'userData.set'
				? 'text/plain'
				: c.args.body === undefined
					? null
					: 'application/json',
		);
		expect(h.get('X-Auth-Token')).toBe('' + key);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		if (c.id === 'userData.get') {
			expect(result).toBe(c.response);
			mock.mockResolvedValueOnce(new Response(''));
			await expect(call(c.id, c.args)).resolves.toBe('');
		} else if (c.status !== 204 && c.response !== null) {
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
		// A promise can reject with a non-Error value.
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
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
it('accepts real disk slots in volume maps', () => {
	const c = cases.find((x) => x.id === 'servers.create')!;
	expect(
		endpointSchemas[c.id].input.safeParse({
			...c.args,
			body: {
				...(c.args.body as object),
				volumes: { '0': { id: 'volume-123' } },
			},
		}).success,
	).toBe(true);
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
		// A promise can reject with a non-Error value.
	).catch((error: unknown) => error);
	expect(e).toBeInstanceOf(Error);
	expect(String(e)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('accepts encoded punctuation in identifiers and rejects traversal', async () => {
	for (const c of cases) {
		for (const [, id] of routes[c.id].path.matchAll(/\{([\w-]+)\}/g)) {
			mock.mockClear();
			if (!id || typeof c.args[id] !== 'string') continue;
			const args = { ...c.args, [id]: 'ref%?#' };
			if (!endpointSchemas[c.id].input.safeParse(args).success) continue;
			mock.mockResolvedValueOnce(reply(c.response, c.status));
			await call(c.id, args);
			expect(String(mock.mock.calls[0]![0])).toContain('ref%25%3F%23');
			for (const bad of ['.', '..', 'a\\b', 'a\nb'])
				await expect(call(c.id, { ...args, [id]: bad })).rejects.toThrow();
			expect(mock).toHaveBeenCalledTimes(1);
		}
	}
});
it('accepts any successful no-content response for documented empty routes', async () => {
	const c = cases.find((c) => c.response === null);
	if (!c) return;
	mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(call(c.id, c.args)).resolves.toBeNull();
});

it('preserves customer metadata including nested key names', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			servers: [],
			metadata: {
				env: 'prod',
				token: 'label',
				sub: { api_key: key, description: 'example' },
			},
		}),
	);
	expect(await call('servers.list', { zone: 'fr-par-1' })).toEqual({
		servers: [],
		metadata: {
			env: 'prod',
			token: 'label',
			sub: { api_key: key, description: 'example' },
		},
	});
});

it.each([
	['ips.update', 'server'],
	['servers.update', 'placement_group'],
] as const)('can remove an association on %s', async (op, field) => {
	const c = cases.find((x) => x.id === op)!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(op, { ...c.args, body: { [field]: null } });
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		[field]: null,
	});
});

it.each(cases.filter((item) => item.response === null))(
	'accepts a documented empty $id reply',
	async (c) => {
		mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
		expect(await call(c.id, c.args)).toBeNull();
	},
);

it('isolates images.createWithVisibility inputs from ordinary edits', () => {
	const args = cases.find(
		(item) => item.id === 'images.createWithVisibility',
	)!.args;
	expect(endpointSchemas['images.create'].input.safeParse(args).success).toBe(
		false,
	);
	expect(endpointMeta['images.createWithVisibility'].riskLevel).toBe(
		'destructive',
	);
});

it('isolates images.changeVisibility inputs from ordinary edits', () => {
	const args = cases.find(
		(item) => item.id === 'images.changeVisibility',
	)!.args;
	expect(endpointSchemas['images.update'].input.safeParse(args).success).toBe(
		false,
	);
	expect(endpointMeta['images.changeVisibility'].riskLevel).toBe('destructive');
});

// Fixtures span multiple response shapes and are validated by operation ID.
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

it('retains documentation links without credential markers', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			servers: [],
			description: 'See https://example.org/docs/auth/guide',
		}),
	);
	expect(await call('servers.list', { zone: 'fr-par-1' })).toMatchObject({
		description: 'See https://example.org/docs/auth/guide',
	});
});

it('passes through the machine code without echoing the error message', async () => {
	const change = cases.find(
		(x) =>
			x.risk === 'destructive' && x.args.body && !/upload|deploy/i.test(x.id),
	)!;
	mock.mockResolvedValueOnce(
		Response.json({ type: 'NOT_ALLOWED', message: key }, { status: 400 }),
	);
	const failure = await call(change.id, change.args).catch(
		// A promise can reject with a non-Error value.
		(error: unknown) => error,
	);
	expect(failure).toBeInstanceOf(ApiError);
	expect(String(failure)).toContain('NOT_ALLOWED');
	expect(String(failure)).not.toContain(key);
	expect(String(failure)).not.toContain('before retrying');
});

it.each([
	'images.list',
	'ips.list',
	'placementGroups.list',
	'securityGroups.list',
	'securityGroups.listRules',
	'securityGroups.listDefaultRules',
	'servers.list',
	'servers.listActions',
	'servers.listCompatibleTypes',
	'servers.listPrivateNics',
	'snapshots.list',
	'volumes.list',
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
	const source = cases.find((x) => x.id === 'images.get')!;
	const save = cases.find((x) => x.id === 'images.update')!;
	mock
		.mockResolvedValueOnce(
			reply(
				{
					...(source.response as object),
					image: { id: 'image', name: content },
				},
				source.status,
			),
		)
		.mockResolvedValueOnce(reply(save.response, save.status));
	const result = (await call(source.id, source.args)) as {
		image: { name: string };
	};
	const value = result.image!.name!;
	expect(value).toBe(content);
	await call(save.id, { ...save.args, body: { name: value } });
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body)).name).toBe(content);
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
	['images.list', 'images'],
	['ips.list', 'ips'],
	['placementGroups.list', 'placement_groups'],
	['securityGroups.list', 'security_groups'],
	['securityGroups.listRules', 'rules'],
	['securityGroups.listDefaultRules', 'rules'],
	['servers.list', 'servers'],
	['servers.listActions', 'actions'],
	['servers.listCompatibleTypes', 'compatible_types'],
	['servers.listPrivateNics', 'private_nics'],
	['snapshots.list', 'snapshots'],
	['volumes.list', 'volumes'],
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

it.each([
	['images.get', 'images.set', 'image', 'tags', 'tags'],
	['images.get', 'images.update', 'image', 'tags', 'tags'],
	['ips.get', 'ips.update', 'ip', 'tags', 'tags'],
	[
		'placementGroups.get',
		'placementGroups.set',
		'placement_group',
		'tags',
		'tags',
	],
	[
		'placementGroups.get',
		'placementGroups.update',
		'placement_group',
		'tags',
		'tags',
	],
	[
		'securityGroups.get',
		'securityGroups.set',
		'security_group',
		'tags',
		'tags',
	],
	[
		'securityGroups.get',
		'securityGroups.update',
		'security_group',
		'tags',
		'tags',
	],
	['servers.get', 'servers.update', 'server', 'tags', 'tags'],
	[
		'servers.getPrivateNic',
		'servers.updatePrivateNic',
		'private_nic',
		'tags',
		'tags',
	],
	['snapshots.get', 'snapshots.set', 'snapshot', 'tags', 'tags'],
	['snapshots.get', 'snapshots.update', 'snapshot', 'tags', 'tags'],
	['volumes.get', 'volumes.set', 'volume', 'tags', 'tags'],
	['volumes.get', 'volumes.update', 'volume', 'tags', 'tags'],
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
		// The field can contain a tag list, a string or a customer-defined map.
		const payload: unknown =
			String(field) === 'tags'
				? Object.keys(customer)
				: String(field) === 'custom_labels'
					? JSON.stringify(customer)
					: customer;
		const data = structuredClone(load.response) as Record<
			string,
			// The test inspects only selected fields across different operation shapes.
			Record<string, unknown>
		>;
		const target = resource ? data[resource]! : data;
		Object.assign(target, { [field]: payload });
		mock
			.mockResolvedValueOnce(Response.json(data))
			.mockResolvedValueOnce(reply(save.response, save.status));
		const result = (await call(read, load.args)) as Record<
			string,
			// The test inspects only selected fields across different operation shapes.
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

it('requires explicit firewall rules and lifecycle actions', async () => {
	for (const id of ['securityGroups.setRules', 'servers.runAction'] as const) {
		const c = cases.find((x) => x.id === id)!;
		await expect(call(id, { ...c.args, body: {} })).rejects.toThrow();
	}
	expect(mock).not.toHaveBeenCalled();
	const c = cases.find((x) => x.id === 'securityGroups.setRules')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, body: { rules: [] } });
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		rules: [],
	});
});
it('returns total counts and the Windows encrypted password', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ servers: [{ id: 1, admin_password_encrypted_value: 'encrypted' }] },
			{ headers: { 'X-Total-Count': '17' } },
		),
	);
	await expect(api.servers.list({ zone: 'fr-par-1' })).resolves.toMatchObject({
		totalCount: 17,
		servers: [{ admin_password_encrypted_value: 'encrypted' }],
	});
	await expect(call('servers.list', { zone: 'fr-par' })).rejects.toThrow(
		'zone',
	);
});

// Recorded responses from scaleway/terraform-provider-scaleway under
// internal/services/instance/testdata/security-group-{rules-position,with-no-port}.cassette.yaml.
it.each([
	{
		rules: [
			{
				id: '11111111-2222-4333-8444-000000000001',
				protocol: 'TCP',
				direction: 'outbound',
				ip_range: '0.0.0.0/0',
				dest_ip_range: null,
				dest_port_from: 25,
				dest_port_to: null,
				position: 1,
				editable: false,
				action: 'drop',
				zone: 'fr-par-1',
			},
			{
				id: '11111111-2222-4333-8444-000000000002',
				protocol: 'TCP',
				direction: 'outbound',
				ip_range: '0.0.0.0/0',
				dest_ip_range: null,
				dest_port_from: 465,
				dest_port_to: null,
				position: 2,
				editable: false,
				action: 'drop',
				zone: 'fr-par-1',
			},
			{
				id: '11111111-2222-4333-8444-000000000003',
				protocol: 'TCP',
				direction: 'outbound',
				ip_range: '0.0.0.0/0',
				dest_ip_range: null,
				dest_port_from: 587,
				dest_port_to: null,
				position: 3,
				editable: false,
				action: 'drop',
				zone: 'fr-par-1',
			},
			{
				id: '11111111-2222-4333-8444-000000000004',
				protocol: 'TCP',
				direction: 'outbound',
				ip_range: '::/0',
				dest_ip_range: null,
				dest_port_from: 25,
				dest_port_to: null,
				position: 4,
				editable: false,
				action: 'drop',
				zone: 'fr-par-1',
			},
			{
				id: '11111111-2222-4333-8444-000000000005',
				protocol: 'TCP',
				direction: 'outbound',
				ip_range: '::/0',
				dest_ip_range: null,
				dest_port_from: 465,
				dest_port_to: null,
				position: 5,
				editable: false,
				action: 'drop',
				zone: 'fr-par-1',
			},
			{
				id: '11111111-2222-4333-8444-000000000006',
				protocol: 'TCP',
				direction: 'outbound',
				ip_range: '::/0',
				dest_ip_range: null,
				dest_port_from: 587,
				dest_port_to: null,
				position: 6,
				editable: false,
				action: 'drop',
				zone: 'fr-par-1',
			},
			{
				id: '07ec3e4d-326f-4e57-a3cd-6f0109ae63c3',
				protocol: 'TCP',
				direction: 'inbound',
				ip_range: '0.0.0.0/0',
				dest_ip_range: null,
				dest_port_from: 8080,
				dest_port_to: null,
				position: 1,
				editable: true,
				action: 'accept',
				zone: 'fr-par-1',
			},
			{
				id: '94b2dc8f-f286-4490-923c-5cc8421e194c',
				protocol: 'TCP',
				direction: 'inbound',
				ip_range: '0.0.0.0/0',
				dest_ip_range: null,
				dest_port_from: 80,
				dest_port_to: null,
				position: 2,
				editable: true,
				action: 'drop',
				zone: 'fr-par-1',
			},
		],
	},
	{
		rules: [
			{
				id: '11111111-2222-4333-8444-000000000001',
				protocol: 'TCP',
				direction: 'outbound',
				ip_range: '0.0.0.0/0',
				dest_ip_range: null,
				dest_port_from: 25,
				dest_port_to: null,
				position: 1,
				editable: false,
				action: 'drop',
				zone: 'fr-par-1',
			},
			{
				id: '11111111-2222-4333-8444-000000000002',
				protocol: 'TCP',
				direction: 'outbound',
				ip_range: '0.0.0.0/0',
				dest_ip_range: null,
				dest_port_from: 465,
				dest_port_to: null,
				position: 2,
				editable: false,
				action: 'drop',
				zone: 'fr-par-1',
			},
			{
				id: '11111111-2222-4333-8444-000000000003',
				protocol: 'TCP',
				direction: 'outbound',
				ip_range: '0.0.0.0/0',
				dest_ip_range: null,
				dest_port_from: 587,
				dest_port_to: null,
				position: 3,
				editable: false,
				action: 'drop',
				zone: 'fr-par-1',
			},
			{
				id: '11111111-2222-4333-8444-000000000004',
				protocol: 'TCP',
				direction: 'outbound',
				ip_range: '::/0',
				dest_ip_range: null,
				dest_port_from: 25,
				dest_port_to: null,
				position: 4,
				editable: false,
				action: 'drop',
				zone: 'fr-par-1',
			},
			{
				id: '11111111-2222-4333-8444-000000000005',
				protocol: 'TCP',
				direction: 'outbound',
				ip_range: '::/0',
				dest_ip_range: null,
				dest_port_from: 465,
				dest_port_to: null,
				position: 5,
				editable: false,
				action: 'drop',
				zone: 'fr-par-1',
			},
			{
				id: '11111111-2222-4333-8444-000000000006',
				protocol: 'TCP',
				direction: 'outbound',
				ip_range: '::/0',
				dest_ip_range: null,
				dest_port_from: 587,
				dest_port_to: null,
				position: 6,
				editable: false,
				action: 'drop',
				zone: 'fr-par-1',
			},
			{
				id: '514d15f9-9077-4195-8a69-6b35873c18fc',
				protocol: 'TCP',
				direction: 'inbound',
				ip_range: '0.0.0.0/0',
				dest_ip_range: null,
				dest_port_from: null,
				dest_port_to: null,
				position: 1,
				editable: true,
				action: 'accept',
				zone: 'fr-par-1',
			},
		],
	},
])('can edit and replace recorded security group rules', async (recorded) => {
	const request = cases.find((x) => x.id === 'securityGroups.listRules')!;
	const save = cases.find((x) => x.id === 'securityGroups.setRules')!;
	mock
		.mockResolvedValueOnce(Response.json(recorded))
		.mockResolvedValueOnce(Response.json(recorded));
	const result = (await call(request.id, request.args)) as typeof recorded;
	expect(result.rules).toEqual(recorded.rules);
	const rules = result.rules.map((rule) =>
		rule.editable ? { ...rule, action: 'drop' } : rule,
	);
	await call(save.id, { ...save.args, body: { rules } });
	const sent = JSON.parse(String(mock.mock.calls[1]![1]?.body));
	expect(sent.rules).toEqual(
		rules.map(({ dest_ip_range: ignored, ...rest }) => rest),
	);
});
it('refuses compressed user data instead of decoding replacement characters', async () => {
	const fixture = cases.find((x) => x.id === 'userData.get')!;
	mock.mockResolvedValueOnce(
		new Response(new Uint8Array(gzipSync('cloud-init'))),
	);
	await expect(call(fixture.id, fixture.args)).rejects.toThrow(
		'not valid UTF-8',
	);
});
