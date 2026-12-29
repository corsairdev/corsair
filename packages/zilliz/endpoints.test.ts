import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { zillizEndpointSchemas as schemas, zilliz } from './index';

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
	// Set where a call sends or returns something other than one JSON value.
	accept?: string;
	type?: string;
	sent?: string;
	said?: string;
	saidType?: string;
};
const wire: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const examples: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const opts = {
	key: 'fixture',
	clusterEndpoint:
		'https://in01-0123456789abcde.aws-us-west-2.vectordb.zillizcloud.com:19530/',
};
const plugin = zilliz({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.zilliz.api as unknown as Record<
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
		t.said !== undefined
			? new Response(t.said, {
					status: t.status,
					headers: { 'Content-Type': t.saidType! },
				})
			: t.response === null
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
	expect(headers.get('accept')).toBe(t.accept ?? 'application/json');
	expect(headers.get('content-type')).toBe(
		t.type ?? (t.args.body === undefined ? null : 'application/json'),
	);
	expect(headers.get('authorization')).toBe('Bearer fixture');
	expect(headers.get('accept-type-allow-int64')).toBe('false');
	if (t.sent !== undefined)
		expect(
			typeof init?.body === 'string'
				? init.body
				: Buffer.from(init?.body as ArrayBuffer).toString(),
		).toBe(t.sent);
	else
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
const first = wire.find((t) => t.id === 'collections.list')!;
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
	const keys = {
		get_api_key: async () => 'stored',
		get_cluster_endpoint: async () => null,
	};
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

it('sends imports to Zilliz Cloud with their cluster and a repeat key', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({ code: 0, data: { jobId: 'job-1' } }),
	);
	await call('imports.create', {
		idempotencyKey: 'load-1',
		body: {
			clusterId: 'in01-1',
			collectionName: 'x',
			volumeName: 'v',
			dataPaths: [['a.json']],
		},
	});
	const [url, init] = mock.mock.calls[0]!;
	expect(String(url)).toBe(
		'https://api.cloud.zilliz.com/v2/vectordb/jobs/import/create',
	);
	expect(new Headers(init?.headers).get('idempotency-key')).toBe('load-1');
});
it('searches with text and sparse vectors, and builds a BM25 index', async () => {
	const mock = intercept();
	mock.mockImplementation(async () => Response.json({ code: 0, data: [] }));
	for (const data of [['rain jacket'], [{ '12': 0.4 }], [[0.1, 0.2]]])
		await call('vectors.search', {
			body: { collectionName: 'x', annsField: 'v', data },
		});
	mock.mockImplementation(async () => Response.json({ code: 0, data: {} }));
	await call('indexes.create', {
		body: {
			collectionName: 'x',
			indexParams: [
				{
					fieldName: 'v',
					indexName: 'v',
					indexType: 'SPARSE_INVERTED_INDEX',
					metricType: 'BM25',
				},
			],
		},
	});
	expect(mock).toHaveBeenCalledTimes(4);
});
it('leaves ordinary large numbers as numbers, and an empty metrics text empty', async () => {
	const mock = intercept();
	mock
		.mockResolvedValueOnce(
			new Response('{"code":0,"data":[{"id":"1","views":1125899906842624}]}'),
		)
		.mockResolvedValueOnce(new Response(''));
	expect(
		await call('vectors.query', { body: { collectionName: 'x' } }),
	).toMatchObject({ data: [{ views: 1125899906842624 }] });
	expect(await call('metrics.export', { clusterId: 'in01-1' })).toBe('');
});
it('says a new key was made when its secret is missing from the reply', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({ code: 0, data: {} }));
	await expect(
		call('serviceAccounts.createKey', {
			serviceAccountId: 'sa1',
			body: { name: 'x', expireDays: 1 },
		}),
	).rejects.toThrow('Zilliz accepted serviceAccounts.createKey');
});
it('keeps a compaction ID exact on the way out and back', async () => {
	const mock = intercept();
	mock
		.mockResolvedValueOnce(
			new Response(
				'{"code":0,"data":{"compactionID":471382036780496061,"note":"id: 471382036780496061, \\"x\\""}}',
			),
		)
		.mockResolvedValueOnce(
			Response.json({ code: 0, data: { state: 'Completed' } }),
		);
	const { data } = await app.zilliz.api.collections.compact({
		body: { collectionName: 'x' },
	});
	expect(data).toEqual({
		compactionID: '471382036780496061',
		note: 'id: 471382036780496061, "x"',
	});
	await call('collections.getCompactionState', {
		body: { jobID: '471382036780496061' },
	});
	expect(mock.mock.calls[1]![1]?.body).toBe('{"jobID":471382036780496061}');
});
it('never offers partitions where the server would act on the whole collection', async () => {
	const mock = intercept();
	for (const id of [
		'collections.truncate',
		'collections.remove',
		'collections.release',
	] as const)
		await expect(
			call(id, { body: { collectionName: 'x', partitionNames: ['p'] } }),
		).rejects.toThrow('Invalid Zilliz');
	expect(mock).not.toHaveBeenCalled();
});
it('sends data calls to the cluster and the rest to Zilliz Cloud', async () => {
	const mock = intercept();
	mock.mockImplementation(async () => Response.json({ code: 0, data: [] }));
	const at = (clusterEndpoint: string) =>
		createCorsair({ plugins: [zilliz({ key: 'fixture', clusterEndpoint })] })
			.zilliz.api;
	await at('in03-1.serverless.gcp-us-west1.cloud.zilliz.com/').collections.list(
		{},
	);
	await at('https://in01-1.ali-cn-hangzhou.vectordb.zilliz.com.cn:19530')
		.projects.list({})
		.catch(() => {});
	await at('https://in01-1.aws-us-west-2.vectordb.zillizcloud.com:19530/?a=1#b')
		.projects.list({})
		.catch(() => {});
	expect(mock.mock.calls.map(([url]) => String(url))).toEqual([
		'https://in03-1.serverless.gcp-us-west1.cloud.zilliz.com/v2/vectordb/collections/list',
		'https://api.cloud.zilliz.com.cn/v2/projects',
		'https://api.cloud.zilliz.com/v2/projects',
	]);
});
it.each([
	'https://evil.example',
	'https://zillizcloud.com.evil.example',
	'http://in01-1.aws-us-west-2.vectordb.zillizcloud.com',
	'https://a:b@in01-1.aws-us-west-2.vectordb.zillizcloud.com',
	'https://cloud.zilliz.com/orgs/1',
])('keeps the key from %s', async (clusterEndpoint) => {
	const mock = intercept();
	await expect(
		createCorsair({
			plugins: [zilliz({ key: 'fixture', clusterEndpoint })],
		}).zilliz.api.collections.list({}),
	).rejects.toThrow('Invalid Zilliz cluster endpoint');
	expect(mock).not.toHaveBeenCalled();
});
it('treats a failure code inside a 200 as a failure, with its reason and without the data', async () => {
	const mock = intercept();
	mock
		.mockResolvedValueOnce(Response.json({ code: 100, message: 'private' }))
		.mockResolvedValueOnce(Response.json({ code: 1800, message: 'private' }))
		.mockResolvedValueOnce(Response.json({ code: 65535, message: 'private' }));
	await expect(
		call('collections.get', { body: { collectionName: 'x' } }),
	).rejects.toMatchObject({
		status: 404,
		message: expect.stringContaining('collections.list'),
	});
	await expect(call('collections.list', {})).rejects.toMatchObject({
		status: 401,
	});
	const said = await call('vectors.insert', {
		body: { collectionName: 'x', data: [{ id: 1 }] },
	}).then(
		() => '',
		(err: Error) => err.message,
	);
	expect(said).toContain('65535');
	expect(said).not.toContain('private');
});
it('needs a filter to delete rows and a path to delete files', async () => {
	const mock = intercept();
	for (const filter of [undefined, '', ' '])
		await expect(
			call('vectors.remove', { body: { collectionName: 'x', filter } }),
		).rejects.toThrow('Invalid Zilliz');
	for (const args of [{}, { prefix: '' }])
		await expect(
			call('volumes.removeFiles', { volumeName: 'v', ...args }),
		).rejects.toThrow('Invalid Zilliz');
	expect(mock).not.toHaveBeenCalled();
});

it('refuses fields and values with which a delete or a change would reach further than asked', async () => {
	const mock = intercept();
	const c = { collectionName: 'x' },
		cluster = { clusterId: 'in01-1' };
	const cases: [Id, object][] = [
		[
			'vectors.remove',
			{ body: { ...c, filter: 'age > 5', partitionNames: ['p1'] } },
		],
		[
			'vectors.remove',
			{ body: { ...c, filter: 'age > 5', databaseName: 'prod' } },
		],
		[
			'vectors.remove',
			{ body: { ...c, filter: 'age > 5', partitionName: '' } },
		],
		['vectors.remove', { body: { ...c, filter: 'age > 5', id: [1] } }],
		[
			'privilegeGroups.remove',
			{ body: { privilegeGroupName: 'g', privileges: ['Insert'] } },
		],
		[
			'privilegeGroups.create',
			{ body: { privilegeGroupName: 'g', privileges: ['Insert'] } },
		],
		[
			'vectors.insert',
			{ body: { ...c, data: [{ id: 1 }], partialUpdate: true } },
		],
		['vectors.insert', { body: { ...c, data: [{ id: 1 }], fieldOps: [] } }],
		[
			'backups.restoreCollections',
			{ ...cluster, backupId: 'b', body: { destClusterId: 'in01-2' } },
		],
		[
			'backups.restoreCollections',
			{
				...cluster,
				backupId: 'b',
				body: { destClusterId: 'in01-2', dbCollections: [{ dbName: 'd' }] },
			},
		],
		['backups.create', { ...cluster, body: { backupType: 'COLLECTION' } }],
		[
			'backups.create',
			{
				...cluster,
				body: {
					backupType: 'CLUSTER',
					dbCollections: [{ collectionNames: ['x'] }],
				},
			},
		],
		['clusters.resize', { ...cluster, body: {} }],
		['clusters.resize', { ...cluster, body: { cusize: 2 } }],
		['clusters.resize', { ...cluster, body: { autoscaling: {} } }],
		[
			'clusters.createDedicated',
			{
				body: {
					clusterName: 's',
					projectId: 'p',
					plan: 'Standard',
					cuType: 'Performance-optimized',
					regionId: 'aws-us-west-2',
				},
			},
		],
		[
			'clusters.createDedicated',
			{
				body: {
					clusterName: 's',
					projectId: 'p',
					plan: 'Standard',
					cuType: 'Performance-optimized',
					regionId: 'aws-us-west-2',
					cuSize: -3,
				},
			},
		],
		['serviceAccounts.replaceAccess', { serviceAccountId: 's', body: {} }],
		[
			'serviceAccounts.replaceAccess',
			{
				serviceAccountId: 's',
				body: { orgRoleId: 'r', projectAssignments: [] },
			},
		],
		['volumes.removeFiles', { volumeName: 'v', prefix: '/', dir: true }],
		['volumes.removeFiles', { volumeName: 'v', prefix: './', dir: true }],
		['imports.create', { body: c }],
		['imports.create', { body: { ...c, clusterId: 'in01-1' } }],
		['collections.removeField', { body: c }],
		['collections.removeField', { body: { ...c, fieldName: 'a', fieldId: 1 } }],
		[
			'collections.rename',
			{ body: { ...c, dbName: 'shop', newCollectionName: 'y' } },
		],
		[
			'batchJobs.runPyspark',
			{ projectId: 'p', body: { regionId: 'aws-us-west-2', artifact: {} } },
		],
		[
			'cloudRoles.create',
			{ body: { roleName: 'r', policies: [{ resources: ['*'] }] } },
		],
	];
	for (const [id, args] of cases)
		await expect(call(id, args)).rejects.toThrow('Invalid Zilliz ' + id);
	await expect(
		call('clusters.resize', { ...cluster, body: {} }),
	).rejects.toThrow('Give cuSize, replica');
	expect(mock).not.toHaveBeenCalled();
});
it('hides alert keys and addresses, and refuses the hidden form as a new value', async () => {
	const rule = {
		ruleName: 'r',
		level: 'WARNING',
		metricName: 'CU_COMPUTATION',
		enabled: true,
		sendResolved: true,
	};
	const actions = [
		{
			type: 'SLACK',
			config: {
				webhookUrl:
					'https://bob:pw@hooks.slack.com/services/T0/B0/secret?token=secret',
			},
		},
		{ type: 'PAGERDUTY', config: { region: 'US', apiKey: 'secret' } },
		{
			type: 'WEBHOOK',
			config: { url: 'https://example.org/hook/secret', signature: 'secret' },
		},
	];
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({ code: 0, data: { alertRules: [{ ...rule, actions }] } }),
	);
	const said = JSON.stringify(
		await call('alertRules.list', { projectId: 'p' }),
	);
	expect(said).not.toMatch(/secret|bob|pw@/);
	expect(said).toContain('https://hooks.slack.com/***');
	expect(said).toContain('PAGERDUTY');
	const sample = wire.find((t) => t.id === 'alertRules.replace')!;
	await expect(
		call('alertRules.replace', {
			...sample.args,
			body: {
				...(sample.args.body as object),
				actions: [
					{
						type: 'SLACK',
						config: { webhookUrl: 'https://hooks.slack.com/***' },
					},
				],
			},
		}),
	).rejects.toThrow('Give the real ones again');
	expect(mock).toHaveBeenCalledTimes(1);
});
it('takes a failure code sent as text for a failure', async () => {
	const mock = intercept();
	for (const code of ['1100', 'abc', 1100]) {
		mock.mockResolvedValueOnce(
			Response.json({ code, data: {}, message: 'private' }),
		);
		await expect(
			call('vectors.insert', {
				body: { collectionName: 'x', data: [{ id: 1 }] },
			}),
		).rejects.toMatchObject({ status: 400 });
	}
	mock.mockResolvedValueOnce(Response.json({ code: '1800' }));
	await expect(
		call('vectors.insert', {
			body: { collectionName: 'x', data: [{ id: 1 }] },
		}),
	).rejects.toMatchObject({ status: 401 });
	mock.mockResolvedValueOnce(
		Response.json({ code: '0', data: { insertCount: 1 } }),
	);
	expect(
		await call('vectors.insert', {
			body: { collectionName: 'x', data: [{ id: 1 }] },
		}),
	).toMatchObject({ data: { insertCount: 1 } });
});
it('refuses a job or request ID that lost digits', async () => {
	const mock = intercept();
	const id = Number('451799928999570161');
	for (const [op, args] of [
		['snapshots.getJob', { body: { jobId: id } }],
		['imports.get', { body: { clusterId: 'in01-1', jobId: id } }],
		['jobs.get', { jobId: id }],
	] as const)
		await expect(call(op, args)).rejects.toThrow('Invalid Zilliz ' + op);
	expect(mock).not.toHaveBeenCalled();
});
it('refuses row IDs that lost digits, and takes them as text', async () => {
	const mock = intercept();
	mock.mockImplementation(async () => Response.json({ code: 0, data: {} }));
	// The literal stands for an ID an agent typed as a number.
	const id = Number('449503829274509313');
	for (const [op, body] of [
		['vectors.upsert', { data: [{ id }] }],
		['vectors.insert', { data: [{ id }] }],
		['vectors.get', { id: [id] }],
		['vectors.remove', { filter: 'id == {x}', exprParams: { x: id } }],
	] as const)
		await expect(
			call(op, { body: { collectionName: 'x', ...body } }),
		).rejects.toThrow('Pass IDs as text');
	expect(mock).not.toHaveBeenCalled();
	await call('vectors.upsert', {
		body: {
			collectionName: 'x',
			data: [{ id: '449503829274509313', price: 1.5 }],
		},
	});
	expect(String(mock.mock.calls[0]![1]?.body)).toContain(
		'"449503829274509313"',
	);
});
it('refuses a misspelled field setting and takes the ones the server knows', async () => {
	const mock = intercept();
	mock.mockImplementation(async () => Response.json({ code: 0, data: {} }));
	const make = (extra: object) =>
		call('collections.create', {
			body: {
				collectionName: 'x',
				schema: {
					fields: [
						{ fieldName: 'id', dataType: 'Int64', isPrimary: true },
						{
							fieldName: 'note',
							dataType: 'VarChar',
							elementTypeParams: { max_length: '100' },
							...extra,
						},
					],
				},
			},
		});
	await expect(make({ nullabble: true })).rejects.toThrow(
		'Invalid Zilliz collections.create',
	);
	expect(mock).not.toHaveBeenCalled();
	await make({ nullable: true, defaultValue: 'none', description: 'A note' });
	expect(mock).toHaveBeenCalledTimes(1);
});
it('looks up a refresh job by its exact number, and reads a collection with a function', async () => {
	const mock = intercept();
	mock
		.mockResolvedValueOnce(Response.json({ code: 0, data: {} }))
		.mockResolvedValueOnce(
			Response.json({
				code: 0,
				data: {
					collectionName: 'x',
					functions: [
						{ name: 'bm25', type: 1, params: [{ key: 'k', value: '1.2' }] },
					],
				},
			}),
		);
	await call('externalCollections.getJob', {
		body: { jobId: '449503829274509313' },
	}).catch(() => {});
	expect(mock.mock.calls[0]![1]?.body).toBe('{"jobId":449503829274509313}');
	expect(
		await call('collections.get', { body: { collectionName: 'x' } }),
	).toMatchObject({ data: { functions: [{ type: 1 }] } });
});
it.each([
	'https://glo-1.global-cluster.vectordb.cloud.zilliz.com.cn',
	'https://in05-1.gcp-us-west1.cloud.zilliz.com',
	'https://in03-1.api.gcp-us-west1.zillizcloud.com',
	'https://in03-1.ali-cn-hangzhou.zilliz.com.cn',
])('connects to %s', async (clusterEndpoint) => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({ code: 0, data: [] }));
	await createCorsair({
		plugins: [zilliz({ key: 'fixture', clusterEndpoint })],
	}).zilliz.api.collections.list({});
	expect(String(mock.mock.calls[0]![0])).toBe(
		clusterEndpoint + '/v2/vectordb/collections/list',
	);
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'collections.list')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 1800, message: "user hasn't authenticated" },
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
