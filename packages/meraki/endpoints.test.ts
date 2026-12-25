// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with arbitrary values. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { meraki } from './index';

type Id = keyof typeof endpointMeta;
// One fixture table covers heterogeneous operations and deliberately malformed responses.
// The selected endpoint validates the input and reply at runtime.
type FixtureValue = unknown;
type Case = {
	// Present only when the public result intentionally differs from the wire response.
	expected?: FixtureValue;
	id: Id;
	args: Record<string, FixtureValue>;
	response: FixtureValue;
	path: string;
	method: string;
	status: number;
	risk: string;
	query: [string, FixtureValue][];
	headers: Record<string, string>;
	paginated?: boolean;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const settings = {};
const plugin = meraki({
	...settings,
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).meraki.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<FixtureValue> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: FixtureValue = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: FixtureValue = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
function reply(data: FixtureValue, status: number) {
	return new Response(status === 204 ? null : JSON.stringify(data), { status });
}

it('covers every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)('$id sends the documented request', async (c) => {
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	const result = await call(c.id, c.args);
	const expected = Object.hasOwn(c, 'expected') ? c.expected : c.response;
	expect(result).toEqual(c.paginated ? { items: expected } : expected);
	expect(mock).toHaveBeenCalledTimes(1);
	const [target, init] = mock.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.meraki.com/api/v1' + c.path,
	);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	for (const [name, value] of Object.entries(c.headers))
		expect(headers.get(name)).toBe(String(value));
	expect(headers.get('accept')).toBe('application/json');
	expect(headers.get('content-type')).toBe(
		c.args.body === undefined ? null : 'application/json',
	);
	expect(
		init?.body === undefined ? undefined : JSON.parse(String(init.body)),
	).toEqual(c.args.body);
	const query = c.query.flatMap(([n, v]) =>
		(Array.isArray(v) ? v : [v]).map((x) => [
			Array.isArray(v) ? n + '[]' : n,
			typeof x === 'object' ? JSON.stringify(x) : String(x),
		]),
	);
	expect([...url.searchParams.entries()].sort()).toEqual(query.sort());
	expect(routes[c.id].riskLevel).toBe(c.risk);
});
const examples: { id: Id; input?: object; output?: FixtureValue }[] =
	JSON.parse(readFileSync(join(__dirname, 'examples.json'), 'utf8'));
it.each(examples)('$id accepts the reference model', (c) => {
	const r = c.input
		? endpointSchemas[c.id].input.safeParse(c.input)
		: endpointSchemas[c.id].output.safeParse(c.output);
	if (!r.success)
		throw new Error(
			c.id +
				' ' +
				r.error.issues.map((i) => i.path.join('.') + ' ' + i.code).join(','),
		);
	expect(r.success).toBe(true);
});
const probe = cases.find((c) => c.id === 'organizations.list')!;
it('preserves throttling but discards the response body', async () => {
	mock.mockResolvedValueOnce(
		new Response(JSON.stringify({ message: key, code: 'RATE_LIMIT' }), {
			status: 429,
			headers: { 'retry-after': '125' },
		}),
	);
	const error = await call(probe.id, probe.args).catch((e: Error) => e);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({ status: 429, retryAfter: 125000 });
	expect(JSON.stringify(error)).not.toContain(key);
});
it('refuses malformed credentials before transport', async () => {
	const bad = createCorsair({
		plugins: [meraki({ ...settings, key: key + '\nunsafe' })],
	});
	await expect(bad.meraki.api.organizations.list({})).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('does not replay an ambiguous write', async () => {
	const c = cases.find((c) => c.risk !== 'read')!;
	await expect(call(c.id, c.args)).rejects.toThrow(/check the outcome/i);
	expect(mock).toHaveBeenCalledTimes(1);
});
it('resolves stored fields first and isolates explicit accounts', async () => {
	const resolve = plugin.keyBuilder!;
	const base = {
		tenantId: 'default',
		hasExplicitAccount: false,
		authType: 'api_key',
	};
	const saved = randomBytes(16).toString('hex');
	const keys = { get_api_key: async () => saved };
	expect(await resolve({ ...base, keys } as never, 'endpoint')).toContain(
		saved,
	);
	for (const ctx of [
		{ tenantId: 'default' },
		{ ...base, tenantId: 'other' },
		{ ...base, hasExplicitAccount: true },
	])
		await expect(resolve(ctx as never, 'endpoint')).rejects.toThrow();
});

it('keeps customer data and drops only the SSID credential', async () => {
	const metadata = {
		token: 'a',
		secret: 'b',
		authorization: 'c',
		webhook_url: 'd',
	};
	const name = 'https://example.com/reset-password/{{token}}?token=abc';
	mock.mockResolvedValueOnce(
		Response.json({ name, psk: key, metadata, number: 0 }),
	);
	const row = await api.wireless.getNetworkSsid({
		networkId: 'N_1',
		number: 0,
	});
	expect(row).toEqual({ name, metadata, number: 0 });
	mock.mockResolvedValueOnce(Response.json({ name, number: 0 }));
	await api.wireless.updateNetworkSsid({
		networkId: 'N_1',
		number: 0,
		body: { name: row.name! },
	});
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({ name });
});
it('round trips the cursor without following the link', async () => {
	mock.mockResolvedValueOnce(
		Response.json([], {
			headers: {
				link: '<https://api.meraki.com/api/v1/organizations?startingAfter=abc%2B>; rel="next"',
			},
		}),
	);
	const page = await api.organizations.list({});
	expect(page.next).toBe('abc+');
	mock.mockResolvedValueOnce(Response.json([]));
	await api.organizations.list({ startingAfter: page.next });
	expect(String(mock.mock.calls[1]![0])).toContain('startingAfter=abc%2B');
});

it('preserves the VLAN operation and arbitrary MAC assignments on an HTTPS shard redirect', async () => {
	const body = {
		fixedIpAssignments: {
			'02:00:00:00:00:42': { ip: '192.0.2.3', name: 'printer' },
		},
	};
	const location =
		'https://n123.meraki.com/api/v1/networks/N_1/appliance/vlans/7';
	mock
		.mockResolvedValueOnce(
			new Response(null, { status: 307, headers: { location } }),
		)
		.mockResolvedValueOnce(Response.json(body));
	const result = await api.appliance.updateNetworkVlan({
		networkId: 'N_1',
		vlanId: 7,
		body,
	});
	expect(result).toMatchObject(body);
	expect(mock.mock.calls[1]![0]).toBe(location);
	expect(mock.mock.calls[1]![1]?.method).toBe('PUT');
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual(body);
	expect(
		new Headers(mock.mock.calls[1]![1]?.headers).get('authorization'),
	).toBe('Bearer ' + key);
});
it.each([
	'https://n123.meraki.com.example.org/api/v1/organizations',
	'http://n123.meraki.com/api/v1/organizations',
	'https://n123.meraki.com/api/v1/networks',
	'https://n123.meraki.com/api/v1/organizations?foo=bar',
	'https://user@n123.meraki.com/api/v1/organizations',
])('never sends credentials to an untrusted Location %s', async (location) => {
	mock.mockResolvedValueOnce(
		new Response(null, { status: 307, headers: { location } }),
	);
	await expect(api.organizations.list({})).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});
it.each([
	'organizations.createNetworksGroup',
	'organizations.updateNetworksGroup',
	'organizations.updateConfigTemplate',
	'networks.createVlanProfile',
	'networks.createGroupPolicy',
	'switch.createNetworkPortSchedule',
	'wireless.createNetworkRfProfile',
	'appliance.createNetworkRfProfile',
	'wireless.createNetworkEthernetPortsProfile',
	'appliance.createOrganizationDnsLocalProfile',
	'appliance.createOrganizationDnsSplitProfile',
	'appliance.createNetworkTrafficShapingCustomPerformanceClass',
] as const)('classifies %s as write', (id) =>
	expect(endpointMeta[id].riskLevel).toBe('write'),
);

it.each([
	'appliance.updateNetworkSsid',
	'networks.updateSettings',
	'wireless.updateOrganizationSsidsProfile',
	'switch.createNetworkAccessPolicy',
	'switch.updateNetworkAccessPolicy',
	'appliance.updateDeviceUplinksSettings',
	'wireless.updateNetworkSsid',
] as const)('removes echoed credentials on %s', async (id) => {
	const c = cases.find((x) => x.id === id)!;
	const server = [{ host: 'example.org', secret: key }];
	const password = { password: key };
	const value = id.startsWith('switch.')
		? { radiusServers: server, radiusAccountingServers: server }
		: id === 'networks.updateSettings'
			? { localStatusPage: { authentication: password } }
			: id === 'wireless.updateOrganizationSsidsProfile'
				? { ssid: { security: { encryption: { passphrase: key } } } }
				: id === 'appliance.updateDeviceUplinksSettings'
					? { interfaces: { wan1: { pppoe: { authentication: password } } } }
					: id === 'appliance.updateNetworkSsid'
						? { psk: key }
						: {
								psk: key,
								ldap: { credentials: password },
								activeDirectory: { credentials: password },
								radiusServers: server,
								gre: { key: 31 },
							};
	mock.mockResolvedValueOnce(
		Response.json({ ...(c.response as object), ...value }),
	);
	const result = await call(id, c.args);
	expect(JSON.stringify(result)).not.toContain(key);
	if (id === 'wireless.updateNetworkSsid')
		expect(result).toMatchObject({ gre: { key: 31 } });
});
it('rejects live settings and copying on ordinary edits', () => {
	expect(
		endpointSchemas['devices.editDetails'].input.safeParse({
			serial: 's',
			body: { name: 'new', switchProfileId: 'id' },
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['networks.editDetails'].input.safeParse({
			networkId: 'n',
			body: { timeZone: 'UTC' },
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['organizations.createConfigTemplate'].input.safeParse({
			organizationId: 'o',
			body: { name: 'test', copyFromNetworkId: 'n' },
		}).success,
	).toBe(false);
});

it('retries short throttles for reads only', async () => {
	const check = async (c: Case, wait: number) => {
		const err = new ApiError(
			{ method: c.method as 'GET', url: c.id },
			{
				status: 429,
				ok: false,
				statusText: 'limited',
				url: c.id,
				body: undefined,
			},
			'limited',
			{ retryAfter: wait },
		);
		const { errorHandlers } = await import('./error-handlers');
		return errorHandlers.RATE_LIMIT.handler(err);
	};
	expect(
		await check(
			cases.find((c) => c.risk === 'read' && c.method === 'POST') ?? probe,
			2000,
		),
	).toMatchObject({ maxRetries: 3, headersRetryAfterMs: 2000 });
	expect(await check(probe, 61000)).toMatchObject({ maxRetries: 0 });
	expect(
		await check(cases.find((c) => c.risk === 'destructive')!, 100),
	).toMatchObject({ maxRetries: 0 });
});

it.each(['networks', 'devices'] as const)(
	'requires approval for %s tags',
	async (group) => {
		const id =
			group === 'networks' ? 'networks.editDetails' : 'devices.editDetails';
		const c = cases.find((x) => x.id === id)!;
		await expect(
			call(id, { ...c.args, body: { name: 'office', tags: ['production'] } }),
		).rejects.toThrow();
		expect(mock).not.toHaveBeenCalled();
		const full = group === 'networks' ? 'networks.update' : 'devices.update';
		expect(routes[full].riskLevel).toBe('destructive');
		expect(
			endpointSchemas[full].input.safeParse({
				...c.args,
				body: { tags: ['production'] },
			}).success,
		).toBe(true);
	},
);
it('requires a source network for copy but not an empty template', async () => {
	const args = { organizationId: '123', body: { name: 'Branch' } };
	expect(
		endpointSchemas['organizations.createConfigTemplate'].input.safeParse(args)
			.success,
	).toBe(true);
	await expect(
		call('organizations.copyConfigTemplate', args),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

it('changes an existing policy group only through the approved update', () => {
	const body = { name: 'Server', category: 'network', type: 'cidr' };
	const { input } = endpointSchemas['organizations.createPolicyObject'];
	expect(input.safeParse({ organizationId: '1', body }).success).toBe(true);
	expect(
		input.safeParse({ organizationId: '1', body: { ...body, groupIds: ['8'] } })
			.success,
	).toBe(false);
	expect(endpointMeta['organizations.updatePolicyObjectsGroup'].riskLevel).toBe(
		'destructive',
	);
});
