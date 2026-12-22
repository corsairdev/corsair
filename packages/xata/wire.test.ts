import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { xata } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	// Fixtures span multiple endpoint shapes, including malformed inputs and responses.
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
const plugin = xata({
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).xata.api;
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
		expect(url.origin + url.pathname).toBe('https://api.xata.tech' + c.path);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(routes[c.id].path.matchAll(/\{(\w+)\}/g), (match) => match[1]),
		);
		const expected = new URLSearchParams();
		for (const [name, value] of Object.entries(c.args)) {
			if (
				(c.id === 'organizations.update' && name === 'name') ||
				name === 'body' ||
				value == null ||
				pathNames.has(name)
			)
				continue;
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
			c.id === 'organizations.update' ? { name: c.args.name } : c.args.body,
		);
		const h = new Headers(init?.headers);
		expect(h.get('accept')).toBe('application/json');
		expect(h.get('content-type')).toBe(
			c.id === 'organizations.update' || c.args.body !== undefined
				? 'application/json'
				: null,
		);
		expect(h.get('Authorization')).toBe('Bearer ' + key);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response('invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);
it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'organizations.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(await resolve(scope)).toBe(key);
	expect(await resolve(scope, { get_api_key: async () => saved })).toBe(saved);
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
	'preserves HTTP %i, hides echoed credentials and does not replay the request',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive') ?? cases[0]!;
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

it('rejects empty success bodies and malformed input before a second request', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow();
	await expect(call(c.id, { ...c.args, unexpected: true })).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});

it('rejects invalid path segments before sending credentials', async () => {
	const c = cases.find((c) => routes[c.id].path.includes('{'))!;
	const name = routes[c.id].path.match(/\{(\w+)\}/)![1]!;
	for (const value of ['..', '.', 'a/b', 'a\\b', 'a\u007f', ''])
		await expect(call(c.id, { ...c.args, [name]: value })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

it('checks the saved connection with the same read as the live suite', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			organizations: [
				{ id: 'org_123', name: 'Acme', status: { status: 'enabled' } },
			],
		}),
	);
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'xata');
		const { xata: account } = createCorsair({
			plugins: [xata()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		const result = await account.api.organizations.list({});
		expect(result).toBeDefined();
	} finally {
		cleanup();
	}
});

// https://api.xata.tech/openapi.json — BranchCreationDetails has shared fields beside oneOf.
it('supports custom and inherited branch creation, and requires the right source', async () => {
	const ctx = { organization_id: 'org_123', project_id: 'project_123' };
	const body = {
		name: 'preview',
		mode: 'custom' as const,
		configuration: {
			region: 'us-east-1',
			replicas: 0,
			instanceType: 'x1',
			image: 'postgres',
		},
	};
	mock.mockResolvedValueOnce(
		Response.json(
			{
				id: 'preview',
				connectionString: 'postgres://user:private@db.example/test',
			},
			{ status: 201 },
		),
	);
	expect(await api.branches.create({ ...ctx, body })).toEqual({
		id: 'preview',
	});
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual(body);
	await expect(
		call('branches.create', {
			...ctx,
			body: { mode: 'inherit', name: 'test' },
		}),
	).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});
it('exposes new API keys only on issuance, and keeps masked previews', async () => {
	const issued = {
		id: 'k1',
		name: 'CI',
		token: 'new-value',
		preview: 'masked',
	};
	mock.mockResolvedValueOnce(Response.json({ key: issued }, { status: 201 }));
	expect(await api.keys.create({ body: { name: 'CI' } })).toEqual({
		key: issued,
	});
	mock.mockResolvedValueOnce(Response.json({ keys: [issued] }));
	expect(await api.keys.list({})).toEqual({
		keys: [{ id: 'k1', name: 'CI', preview: 'masked' }],
	});
});
it('omits database URLs and replication credentials', async () => {
	const branch = {
		id: 'branch',
		name: 'test',
		connectionString: 'postgres://user:private@db.example/test',
		configuration: {
			postgresConfigurationParameters: {
				primary_conninfo: key,
				work_mem: '8MB',
			},
		},
	};
	mock.mockResolvedValueOnce(Response.json({ branches: [branch] }));
	const result = await api.branches.list({
		organization_id: 'org',
		project_id: 'project',
	});
	expect(result.branches).toEqual([
		{
			id: 'branch',
			name: 'test',
			configuration: { postgresConfigurationParameters: { work_mem: '8MB' } },
		},
	]);
});
it('preserves full catalogs without truncating at 20 entries', async () => {
	const images = Array.from({ length: 25 }, (_, index) => ({
		name: 'postgres-' + index,
	}));
	mock.mockResolvedValueOnce(Response.json({ images }));
	expect(
		(await api.catalog.images({ organization_id: 'org' })).images,
	).toHaveLength(25);
});
it('warns about an uncertain write outcome after a dropped connection', async () => {
	const write = cases.find((c) => c.risk !== 'read')!;
	mock.mockRejectedValueOnce(new TypeError('fetch failed'));
	await expect(call(write.id, write.args)).rejects.toThrow(
		'Check the outcome before retrying.',
	);
	expect(mock).toHaveBeenCalledTimes(1);
});

it.each([200, 201, 202, 204])(
	'accepts empty HTTP %i for a documented no-content operation',
	async (status) => {
		const c = cases.find((x) => x.id === 'projects.delete')!;
		mock.mockResolvedValueOnce(new Response(null, { status }));
		expect(await call(c.id, c.args)).toBeNull();
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('encodes reserved characters exactly once in a path identifier', async () => {
	const c = cases.find((x) => x.id === 'organizations.get')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, organization_id: 'x#?%' });
	expect(String(mock.mock.calls[0]![0])).toContain('x%23%3F%25');
});
it('refuses non-printable keys without echoing the value', async () => {
	const invalid = key + '\ninvalid';
	const client = createCorsair({ plugins: [xata({ key: invalid })] }).xata;
	const error = await client.api.organizations
		.list({})
		.catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});

it('returns only the fixed provider code and status on a rejected request', async () => {
	const c = cases.find((v) => v.id === 'organizations.list')!;
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 'invalid_request', message: 'private ' + key },
			{ status: 400 },
		),
	);
	const failure = await call(c.id, c.args).catch((error: unknown) => error);
	expect(failure).toBeInstanceOf(ApiError);
	expect(String(failure)).toContain('invalid_request');
	expect(String(failure)).not.toContain(key);
	expect(String(failure)).not.toContain('Check the outcome');
});

it('rejects an echoed key inside a longer provider code', async () => {
	const c = cases.find((c) => c.risk === 'read')!;
	mock.mockResolvedValueOnce(
		Response.json({ code: 'error_' + key + '_invalid' }, { status: 400 }),
	);
	const error = await call(c.id, c.args).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(ApiError);
	expect(String(error)).not.toContain(key);
});

it('does not retry a GET after quota exhaustion even without a retry header', async () => {
	const c = cases.find((c) => c.risk === 'read')!;
	mock.mockResolvedValueOnce(
		Response.json({ code: 'daily_quota_exceeded' }, { status: 429 }),
	);
	await expect(call(c.id, c.args)).rejects.toMatchObject({ status: 429 });
	expect(mock).toHaveBeenCalledTimes(1);
});

const customerFields = {
	password: 'label',
	api_key: 'custom',
	access_token: 'alias',
	secret: 'customer',
	token: 'name',
	authorization: 'class',
	webhook_url: 'https://example.org/hook',
};

// https://api.xata.tech/openapi.json — the catalog returns records, not strings.
it.each([
	'catalog.regions',
	'catalog.images',
	'catalog.extensions',
	'catalog.instanceTypes',
] as const)('keeps every field in %s', async (id) => {
	const c = cases.find((c) => c.id === id)!;
	mock.mockResolvedValueOnce(Response.json(c.response));
	expect(await call(id, c.args)).toEqual(c.response);
});
it('preserves customer-named PostgreSQL parameters on read, edit and save', async () => {
	const ids = {
		organization_id: 'org',
		project_id: 'project',
		branch_id: 'branch',
	};
	const params = { ...customerFields, work_mem: '8MB' };
	const data = {
		id: 'branch',
		configuration: { postgresConfigurationParameters: params },
	};
	mock.mockResolvedValueOnce(Response.json(data));
	const branch = await api.branches.get(ids);
	const changed = {
		...(branch.configuration?.postgresConfigurationParameters as Record<
			string,
			string
		>),
		work_mem: '16MB',
	};
	mock.mockResolvedValueOnce(Response.json(data));
	await api.branches.update({
		...ids,
		body: { postgresConfigurationParameters: changed },
	});
	expect(JSON.parse(String(mock.mock.calls[1]?.[1]?.body))).toEqual({
		postgresConfigurationParameters: { ...params, work_mem: '16MB' },
	});
});
it.each([
	'branches.create',
	'branches.get',
	'branches.update',
	'backups.restore',
] as const)('omits only the connection values from %s', async (id) => {
	const c = cases.find((c) => c.id === id)!;
	const branch = {
		id: 'branch',
		connectionString: key,
		configuration: {
			postgresConfigurationParameters: {
				...customerFields,
				primary_conninfo: key,
			},
		},
		metadata: customerFields,
	};
	mock.mockResolvedValueOnce(Response.json(branch));
	expect(await call(id, c.args)).toEqual({
		id: 'branch',
		configuration: { postgresConfigurationParameters: customerFields },
		metadata: customerFields,
	});
});
it('returns a pending deletion receipt and gates active configuration changes', async () => {
	expect(endpointMeta).not.toHaveProperty('organizations.delete');
	expect(endpointMeta['organizations.requestDeletion'].riskLevel).toBe(
		'destructive',
	);
	expect(endpointMeta['projects.create'].riskLevel).toBe('write');
	mock.mockResolvedValueOnce(new Response(null, { status: 202 }));
	expect(
		await api.organizations.requestDeletion({ organization_id: 'org' }),
	).toBeNull();
});

// https://api.xata.tech/openapi.json — MetricSeries.values
it('validates each timestamp and numeric value in a populated metric series', async () => {
	const c = cases.find((c) => c.id === 'branches.metrics')!;
	const point = { timestamp: '2026-01-01T00:00:00+01:00', value: 0.75 };
	const payload = (sample: unknown) => ({
		start: '2026-01-01T00:00:00Z',
		end: '2026-01-02T00:00:00Z',
		results: [
			{
				metric: 'cpu',
				unit: 'percentage',
				series: [
					{ instanceID: 'instance_1', aggregation: 'avg', values: [sample] },
				],
			},
		],
	});
	mock.mockResolvedValueOnce(Response.json(payload(point)));
	expect(await call(c.id, c.args)).toEqual(payload(point));
	for (const invalid of [
		{ ...point, timestamp: 'invalid' },
		{ ...point, value: '0.75' },
		{ timestamp: point.timestamp },
	]) {
		expect(
			endpointSchemas['branches.metrics'].output.safeParse(payload(invalid))
				.success,
		).toBe(false);
	}
});
