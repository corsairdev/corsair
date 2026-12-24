// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with arbitrary values. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { aiven } from './index';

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
const plugin = aiven({
	...settings,
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).aiven.api;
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
	expect(result).toEqual(expected);
	expect(mock).toHaveBeenCalledTimes(1);
	const [target, init] = mock.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.aiven.io/v1' + c.path);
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
			n,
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
		plugins: [aiven({ ...settings, key: key + '\nunsafe' })],
	});
	await expect(bad.aiven.api.organizations.list({})).rejects.toThrow();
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

it('omits connection details without altering account-defined tags', async () => {
	const tags = {
		secret: 'a',
		token: 'b',
		authorization: 'c',
		webhook_url: 'd',
	};
	mock.mockResolvedValueOnce(
		Response.json({
			services: [
				{
					service_name: 'orders',
					service_uri: key,
					connection_info: { uri: key },
					users: [{ password: key, access_key: key, username: 'alice' }],
					tags,
				},
			],
		}),
	);
	const result = await api.services.list({ project: 'orders' });
	expect(result).toEqual({
		services: [
			{ service_name: 'orders', users: [{ username: 'alice' }], tags },
		],
	});
});

it('rejects include_secrets and removes plaintext integration config on default reads', async () => {
	const args = { project: 'orders', integration_endpoint_id: 'ep' };
	await expect(
		call('integrations.getEndpoint', { ...args, include_secrets: true }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
	const record = {
		endpoint_name: 'alerts',
		endpoint_config: { secret: key },
		user_config: { token: key },
	};
	mock.mockResolvedValueOnce(
		Response.json({ service_integration_endpoint: record }),
	);
	expect(await call('integrations.getEndpoint', args)).toEqual({
		service_integration_endpoint: { endpoint_name: 'alerts', user_config: {} },
	});
	mock.mockResolvedValueOnce(
		Response.json({ service_integration_endpoints: [record] }),
	);
	expect(
		await call('integrations.listEndpoint', { project: 'orders' }),
	).toEqual({
		service_integration_endpoints: [
			{ endpoint_name: 'alerts', user_config: {} },
		],
	});
});
it.each([
	'groups.createUserGroup',
	'groups.updateUserGroup',
	'billing.createOrganizationAddress',
	'domains.addOrganizationDomain',
	'customCloud.createEnvironment',
	'services.createDatabase',
	'clickHouse.createDatabase',
	'kafka.createTopic',
] as const)('classifies %s as write', (id) =>
	expect(endpointMeta[id].riskLevel).toBe('write'),
);
it.each([
	'projects.refreshVpcPeeringConnections',
	'services.refreshPrivatelinkAzure',
	'services.refreshPrivatelinkGoogle',
	'organizationVpc.refreshPeeringConnections',
] as const)('classifies %s as read', (id) =>
	expect(endpointMeta[id].riskLevel).toBe('read'),
);
it('preserves the vendor code without the message', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ message: key, ...{ errors: [{ error_code: 'invalid_project' }] } },
			{ status: 400 },
		),
	);
	const e = await call(probe.id, probe.args).catch((e: Error) => e);
	expect(e).toBeInstanceOf(ApiError);
	expect(String(e)).toContain('invalid_project');
	expect(String(e)).not.toContain(key);
});
it('offers token sign-in only', () => {
	expect(Object.keys(plugin.authConfig!)).toEqual(['api_key']);
	expect(plugin.oauthConfig).toBeUndefined();
});
it.each(['services.createUser', 'clickHouse.createUser'] as const)(
	'returns the generated password only on %s',
	async (id) => {
		mock.mockResolvedValueOnce(
			Response.json({ user: { name: 'reader', password: key } }),
		);
		expect(await call(id, cases.find((x) => x.id === id)!.args)).toMatchObject({
			user: { password: key },
		});
		mock.mockResolvedValueOnce(Response.json({ user: { password: key } }));
		expect(
			await call(
				'services.getUser',
				cases.find((x) => x.id === 'services.getUser')!.args,
			),
		).toEqual({ user: {} });
	},
);
it('preserves service tuning and drops migration passwords', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			services: [
				{
					service_name: 'orders',
					user_config: { backup_hour: 7, migration: { password: key } },
				},
			],
		}),
	);
	expect(await api.services.list({ project: 'p' })).toEqual({
		services: [
			{
				service_name: 'orders',
				user_config: { backup_hour: 7, migration: {} },
			},
		],
	});
});
it.each([
	'organizations.getEventLogs',
	'organizations.getProjectEventLogs',
] as const)('sends literal search key on %s', async (id) => {
	const c = cases.find((x) => x.id === id)!;
	mock.mockResolvedValueOnce(Response.json(c.response as object));
	await call(id, {
		...c.args,
		body: { ...(c.args.body as object), asset_filters: { '*': 'orders' } },
	});
	expect(
		JSON.parse(String(mock.mock.calls[0]![1]?.body)).asset_filters,
	).toEqual({ '*': 'orders' });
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

it('uses identifiers returned by the discovery calls without casts', async () => {
	for (const id of [
		'organizations.list',
		'organizations.listProjects',
		'services.list',
	] as const) {
		const c = cases.find((item) => item.id === id)!;
		mock.mockResolvedValueOnce(reply(c.response, c.status));
	}
	const org = (await api.organizations.list({})).organizations[0]!;
	const project = (
		await api.organizations.listProjects({
			organization_id: org.organization_id,
		})
	).projects[0]!;
	const service = (await api.services.list({ project: project.project_id }))
		.services[0]!;
	expect(typeof org.organization_name).toBe('string');
	expect(
		endpointSchemas['services.get'].input.parse({
			project: project.project_id,
			service_name: service.service_name,
		}),
	).toEqual({
		project: project.project_id,
		service_name: service.service_name,
	});
});
