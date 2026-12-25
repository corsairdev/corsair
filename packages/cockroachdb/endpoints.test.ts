import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { cockroachdb, cockroachdbEndpointSchemas as schemas } from './index';

type Id = keyof typeof schemas;
// The fixtures span different operations. Each uses its own schema below.
type Sample = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	url: string;
	method: string;
	status: number;
	risk: string;
	// What the vendor sends, where the reply leaves a credential out.
	raw?: unknown;
};
const wire: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const examples: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const opts = { key: 'fixture' };
const plugin = cockroachdb({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.cockroachdb.api as unknown as Record<
	string,
	Record<string, (args: object) => Promise<unknown>>
>;
function call(id: Id, args: object) {
	const [g, v] = id.split('.');
	return api[g!]![v!]!(args);
}
function intercept() {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected request'));

	return mock;
}
it('covers each registered operation once', () =>
	expect(wire.map((t) => t.id).sort()).toEqual(Object.keys(schemas).sort()));
it.each(wire)('$id sends the documented request', async (t) => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		t.response === null
			? new Response(null, { status: t.status })
			: Response.json(t.raw ?? t.response, { status: t.status }),
	);
	const result = await call(t.id, t.args);
	expect(result).toEqual(t.response);
	expect(endpointMeta[t.id].riskLevel).toBe(t.risk);
	const [url, init] = mock.mock.calls.at(-1)!;
	expect(String(url)).toBe(t.url);
	expect(init).toMatchObject({ method: t.method, redirect: 'error' });
	const headers = new Headers(init?.headers);
	expect(headers.get('accept')).toBe('application/json');
	expect(headers.get('content-type')).toBe(
		t.args.body === undefined ? null : 'application/json',
	);
	expect(headers.get('authorization')).toBe('Bearer fixture');
	expect(headers.get('cc-version')).toBe('2026-09-15');
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		t.args.body,
	);
});
it('parses the published request and response examples', () => {
	const failures: string[] = [];
	for (const t of examples) {
		const r = t.args
			? schemas[t.id].input.safeParse(t.args)
			: schemas[t.id].output.safeParse(t.response);
		if (!r.success)
			failures.push(
				t.id +
					' ' +
					(t.args ? 'input' : 'output') +
					' ' +
					r.error.issues.map((e) => e.path.join('.') + ' ' + e.code).join(','),
			);
	}
	expect(failures).toEqual([]);
});
const first = wire.find((t) => t.id === 'clusters.list')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 8, message: 'private' },
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	const e = await call(first.id, {}).catch((err) => err);
	if (!(e instanceof ApiError)) throw new Error('Expected an ApiError');
	expect(e).toMatchObject({ status: 429, retryAfter: 90000 });
	expect(e.message).not.toContain('private');
});
it('does not replay or expose an ambiguous change', async () => {
	const mock = intercept();
	const t = wire.find((x) => x.risk !== 'read')!;
	mock.mockRejectedValueOnce(new Error('private'));
	await expect(call(t.id, t.args)).rejects.toThrow(
		/check the outcome before retrying/i,
	);
	expect(mock.mock.calls.filter(([url]) => String(url) === t.url)).toHaveLength(
		1,
	);
});
it('honors stored fields and permits per-field fallback only in confirmed default scope', async () => {
	const build = plugin.keyBuilder!;
	const keys = { get_api_key: async () => 'stored' };
	const ctx = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys,
		authType: 'api_key',
	};
	expect(JSON.parse(await build(ctx as never, 'endpoint'))).toMatchObject({
		...opts,
		key: 'stored',
	});
	for (const c of [
		{ tenantId: 'default' },
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'other', hasExplicitAccount: false },
	]) {
		await expect(build(c as never, 'endpoint')).rejects.toThrow();
	}
	for (const key of ['', '\nprivate', 'é', 'has space']) {
		await expect(
			build(
				{ ...ctx, keys: { ...keys, get_api_key: async () => key } } as never,
				'endpoint',
			),
		).rejects.toThrow();
	}
});

it('starts a cluster closed unless told otherwise, and asks whether backups stay on', async () => {
	const mock = intercept();
	mock.mockImplementation(async () =>
		Response.json(wire.find((t) => t.id === 'clusters.create')!.response),
	);
	const make = (serverless: object) =>
		call('clusters.create', {
			body: {
				name: 'x',
				provider: 'AWS',
				spec: {
					plan: 'STANDARD',
					serverless: { regions: ['us-east-1'], ...serverless },
				},
			},
		});
	await make({});
	await make({ with_empty_ip_allowlist: false });
	expect(
		mock.mock.calls.map(
			([, init]) =>
				JSON.parse(String(init?.body)).spec.serverless.with_empty_ip_allowlist,
		),
	).toEqual([true, false]);
	await expect(
		call('backups.updateConfig', {
			cluster_id: 'c1',
			body: { retention_days: 7 },
		}),
	).rejects.toThrow('Invalid CockroachDB');
});
it('leaves saved secrets out of log export and Migration Assistant replies', async () => {
	const mock = intercept();
	mock
		.mockResolvedValueOnce(
			Response.json({
				cluster_id: 'c1',
				spec: {
					log_name: 'orders',
					azure_shared_key: 'private',
					azure_client_secret: 'private',
				},
				status: 'ENABLED',
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				id: 'a1',
				status: 'RUNNING',
				url: 'https://assistant.example.org',
				username: 'admin',
				password: 'private',
			}),
		);
	const log = await app.cockroachdb.api.logExport.get({ cluster_id: 'c1' });
	expect(log).toMatchObject({ spec: { log_name: 'orders' } });
	expect(JSON.stringify(log)).not.toContain('private');
	expect(
		JSON.stringify(
			await app.cockroachdb.api.migrationAssistant.get({ cluster_id: 'c1' }),
		),
	).not.toContain('private');
});
it('takes an empty resource for an organization role and an empty folder for the top level', async () => {
	const mock = intercept();
	mock.mockImplementation(async () =>
		Response.json({
			...(wire.find((t) => t.id === 'roles.add')!.response as object),
			id: 'f1',
			name: 'x',
			parent_id: '',
		}),
	);
	await call('roles.add', {
		user_id: 'u1',
		resource_type: 'ORGANIZATION',
		resource_id: '',
		role_name: 'ORG_MEMBER',
	});
	await call('folders.move', { folder_id: 'f1', body: { parent_id: '' } });
	expect(mock.mock.calls.map(([url]) => String(url))).toEqual([
		'https://cockroachlabs.cloud/api/v1/roles/u1/ORGANIZATION//ORG_MEMBER',
		'https://cockroachlabs.cloud/api/v1/folders/f1',
	]);
	await expect(
		call('roles.add', {
			user_id: '',
			resource_type: 'ORGANIZATION',
			resource_id: '',
			role_name: 'ORG_MEMBER',
		}),
	).rejects.toThrow('Invalid CockroachDB');
});
it('gives and takes a role only where it was meant to be', async () => {
	const mock = intercept();
	const u = { user_id: 'u1' };
	for (const id of ['roles.add', 'roles.remove'] as const)
		for (const args of [
			{ resource_type: 'CLUSTER', resource_id: '', role_name: 'CLUSTER_ADMIN' },
			{ resource_type: 'FOLDER', resource_id: '', role_name: 'FOLDER_ADMIN' },
			{
				resource_type: 'cluster',
				resource_id: 'c1',
				role_name: 'CLUSTER_ADMIN',
			},
			{ resource_type: 'CLUSTER', resource_id: 'c1', role_name: 'ADMIN' },
		])
			await expect(call(id, { ...u, ...args })).rejects.toThrow(
				'Invalid CockroachDB',
			);
	expect(mock).not.toHaveBeenCalled();
});
it('asks for the scope of a role in every call that gives one', async () => {
	const mock = intercept();
	mock.mockImplementation(async () =>
		Response.json(wire.find((t) => t.id === 'roles.replace')!.response),
	);
	for (const type of ['CLUSTER', 'FOLDER'])
		for (const resource of [{ type }, { type, id: '' }]) {
			const roles = [{ name: 'CLUSTER_ADMIN', resource }];
			await expect(
				call('roles.replace', { user_id: 'u1', body: { roles } }),
			).rejects.toThrow('Invalid CockroachDB roles.replace');
			await expect(
				call('serviceAccounts.create', {
					body: { name: 'x', description: 'y', roles },
				}),
			).rejects.toThrow('Invalid CockroachDB serviceAccounts.create');
		}
	expect(mock).not.toHaveBeenCalled();
	for (const resource of [
		{ type: 'ORGANIZATION' },
		{ type: 'ORGANIZATION', id: '' },
		{ type: 'CLUSTER', id: 'c1' },
	])
		await call('roles.replace', {
			user_id: 'u1',
			body: { roles: [{ name: 'ORG_MEMBER', resource }] },
		});
	expect(mock).toHaveBeenCalledTimes(3);
});
it('removes an Azure private connection, whose ID is a path', async () => {
	const mock = intercept();
	const sample = wire.find(
		(t) => t.id === 'privateEndpoints.removeConnection',
	)!;
	mock.mockImplementation(async () => Response.json(sample.response));
	const endpoint_id =
		'/subscriptions/s1/resourceGroups/rg/providers/Microsoft.Network/privateEndpoints/pe';
	await call('privateEndpoints.removeConnection', {
		cluster_id: 'c1',
		endpoint_id,
	});
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://cockroachlabs.cloud/api/v1/clusters/c1/networking/private-endpoint-connections/' +
			encodeURIComponent(endpoint_id),
	);
	for (const bad of ['', '..', 'a/../b', 'a/%2e%2e/b'])
		await expect(
			call('privateEndpoints.removeConnection', {
				cluster_id: 'c1',
				endpoint_id: bad,
			}),
		).rejects.toThrow('Invalid CockroachDB');
});
it('refuses changes that say too little or the opposite', async () => {
	const mock = intercept();
	const c = { cluster_id: 'c1' };
	const cases: [Id, object][] = [
		['egressRules.update', { ...c, rule_id: 'r1', body: { description: 'x' } }],
		[
			'restores.create',
			{ destination_cluster_id: 'c1', body: { type: 'DATABASE' } },
		],
		[
			'restores.create',
			{ destination_cluster_id: 'c1', body: { type: 'TABLE', objects: [] } },
		],
		[
			'clusters.create',
			{
				body: {
					name: 'orders',
					provider: 'AWS',
					spec: { serverless: { regions: ['us-east-1'] } },
				},
			},
		],
		['clusters.update', { ...c, body: {} }],
		['clusters.updateLabels', { ...c, body: {} }],
		['folders.update', { folder_id: 'f1', body: {} }],
		['folders.move', { folder_id: 'f1', body: {} }],
		['replication.update', { id: 's1', body: {} }],
		['replication.update', { id: 's1', body: { status: 'COMPLETED' } }],
		['runtimeScanning.enable', { ...c, body: { type: 'NONE' } }],
		['apiKeys.rename', { id: 'k1', body: {} }],
		['apiKeys.rename', { id: 'k1', body: { name: '' } }],
	];
	for (const [id, args] of cases)
		await expect(call(id, args)).rejects.toThrow('Invalid CockroachDB ' + id);
	expect(mock).not.toHaveBeenCalled();
});
it('says a new key was made when its secret is missing from the reply', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({
			api_key: {
				id: 'k1',
				name: 'x',
				service_account_id: 's1',
				created_at: '2026-12-01T00:00:00Z',
			},
		}),
	);
	await expect(
		call('apiKeys.create', { body: { name: 'x', service_account_id: 's1' } }),
	).rejects.toThrow('CockroachDB accepted apiKeys.create');
});
it('does not repeat a log header name in an error', async () => {
	await expect(
		call('logExport.enable', {
			cluster_id: 'c1',
			body: {
				type: 'OTLP_HTTP',
				log_name: 'x',
				otlp_headers: { 'x-private': 1 },
			},
		}),
	).rejects.toThrow(/input at body\.otlp_headers$/);
});
it('passes next_page back as the page', async () => {
	const mock = intercept();
	mock
		.mockResolvedValueOnce(
			Response.json({ clusters: [], pagination: { next_page: 'abc=' } }),
		)
		.mockResolvedValueOnce(Response.json({ clusters: [] }));
	const first = await app.cockroachdb.api.clusters.list({ limit: 1 });
	await app.cockroachdb.api.clusters.list({
		limit: 1,
		page: first.pagination?.next_page ?? undefined,
	});
	expect(
		new URL(String(mock.mock.calls[1]![0])).searchParams.get('pagination.page'),
	).toBe('abc=');
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'clusters.list')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{
				code: 16,
				message:
					'missing authorization header; see https://docs.cockroachlabs.com/docs/cockroachcloud/cloud-api#call-the-api',
			},
			{ status: 401 },
		),
	);
	await expect(call(check.id, check.args)).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(call(check.id, check.args)).rejects.toThrow('unreadable');
});

it('keeps a finished change apart from a failed one, whatever the reply looks like', async () => {
	const reply = async (t: Sample, body: string) => {
		const mock = intercept();

		mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
		return call(t.id, t.args).finally(() => mock.mockRestore());
	};
	const writes = wire.filter((t) => t.risk !== 'read');
	// Cut off or not JSON: the change may have gone through.
	for (const t of writes)
		for (const body of ['<html>', '{"id":'])
			await expect(reply(t, body)).rejects.toThrow(
				/ accepted .+, but its reply couldn't be read\. Check the outcome before retrying/,
			);
	// Readable, but not what the reference describes.
	for (const t of writes.filter(
		(t) => !schemas[t.id].output.safeParse([[]]).success,
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
});

it('refuses an ID that could reach another address, whatever way it is written', async () => {
	const mock = intercept();
	const slash = new Set<string>([
		'databases.remove.name',
		'databases.rename.name',
		'privateEndpoints.removeConnection.endpoint_id',
		'sqlUsers.remove.name',
		'sqlUsers.setPassword.name',
	]);
	let checked = 0;
	for (const t of wire)
		for (const [, name] of routes[t.id].path.matchAll(/\{([\w-]+)\}/g)) {
			if (!name || !(name in t.args)) continue;
			checked++;
			for (const bad of [
				'',
				'.',
				'..',
				'%2e%2e',
				'%252e%252e',
				'%2E.',
				'a/b',
				'../a',
				'a\\b',
				'a%2Fb',
				'a%252Fb',
				'a%5Cb',
				'a?b=1',
				'a#b',
				' ',
				'a\tb',
				'a\nb',
				' a',
			])
				if (!(bad === 'a/b' && slash.has(t.id + '.' + name)))
					await expect(call(t.id, { ...t.args, [name]: bad })).rejects.toThrow(
						'Invalid ',
					);
		}
	expect(checked).toBeGreaterThan(20);
	expect(mock).not.toHaveBeenCalled();
});
it("never names the customer's own keys in an error", async () => {
	// The fixtures mix records and lists, so each is walked as a tree.
	const spoil = (node: unknown, at: string[] = []): object[][] =>
		node && typeof node === 'object'
			? [
					[{ at }],
					...Object.entries(node).flatMap(([key, item]) =>
						spoil(item, [...at, key]),
					),
				]
			: [];
	const mock = intercept();
	let checked = 0;
	for (const t of wire)
		for (const [spot] of spoil(t.args)) {
			const args = structuredClone(t.args);
			const { at } = spot as { at: string[] };
			let node: object = args;
			for (const key of at) node = Reflect.get(node, key);
			// No JSON value, so an open field refuses it as well.
			Reflect.set(node, 'alice@example.org', Symbol('bad'));
			checked++;
			const said = await call(t.id, args).then(
				() => '',
				(err: Error) => err.message,
			);
			expect(said).not.toContain('alice');
		}
	expect(checked).toBeGreaterThan(wire.length);
	mock.mockRestore();
});
