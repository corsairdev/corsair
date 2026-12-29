// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with arbitrary values. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { confluent } from './index';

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
const settings = { apiSecret: 'fixture-only' };
const plugin = confluent({
	...settings,
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).confluent.api;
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
	expect(url.origin + url.pathname).toBe(
		'https://api.confluent.cloud' + c.path,
	);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('authorization')).toBe(
		'Basic ' + Buffer.from(key + ':' + settings.apiSecret).toString('base64'),
	);
	for (const [name, value] of Object.entries(c.headers))
		expect(headers.get(name)).toBe(String(value));
	expect(headers.get('accept')).toBe(
		c.id.startsWith('scimUsers.')
			? 'application/scim+json'
			: 'application/json',
	);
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
const probe = cases.find((c) => c.id === 'environments.list')!;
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
		plugins: [confluent({ ...settings, key: key + '\nunsafe' })],
	});
	await expect(bad.confluent.api.environments.list({})).rejects.toThrow();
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

it('keeps metadata, pages and custom values intact', async () => {
	const metadata = {
		next: 'https://api.confluent.cloud/org/v2/environments?page_token=abc',
	};
	const tags = {
		secret: 's',
		token: 't',
		authorization: 'a',
		webhook_url: 'u',
	};
	mock.mockResolvedValueOnce(
		Response.json({ data: [{ id: 'env-1', tags }], metadata }),
	);
	const result = await api.environments.list({});
	expect(result).toMatchObject({ data: [{ id: 'env-1', tags }], metadata });
	mock.mockResolvedValueOnce(Response.json({ data: [] }));
	await api.environments.list({ page_token: 'abc' });
	expect(String(mock.mock.calls[1]![0])).toContain('page_token=abc');
});
it('does not accept a paid package when renaming an environment', async () => {
	await expect(
		call('environments.rename', {
			id: 'env-1',
			body: {
				display_name: 'prod',
				stream_governance_config: { package: 'ADVANCED' },
			},
		}),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

it('returns key IDs without key secrets', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ data: [{ id: 'key-id', spec: { secret: key } }] }),
	);
	expect(await api.apiKeys.list({})).toEqual({
		data: [{ id: 'key-id', spec: {} }],
	});
});
it.each([
	'apiKeys.update',
	'users.update',
	'networks.update',
	'peerings.update',
	'transitGatewayAttachments.update',
	'privateLinkAccesses.update',
	'privateLinkAttachments.update',
	'privateLinkAttachmentConnections.update',
	'networkLinkEndpoints.update',
	'gateways.update',
	'keys.update',
	'customConnectPlugins.update',
	'flinkArtifacts.update',
	'customConnectPlugins.create',
	'environments.create',
] as const)('classifies %s as write', (id) =>
	expect(endpointMeta[id].riskLevel).toBe('write'),
);
it('preserves the vendor code without the message', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ message: key, ...{ errors: [{ code: 'quota_exceeded' }] } },
			{ status: 400 },
		),
	);
	const e = await call(probe.id, probe.args).catch((e: Error) => e);
	expect(e).toBeInstanceOf(ApiError);
	expect(String(e)).toContain('quota_exceeded');
	expect(String(e)).not.toContain(key);
});
it('removes secrets and masks from connector config and refuses to save placeholders', async () => {
	const c = cases.find((c) => c.id === 'connectors.getConfig')!;
	const config = {
		name: 'orders',
		'connector.class': 'DatagenSource',
		'kafka.api.secret': key,
		'connection.url': key,
		'unknown.mask': '********',
		'tasks.max': '2',
	};
	mock.mockResolvedValueOnce(Response.json(config));
	expect(await call(c.id, c.args)).toEqual({
		name: 'orders',
		'connector.class': 'DatagenSource',
		'tasks.max': '2',
	});
	await expect(
		call('connectors.replaceConfig', { ...c.args, body: config }),
	).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});
it('removes target credentials from notification integrations', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ data: [{ id: 'one', target: { webhook_url: key } }] }),
	);
	expect(await api.integrations.list({})).toEqual({ data: [{ id: 'one' }] });
});
it('prevents access and price changes through metadata operations', () => {
	expect(
		endpointSchemas['apiKeys.update'].input.safeParse({
			id: 'id',
			body: { spec: { display_name: 'name', owner: { id: 'other' } } },
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['environments.create'].input.safeParse({
			body: {
				display_name: 'test',
				stream_governance_config: { package: 'ADVANCED' },
			},
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['subscriptions.setState'].input.safeParse({
			id: 'id',
			body: { current_state: 'ENABLED', integrations: [{ id: 'other' }] },
		}).success,
	).toBe(false);
});
it('warns about the full environment deletion', () =>
	expect(endpointMeta['environments.delete'].description).toMatch(
		/Kafka cluster/,
	));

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

it('accepts the next cursor on every paginated response', () => {
	const pages = cases.filter(
		(c) =>
			(c.response as { metadata?: { next?: string } } | null)?.metadata?.next,
	);
	expect(pages.length).toBeGreaterThan(40);
	for (const c of pages) {
		const next = new URL(
			(c.response as { metadata: { next: string } }).metadata.next,
		);
		const page_token = next.searchParams.get('page_token');
		expect(page_token).toBeTruthy();
		expect(
			endpointSchemas[c.id].input.parse({
				...c.args,
				page_size: 10,
				page_token,
			}),
		).toMatchObject({ page_size: 10, page_token });
	}
});
it.each([1, [], {}, { spec: {} }, { spec: { display_name: 'test' } }])(
	'rejects malformed quota %# before fetch',
	async (body) => {
		await expect(call('clientQuotas.create', { body })).rejects.toThrow();
		expect(mock).not.toHaveBeenCalled();
	},
);
it('rejects malformed offsets and status', () => {
	for (const id of [
		'connectors.offsets',
		'connectors.changeOffsets',
		'connectors.offsetStatus',
	] as const) {
		const c = cases.find((c) => c.id === id)!;
		expect(
			endpointSchemas[id].output.safeParse({
				...(c.response as object),
				offsets: 'invalid',
				status: true,
			}).success,
		).toBe(false);
	}
});
it('passes environment and cluster IDs between endpoints', () => {
	const env = endpointSchemas['environments.list'].output.parse(probe.response)
		.data[0]!;
	const cluster = endpointSchemas['clusters.list'].output.parse(
		cases.find((c) => c.id === 'clusters.list')!.response,
	).data[0]!;
	const args: Parameters<typeof api.clusters.get>[0] = {
		id: cluster.id,
		environment: String(env.id),
	};
	expect(typeof cluster.spec.display_name).toBe('string');
	expect(typeof env.display_name).toBe('string');
	expect(endpointSchemas['clusters.get'].input.parse(args)).toEqual(args);
});
