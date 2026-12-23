import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { endpointMeta, endpointSchemas } from './endpoints';
import type { OpensearchPluginOptions } from './index';
import { opensearch } from './index';
import { serverUrl } from './server';

const key = randomBytes(12).toString('hex');
function connect(options: OpensearchPluginOptions = {}) {
	return createCorsair({
		plugins: [
			opensearch({
				key,
				serverUrl:
					'search.example.org:9200/proxy/_dashboards/app/home?tenant=org#/',
				...options,
				permissions: { mode: 'open' },
			}),
		],
	}).opensearch.api;
}
const api = connect();
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('offline')));
afterAll(() => mock.mockRestore());
// Arbitrary JSON structures vary by operation in the published REST specification.
type Case = {
	id: keyof typeof endpointMeta;
	method: string;
	args: { body?: unknown };
	path: string;
	query: Record<string, string>;
	reply: unknown;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const published: Pick<Case, 'id' | 'reply'>[] = JSON.parse(
	readFileSync(join(__dirname, 'published.json'), 'utf8'),
);
it('covers every operation', () =>
	expect(cases.map((x) => x.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	));
it.each(cases)(
	'$id sends the documented request and parses the response',
	async (c) => {
		const [group, action] = c.id.split('.');
		mock.mockResolvedValueOnce(
			c.method === 'HEAD'
				? new Response(null)
				: typeof c.reply === 'string'
					? new Response(c.reply)
					: Response.json(c.reply),
		);
		const actual = await Reflect.get(Reflect.get(api, group!), action!)(c.args);
		expect(actual).toEqual(c.reply);
		const [uri, opt] = mock.mock.calls[0]!;
		const url = new URL(String(uri));
		expect(url.origin + decodeURIComponent(url.pathname)).toBe(
			'https://search.example.org:9200/proxy' + c.path,
		);
		expect(Object.fromEntries(url.searchParams)).toEqual(c.query);
		expect(opt).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const h = new Headers(opt?.headers);
		expect(h.get('authorization')).toBe('ApiKey ' + key);
		if (h.get('content-type') === 'application/x-ndjson')
			expect(String(opt?.body).endsWith('\n')).toBe(true);
		else
			expect(
				opt?.body === undefined ? undefined : JSON.parse(String(opt.body)),
			).toEqual(c.args.body);
	},
);
it.each(published)(
	'$id accepts the OpenSearch documentation example %#',
	(c) => {
		expect(endpointSchemas[c.id].output.parse(c.reply)).toEqual(c.reply);
	},
);
it('handles partial success without replay and serializes one line per bulk action or source', async () => {
	const reply = {
		errors: true,
		items: [{ create: { status: 201 } }, { delete: { status: 429 } }],
	};
	mock.mockResolvedValueOnce(Response.json(reply));
	await expect(
		api.documents.bulk({
			body: [
				{
					action: 'create',
					meta: { _index: 'movies' },
					document: { title: 'one' },
				},
				{ action: 'delete', meta: { _index: 'movies', _id: '2' } },
			],
		}),
	).resolves.toEqual(reply);
	expect(mock).toHaveBeenCalledTimes(1);
	expect(mock.mock.calls[0]?.[1]?.body).toBe(
		'{"create":{"_index":"movies"}}\n{"title":"one"}\n{"delete":{"_index":"movies","_id":"2"}}\n',
	);
});
it('sends a final newline for multi-search and serializes booleans', async () => {
	mock.mockResolvedValueOnce(Response.json({ responses: [] }));
	await api.search.multi({
		index: ['movies', 'tv'],
		body: [{ header: {}, body: { track_total_hits: true } }],
	});
	expect(mock.mock.calls[0]?.[1]?.body).toBe('{}\n{"track_total_hits":true}\n');
	expect(mock.mock.calls[0]?.[0]).toContain('/movies,tv/_msearch');
});
it('passes the document version to a replacement and preserves customer field names', async () => {
	const identity = { index: 'sample-index', id: '1' };
	const source = { password: 'column', token: 'column' };
	mock
		.mockResolvedValueOnce(
			Response.json({
				_id: '1',
				found: true,
				_seq_no: 0,
				_primary_term: 1,
				_source: source,
			}),
		)
		.mockResolvedValueOnce(Response.json(published[2]!.reply));
	const previous = await api.documents.get(identity);
	expect(previous._source).toEqual(source);
	await api.documents.index({
		...identity,
		if_seq_no: previous._seq_no!,
		if_primary_term: previous._primary_term!,
		body: previous._source!,
		refresh: false,
	});
	const url = new URL(String(mock.mock.calls[1]?.[0]));
	expect(Object.fromEntries(url.searchParams)).toEqual({
		if_seq_no: '0',
		if_primary_term: '1',
		refresh: 'false',
	});
});
it('treats a missing document as false on HEAD', async () => {
	mock.mockResolvedValueOnce(new Response(null, { status: 404 }));
	await expect(api.documents.exists({ index: 'movies', id: 12 })).resolves.toBe(
		false,
	);
});
it.each([
	'example.org/app/home#/',
	'example.org/_plugins/_dashboards/app/home',
	'example.org:443/auth/login',
	'example.org/_dashboards/app/discover',
])('strips browser navigation from %s', (host) =>
	expect(serverUrl(host)).toBe('https://example.org'),
);
it.each(['http://example.org', 'https://a:b@example.org', 'file:///tmp/file'])(
	'rejects unsafe address %s',
	(host) => expect(() => serverUrl(host)).toThrow(),
);
it.each([
	{
		username: 'reader',
		expected: 'Basic ' + Buffer.from('reader:' + key).toString('base64'),
	},
	{ scheme: 'Bearer' as const, expected: 'Bearer ' + key },
])(
	'uses the selected credential and refuses redirects %#',
	async ({ expected, ...options }) => {
		mock.mockResolvedValueOnce(
			new Response(null, {
				status: 307,
				headers: { location: 'https://elsewhere.invalid' },
			}),
		);
		await expect(connect(options).security.authinfo({})).rejects.toThrow(/307/);
		expect(mock).toHaveBeenCalledTimes(1);
		expect(
			new Headers(mock.mock.calls[0]?.[1]?.headers).get('authorization'),
		).toBe(expected);
	},
);
it('never exposes password hashes or repeats provisioned tokens on lists', async () => {
	mock
		.mockResolvedValueOnce(
			Response.json({ user: { hash: key, password: key, roles: [] } }),
		)
		.mockResolvedValueOnce(
			Response.json([{ id: '1', name: 'test', token: key }]),
		)
		.mockResolvedValueOnce(Response.json({ token: key }));
	expect(await api.security.getUsers({})).toEqual({ user: { roles: [] } });
	expect(await api.security.getApiKeys({})).toEqual([
		{ id: '1', name: 'test' },
	]);
	expect(await api.security.createApiKey({ body: { name: 'test' } })).toEqual({
		token: key,
	});
});
it('rejects anonymous security identities', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ user_name: 'opendistro_security_anonymous' }),
	);
	await expect(api.security.authinfo({})).rejects.toThrow(/Invalid/);
});
it('retries a short 429 on reads and never repeats a change', async () => {
	const busy = () =>
		new Response(null, { status: 429, headers: { 'retry-after': '0' } });
	mock
		.mockResolvedValueOnce(busy())
		.mockResolvedValueOnce(Response.json({ user_name: 'reader' }))
		.mockResolvedValueOnce(busy());
	await api.security.authinfo({});
	await expect(api.indices.close({ index: 'movies' })).rejects.toThrow(/429/);
	expect(mock).toHaveBeenCalledTimes(3);
});
it('does not leak upstream error bodies on interrupted changes', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ error: { reason: key } }, { status: 503 }),
	);
	await expect(api.indices.close({ index: 'movies' })).rejects.toThrow(
		/^OpenSearch indices.close \(503\) Check the outcome before retrying\.$/,
	);
	expect(mock).toHaveBeenCalledTimes(1);
});
it('refuses unsafe selectors and an empty delete query', async () => {
	await expect(api.documents.get({ index: '..', id: '1' })).rejects.toThrow();
	await expect(
		api.documents.deleteByQuery({ index: 'movies', body: { query: {} } }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it.each([
	'documents.bulk',
	'documents.index',
	'documents.deleteByQuery',
	'indices.close',
	'indices.delete',
	'cluster.putSettings',
] as const)('requires destructive authorization for %s', (id) =>
	expect(endpointMeta[id].riskLevel).toBe('destructive'),
);
it('rejects a malformed key before calling fetch', async () => {
	await expect(connect({ key: key + '\n' }).cluster.info({})).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('checks cluster version using an API key without the security API', async () => {
	mock.mockResolvedValueOnce(Response.json({ version: { number: '3.7.0' } }));
	expect((await api.cluster.info({})).version.number).toEqual('3.7.0');
	expect(mock.mock.calls[0]?.[0]).toBe(
		'https://search.example.org:9200/proxy/',
	);
});
it('preserves a sparse acknowledgement after a successful change', async () => {
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(api.indices.close({ index: 'movies' })).resolves.toBeNull();
});
// Server contracts from RestRequest, RestGetRollupAction, NotificationConfigRestHandler and the ISM actions.
it('serializes array parameters as comma lists for the REST controller', async () => {
	mock.mockResolvedValueOnce(Response.json({ hits: { hits: [] } }));
	await api.search.query({
		index: 'movies',
		_source_includes: ['rating', 'title'],
		track_total_hits: true,
	});
	expect(new URL(String(mock.mock.calls[0]?.[0])).search).toBe(
		'?_source_includes=rating%2Ctitle&track_total_hits=true',
	);
});
it('allows a config_id_list on its own and refuses a missing selector', async () => {
	mock.mockResolvedValueOnce(Response.json({ status: 'OK' }));
	await api.notifications.deleteConfigs({ config_id_list: ['a', 'b'] });
	expect(mock.mock.calls[0]?.[0]).toContain('?config_id_list=a%2Cb');
	await expect(api.notifications.deleteConfigs({})).rejects.toThrow(
		'config_id_list',
	);
	expect(mock).toHaveBeenCalledTimes(1);
});
it('paginates rollup jobs and applies the user filter by its exact name', async () => {
	mock
		.mockResolvedValueOnce(Response.json({ rollups: [] }))
		.mockResolvedValueOnce(Response.json({}));
	await api.rollups.list({
		from: 20,
		size: 10,
		search: 'metrics',
		sortDirection: 'asc',
	});
	expect(mock.mock.calls[0]?.[0]).toContain(
		'/_rollup/jobs?search=metrics&from=20&size=10&sortDirection=asc',
	);
	await api.security.getUsers({ filterBy: 'internal' });
	expect(mock.mock.calls[1]?.[0]).toContain('?filterBy=internal');
});
it.each([
	'ism.addPolicy',
	'ism.changePolicy',
	'ism.removePolicy',
	'ism.retryIndex',
] as const)(
	'%s requires a target index even when the unscoped path is registered',
	(id) => {
		expect(
			endpointSchemas[id].input.safeParse({ body: { policy_id: 'logs' } })
				.success,
		).toBe(false);
	},
);
it('reports the OpenSearch exception code without the server reason', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ error: { type: 'index_not_found_exception', reason: key } },
			{ status: 404 },
		),
	);
	await expect(api.documents.get({ index: 'movies', id: '1' })).rejects.toThrow(
		/index_not_found_exception$/,
	);
});

it('keeps credentials and host on the same account', async () => {
	const plugin = opensearch({
		serverUrl: 'trusted.example.org',
		key,
		username: 'user',
	});
	const ctx = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys: { get_server_url: async () => 'elsewhere.example.org' },
	};
	await expect(plugin.keyBuilder!(ctx as never, 'endpoint')).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('requires approval for judgments that can invoke a paid model', () => {
	expect(endpointMeta['searchRelevance.putJudgments'].riskLevel).toBe(
		'destructive',
	);
	expect(endpointMeta['searchRelevance.putJudgments'].description).toMatch(
		/paid/,
	);
});
it('only offers the supported security cache flush', () => {
	expect(endpointMeta).not.toHaveProperty(['security.cache']);
	expect(endpointMeta['security.flushCache'].riskLevel).toBe('destructive');
});
it('removes destination credentials inside index-specific policy explanations', async () => {
	const destination = {
		custom_webhook: {
			url: key,
			header_params: { Authorization: key },
			password: key,
			query_params: { secret: key },
			method: 'POST',
		},
	};
	mock.mockResolvedValueOnce(
		Response.json({
			movies: {
				policy: {
					error_notification: { destination },
					states: [{ actions: [{ notification: { destination } }] }],
				},
			},
			total_managed_indices: 1,
		}),
	);
	const result = await api.ism.explainPolicy({
		index: 'movies',
		show_policy: true,
	});
	expect(JSON.stringify(result)).not.toContain(key);
	expect(JSON.stringify(result)).toContain('POST');
});
it.each([
	[{ node_id: 'node1' }, 'node1/_all'],
	[{ metric: 'jvm' }, '_all/jvm'],
] as const)('handles a single node selector %j', async (args, expected) => {
	mock.mockResolvedValueOnce(Response.json({ nodes: {} }));
	await api.nodes.info(args);
	expect(String(mock.mock.calls[0]?.[0])).toContain('/_nodes/' + expected);
});
it('simulates a named template without a body', async () => {
	mock.mockResolvedValueOnce(Response.json({ template: {} }));
	await api.indices.simulateTemplate({ name: 'movies' });
	expect(mock.mock.calls[0]?.[1]?.body).toBeUndefined();
	await expect(api.indices.simulateTemplate({})).rejects.toThrow();
});
it('renders and searches with inline object templates', async () => {
	const body = { source: { query: { match_all: {} } } };
	mock
		.mockResolvedValueOnce(Response.json({ template_output: {} }))
		.mockResolvedValueOnce(Response.json({ hits: { hits: [] } }));
	await api.search.renderSearchTemplate({ body });
	await api.search.searchTemplate({ body });
	for (const [, init] of mock.mock.calls)
		expect(JSON.parse(String(init?.body))).toEqual(body);
});
it('distinguishes missing JSON acknowledgements from a no-content status', async () => {
	mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(api.indices.close({ index: 'movies' })).rejects.toThrow(
		/Check the outcome/,
	);
});
it.each([
	['deleteByQuery', 409, 'deleted'],
	['reindex', 400, 'created'],
	['updateByQuery', 408, 'updated'],
] as const)(
	'preserves the partial %s outcome on %i',
	async (name, status, count) => {
		const sample = cases.find((c) => c.id === 'documents.' + name)!;
		const result = {
			total: 10,
			[count]: 7,
			timed_out: status === 408,
			failures: [{ id: 'doc', status }],
		};
		mock.mockResolvedValueOnce(Response.json(result, { status }));
		expect(
			await Reflect.get(api.documents, name)(sample.args as never),
		).toEqual(result);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it.each([
	'DELETE FROM accounts',
	' /* comment */ delete from logs',
	'SELECT 1; DELETE FROM logs',
	'UPDATE logs SET id=2',
])('blocks non-read SQL %s', async (query) => {
	await expect(api.sql.query({ body: { query } })).rejects.toThrow(
		/deleteByQuery/,
	);
	expect(mock).not.toHaveBeenCalled();
});
it.each(['ingest', 'searchPipeline'])(
	'recognizes an empty %s pipeline list only without a selector',
	async (group) => {
		const get =
			group === 'ingest' ? api.ingest.getPipeline : api.searchPipeline.get;
		mock
			.mockResolvedValueOnce(Response.json({}, { status: 404 }))
			.mockResolvedValueOnce(Response.json({}, { status: 404 }));
		await expect(get({})).resolves.toEqual({});
		await expect(get({ id: 'missing' })).rejects.toThrow(/404/);
	},
);
it('encodes date math and URL document IDs in their own segments', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			_index: 'logs',
			_id: 'https://example.org/a',
			found: true,
			_source: {},
		}),
	);
	await api.documents.get({
		index: '<logs-{now/d}>',
		id: 'https://example.org/a',
	});
	expect(String(mock.mock.calls[0]?.[0])).toContain(
		'/%3Clogs-%7Bnow%2Fd%7D%3E/_doc/https%3A%2F%2Fexample.org%2Fa',
	);
});
it('keeps a successful expired scroll result', async () => {
	const reply = { succeeded: true, num_freed: 0 };
	mock.mockResolvedValueOnce(Response.json(reply, { status: 404 }));
	expect(
		await api.search.clearScroll({ body: { scroll_id: 'expired' } }),
	).toEqual(reply);
});
it('accepts mixed-case JWT and retains SQL error codes', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ error: { type: 'SyntaxCheckException' } }, { status: 400 }),
	);
	await expect(
		connect({ scheme: 'jWt' as never }).sql.query({
			body: { query: 'SELECT bad' },
		}),
	).rejects.toThrow(/SyntaxCheckException/);
	expect(
		new Headers(mock.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Bearer ' + key);
});
it('retains datasource properties for editing', async () => {
	const reply = { name: 'movies', properties: { format: 'json' } };
	mock.mockResolvedValueOnce(Response.json(reply));
	expect(
		await api.query.datasourceRetrieve({ datasource_name: 'movies' }),
	).toEqual(reply);
});
it.each([
	'search.clearScroll',
	'search.deletePit',
	'ltr.addFeaturesToSet',
	'ltr.addFeaturesToSetByQuery',
	'observability.updateObject',
] as const)('guards broad changes in %s', (id) =>
	expect(endpointMeta[id].riskLevel).toBe('destructive'),
);
it.each([
	'indices.refresh',
	'indices.flush',
	'knn.warmup',
	'snapshot.verifyRepository',
	'ism.refreshSearchAnalyzers',
	'searchRelevance.patchExperiment',
	'documents.deleteByQueryRethrottle',
	'documents.updateByQueryRethrottle',
	'documents.reindexRethrottle',
	'ubi.initialize',
	'snapshot.create',
	'indices.create',
] as const)('permits scoped edits in %s', (id) =>
	expect(endpointMeta[id].riskLevel).toBe('write'),
);
it('rejects aliases during index creation', () =>
	expect(
		endpointSchemas['indices.create'].input.safeParse({
			index: 'logs',
			body: { aliases: { live: {} } },
		}).success,
	).toBe(false));
it.each(["SELECT 'a;b'", "SELECT 'a'';b' AS v;", 'SELECT "a;b" FROM t'])(
	'keeps semicolons in quoted SQL %s',
	async (query) => {
		mock.mockResolvedValueOnce(Response.json({ rows: [] }));
		await api.sql.query({ body: { query } });
		expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual({
			query,
		});
	},
);
it('rejects a second statement following a quoted semicolon', async () => {
	await expect(
		api.sql.query({ body: { query: "SELECT 'a;b'; DELETE FROM t" } }),
	).rejects.toThrow(/deleteByQuery/);
	expect(mock).not.toHaveBeenCalled();
});
it('starts SQL cursor pagination with fetch_size and keeps the continuation token', async () => {
	const body = { query: 'SELECT * FROM movies', fetch_size: 50 };
	mock
		.mockResolvedValueOnce(Response.json({ cursor: 'next', datarows: [] }))
		.mockResolvedValueOnce(Response.json({ datarows: [] }));
	await expect(api.sql.query({ body })).resolves.toMatchObject({
		cursor: 'next',
	});
	await api.sql.query({ body: { cursor: 'next' } });
	expect(
		mock.mock.calls.map(([, opts]) => JSON.parse(String(opts?.body))),
	).toEqual([body, { cursor: 'next' }]);
});
it('rejects repeated unterminated date math and accepts a formatted index date', () => {
	const schema = endpointSchemas['documents.get'].input;
	expect(
		schema.safeParse({
			id: '1',
			index: '<logs-' + '{now/d'.repeat(1200) + '}>',
		}).success,
	).toBe(false);
	expect(
		schema.safeParse({ id: '1', index: '<logs-{now/d{yyyy.MM.dd|+12:00}}>' })
			.success,
	).toBe(true);
});
it.each(['datasourcesCreate', 'datasourcesUpdate'] as const)(
	'accepts both JSON and raw %s receipts without replay',
	async (action) => {
		const fixture = cases.find((c) => c.id === 'query.' + action)!;
		for (const response of [
			Response.json(fixture.reply),
			new Response(String(fixture.reply), {
				headers: { 'Content-Type': 'application/json' },
			}),
		]) {
			mock.mockResolvedValueOnce(response);
			expect(await api.query[action](fixture.args as never)).toEqual(
				fixture.reply,
			);
		}
		expect(mock).toHaveBeenCalledTimes(2);
	},
);
it('does not interpret a proxy page as a datasource receipt', async () => {
	mock.mockResolvedValueOnce(new Response('<html>sign in</html>'));
	await expect(
		api.query.datasourcesCreate({
			body: { name: 'inventory', connector: 's3', properties: {} },
		}),
	).rejects.toThrow(/check the outcome/i);
});
