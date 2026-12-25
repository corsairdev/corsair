import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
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
