import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { typesenseEndpointSchemas as schemas, typesense } from './index';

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
const opts = { key: 'fixture', baseUrl: 'https://xyz.a1.typesense.net:443/' };
const plugin = typesense({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.typesense.api as unknown as Record<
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
				: Response.json(t.response, { status: t.status }),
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
	expect(headers.get('x-typesense-api-key')).toBe('fixture');
	expect(headers.get('authorization')).toBeNull();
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
			{ message: 'Could not find a field named `private` in the schema.' },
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
		get_base_url: async () => null,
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

it.each([
	['xyz.a1.typesense.net', 'https://xyz.a1.typesense.net'],
	['https://xyz.a1.typesense.net:443/?x=1#top', 'https://xyz.a1.typesense.net'],
	[
		'https://search.example.org/typesense/',
		'https://search.example.org/typesense',
	],
	['http://localhost:8108', 'http://localhost:8108'],
])('reads the server address from %s', async (baseUrl, origin) => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json([]));
	expect(
		await createCorsair({
			plugins: [typesense({ key: 'fixture', baseUrl })],
		}).typesense.api.collections.list({}),
	).toEqual([]);
	expect(String(mock.mock.calls[0]![0])).toBe(origin + '/collections');
});
it.each([
	'http://search.example.org:8108',
	'https://user:pass@search.example.org',
	'https://search.example.org\\@evil.example',
	'https://cloud.typesense.org/clusters/xyz',
])('refuses %s before anything is sent', async (baseUrl) => {
	const mock = intercept();
	await expect(
		createCorsair({
			plugins: [typesense({ key: 'fixture', baseUrl })],
		}).typesense.api.collections.list({}),
	).rejects.toThrow('Invalid Typesense server address');
	expect(mock).not.toHaveBeenCalled();
});
it('needs a filter for a bulk change, and has no way to empty a collection by option', async () => {
	const mock = intercept();
	for (const args of [
		{},
		{ filter_by: '' },
		{ filter_by: ' ' },
		{ filter_by: 'x:1', truncate: true },
	])
		await expect(
			call('documents.removeMany', { collectionName: 'products', ...args }),
		).rejects.toThrow('Invalid Typesense');
	for (const args of [{}, { filter_by: ' ' }])
		await expect(
			call('documents.updateMany', {
				collectionName: 'products',
				body: { x: 1 },
				...args,
			}),
		).rejects.toThrow('Invalid Typesense');
	expect(mock).not.toHaveBeenCalled();
});
it('refuses a delete that a bare * would spread to every document', async () => {
	const mock = intercept();
	for (const filter_by of [
		'*',
		'id:*',
		'(id:=*)',
		'price:>1 || id: *',
		'id:[*]',
		'id:*||price:>1',
		'price:>1&&(id:*)',
		'id:=`*`',
	])
		await expect(
			call('documents.removeMany', { collectionName: 'products', filter_by }),
		).rejects.toThrow('A bare *');
	await expect(
		call('collections.create', {
			copy_documents: false,
			src_name: 'a',
			body: { name: 'b' },
		}),
	).rejects.toThrow('Invalid Typesense');
	for (const body of [
		{ actions: ['documents:search'], collections: ['products'] },
		{ actions: [], collections: ['*'], expires_at: 1830297600 },
	])
		await expect(
			call('keys.create', { body: { description: 'x', ...body } }),
		).rejects.toThrow('Invalid Typesense');
	expect(mock).not.toHaveBeenCalled();
	expect(
		schemas['documents.removeMany'].input.safeParse({
			collectionName: 'products',
			filter_by: 'name:Rain*',
		}).success,
	).toBe(true);
	expect(
		schemas['documents.removeMany'].input.safeParse({
			collectionName: 'products',
			filter_by: 'id:=`sale * 2026`',
		}).success,
	).toBe(true);
});
it('reads a grouped search, alone and merged, and refuses a reply without hits', async () => {
	const grouped = {
		found: 1,
		found_docs: 2,
		out_of: 9,
		page: 1,
		facet_counts: [],
		request_params: {},
		search_cutoff: false,
		search_time_ms: 1,
		grouped_hits: [
			{
				found: 2,
				group_key: ['Acme'],
				hits: [
					{
						document: { id: '1' },
						highlight: {},
						highlights: [],
						text_match: 1,
					},
				],
			},
		],
	};
	const mock = intercept();
	mock.mockImplementation(async () => Response.json(grouped));
	expect(
		await call('documents.search', {
			collectionName: 'products',
			q: 'x',
			group_by: 'brand',
		}),
	).toEqual(grouped);
	expect(
		await call('documents.searchMany', {
			body: {
				union: true,
				searches: [{ collection: 'products', q: 'x', group_by: 'brand' }],
			},
		}),
	).toEqual(grouped);
	mock.mockImplementation(async () => Response.json({ found: 0 }));
	await expect(
		call('documents.search', { collectionName: 'products', q: 'x' }),
	).rejects.toThrow('Invalid or empty Typesense');
});
it('refuses a masked key, at any depth', async () => {
	const mock = intercept();
	await expect(
		call('conversationModels.update', {
			modelId: 'm',
			body: { api_key: 'sk-ab***********' },
		}),
	).rejects.toThrow('Invalid Typesense');
	await expect(
		call('searchModels.update', {
			modelId: 'm',
			body: { client_secret: 'abcde*' },
		}),
	).rejects.toThrow('Invalid Typesense');
	await expect(
		call('collections.create', {
			body: {
				name: 'x',
				fields: [
					{
						name: 'e',
						type: 'float[]',
						embed: {
							from: ['name'],
							model_config: {
								model_name: 'openai/x',
								api_key: 'sk-ab***********',
							},
						},
					},
				],
			},
		}),
	).rejects.toThrow('Invalid Typesense');
	expect(mock).not.toHaveBeenCalled();
});
it('reads an export with no documents as an empty list, and a cut-off one as a failure', async () => {
	const mock = intercept();
	mock
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(new Response('{"id":"1"}\n{"id":'));
	expect(
		await call('documents.export', { collectionName: 'products' }),
	).toEqual([]);
	await expect(
		call('documents.export', { collectionName: 'products' }),
	).rejects.toThrow('unreadable');
});
it('reads one merged list from a union search, and pages through it', async () => {
	const reply = {
		found: 2,
		hits: [{ document: { id: '1' }, search_index: 0 }],
		page: 2,
		out_of: 9,
		union_request_params: [{ collection: 'products', q: 'x', per_page: 1 }],
	};
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json(reply));
	expect(
		await call('documents.searchMany', {
			page: 2,
			per_page: 1,
			body: { union: true, searches: [{ collection: 'products', q: 'x' }] },
		}),
	).toEqual(reply);
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://xyz.a1.typesense.net/multi_search?page=2&per_page=1',
	);
});
it('sends the options of a multi search where the server reads them', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({ results: [] }));
	await call('documents.searchMany', {
		limit_multi_searches: 60,
		q: 'jackets',
		conversation: true,
		conversation_model_id: 'assistant',
		body: { searches: [{ collection: 'products', query_by: 'name' }] },
	});
	const sent = new URL(String(mock.mock.calls[0]![0])).searchParams;
	expect(Object.fromEntries(sent)).toEqual({
		limit_multi_searches: '60',
		q: 'jackets',
		conversation: 'true',
		conversation_model_id: 'assistant',
	});
	for (const option of [
		'limit_multi_searches',
		'conversation',
		'conversation_stream',
	])
		await expect(
			call('documents.searchMany', {
				body: {
					searches: [
						{
							collection: 'products',
							q: 'x',
							[option]: option === 'limit_multi_searches' ? 60 : true,
						},
					],
				},
			}),
		).rejects.toThrow('Invalid Typesense');
	expect(mock).toHaveBeenCalledTimes(1);
});
it('does not take a blank reply for a finished import', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(new Response(''));
	await expect(
		call('documents.import', {
			collectionName: 'products',
			body: [{ id: '1' }],
		}),
	).rejects.toThrow('Check the outcome before retrying');
});
it('gives the reason of a refusal without quoting the data', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ message: 'Could not find a field named `private` in the schema.' },
			{ status: 404 },
		),
	);
	const error = await call('documents.search', {
		collectionName: 'products',
		q: 'x',
		query_by: 'private',
	}).then(
		() => '',
		(err: Error) => err.message,
	);
	expect(error).toContain('collections.get');
	expect(error).not.toContain('private');
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'collections.list')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{
				message:
					'Forbidden - a valid `x-typesense-api-key` header must be sent.',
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
