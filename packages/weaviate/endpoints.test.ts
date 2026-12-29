import { randomBytes } from 'node:crypto';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

const second = 'https://cluster.example.org';

import { AuthMissingError, createCorsair } from 'corsair/core';
import { weaviate, weaviateEndpointSchemas } from './index';
import { smoke } from './smoke';

const key = 'fixture';
const plugin = weaviate({ base_url: second, key });
const {
	weaviate: { api },
} = createCorsair({ plugins: [plugin] });
type Case = {
	id: string;
	path: string;
	method: string;
	args: object;
	body: object | null;
	response: object;
	risk: string;
};
const cases = require('./wire-cases.json') as Case[];
function invoke(test: Case) {
	const [group = '', action = ''] = test.id.split('.');
	const fn = (
		api as unknown as Record<
			string,
			Record<string, (args: object) => Promise<unknown>>
		>
	)[group]?.[action];
	if (!fn) throw new Error('Unknown operation');
	return fn(test.args);
}
function reply(value: object) {
	if (typeof value !== 'object') return Response.json(value);
	if ('httpStatus' in value)
		return new Response(null, { status: Number(value.httpStatus) });
	if ('text' in value && Object.keys(value).length === 1)
		return new Response(String(value.text));
	return Response.json(value);
}
it('covers every operation', () =>
	expect(cases.map((x) => x.id).sort()).toEqual(
		Object.keys(weaviateEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(test.response));
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe('https://cluster.example.org' + test.path);
	expect(init).toMatchObject({
		method: test.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(init?.headers).toEqual({
		...{ Authorization: 'Bearer fixture' },
		...(test.body
			? {
					'Content-Type':
						typeof test.body === 'string' ? 'text/plain' : 'application/json',
				}
			: {}),
	});
	expect(
		typeof test.body === 'string'
			? init?.body
			: init?.body
				? JSON.parse(String(init.body))
				: null,
	).toEqual(test.body);
	expect(
		plugin.endpointMeta?.[test.id as keyof typeof weaviateEndpointSchemas]
			?.riskLevel,
	).toBe(test.risk);
});
it.each(cases)(
	'$id rejects malformed and undocumented empty successes without replay',
	async (test) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(
					typeof test.response === 'object' && 'httpStatus' in test.response
						? 'unexpected'
						: null,
				),
			)
			.mockResolvedValueOnce(Response.json({ error: 'bad' }));
		await expect(invoke(test)).rejects.toThrow();
		await expect(invoke(test)).rejects.toThrow();
		expect(fetcher).toHaveBeenCalledTimes(2);
	},
);
it('exercises the live smoke through storage', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(cases[0]!.response));
	await smoke(key, second);
	expect(fetcher.mock.calls[0]?.[1]?.headers).toEqual({
		Authorization: 'Bearer fixture',
	});
});
for (const storage of [true, false]) {
	it.each([
		['default', true],
		['other', false],
		['default', undefined],
		['default', false],
	] as const)(
		'isolates %s explicit=%s with storage ' + storage,
		async (tenantId, hasExplicitAccount) => {
			const build = plugin.keyBuilder!;
			const ctx = {
				tenantId,
				...(hasExplicitAccount === undefined ? {} : { hasExplicitAccount }),
				keys: storage ? { get_api_key: async () => '' } : undefined,
			};
			const result = build(
				ctx as unknown as Parameters<typeof build>[0],
				'endpoint',
			);
			if (tenantId === 'default' && hasExplicitAccount === false)
				await expect(result).resolves.toBe(second + '\n' + key);
			else await expect(result).rejects.toBeInstanceOf(AuthMissingError);
		},
	);
}
it.each([true, false])(
	'prefers stored credentials with explicit=%s',
	async (hasExplicitAccount) => {
		const build = plugin.keyBuilder!;
		await expect(
			build(
				{
					tenantId: 'default',
					hasExplicitAccount,
					keys: {
						get_base_url: async () => second,
						get_api_key: async () => 'stored',
					},
				} as unknown as Parameters<typeof build>[0],
				'endpoint',
			),
		).resolves.toBe(second + '\nstored');
	},
);
it.each(['7234', '!@!!'])(
	'omits sensitive provider echoes for %s',
	async (value) => {
		const {
			weaviate: { api: client },
		} = createCorsair({
			plugins: [weaviate({ base_url: second, key: value })],
		});
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.meta.get({}).catch((e: unknown) => e);
		expect(error).toMatchObject({ status: 429, retryAfter: 7000 });
		expect(JSON.stringify(error) + String(error)).not.toContain(value);
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);
it.each([302, 503, 0])(
	'never follows redirects or retries ambiguous writes (%i)',
	async (status) => {
		const fetcher = jest.spyOn(globalThis, 'fetch');
		if (status)
			fetcher.mockResolvedValueOnce(
				new Response(null, {
					status,
					headers: { Location: 'https://example.org' },
				}),
			);
		else fetcher.mockRejectedValueOnce(new Error('private'));
		await expect(invoke(cases.at(-1)!)).rejects.toThrow(/before resubmitting/);
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);
it('rejects unknown inputs without sending them', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	await expect(
		invoke({ ...cases[0]!, args: { ...cases[0]!.args, extra: '' } }),
	).rejects.toThrow();
	expect(fetcher).not.toHaveBeenCalled();
});

it.each([
	{ get_api_key: async () => 'stored' },
	{ get_base_url: async () => second },
])('isolates partial selected accounts', async (keys) => {
	const build = plugin.keyBuilder!;
	await expect(
		build(
			{
				keys,
				tenantId: 'default',
				hasExplicitAccount: true,
			} as unknown as Parameters<typeof build>[0],
			'endpoint',
		),
	).rejects.toBeInstanceOf(AuthMissingError);
});

it.each([
	'https://user:pw@example.org',
	'http://localhost',
	'https://example.org?x',
	'https://example.org/#secret',
])('blocks invalid endpoints %s', async (base_url) => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	const {
		weaviate: { api: client },
	} = createCorsair({ plugins: [weaviate({ key, base_url })] });
	await expect(client.meta.get({})).rejects.toThrow();
	expect(fetcher).not.toHaveBeenCalled();
});

it('keeps a stored key and resolves only missing default account fields from options', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'weaviate');
		const app = createCorsair({
			plugins: [weaviate({ key: 'unused', base_url: second })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.weaviate.keys.issue_new_dek();
		await app.weaviate.keys.set_api_key('stored');
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(reply(cases[0]!.response));
		await app.weaviate.api.meta.get({});
		expect(fetcher).toHaveBeenCalledWith(
			'https://cluster.example.org/v1/meta',
			expect.objectContaining({ headers: { Authorization: 'Bearer stored' } }),
		);
	} finally {
		cleanup();
	}
});

it.each(cases.filter(({ id }) => id.startsWith('search.')))(
	'$id refuses paid generation before sending a read',
	async (test) => {
		const fetcher = jest.spyOn(globalThis, 'fetch');
		for (const field of ['singlePrompt', 'groupedTask']) {
			await expect(
				invoke({
					...test,
					args: { ...test.args, body: { ...test.body, [field]: 'summarize' } },
				}),
			).rejects.toThrow('Invalid Weaviate input');
		}
		expect(fetcher).not.toHaveBeenCalled();
	},
);

it('does not send an option key to a different stored cluster', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'weaviate');
		const app = createCorsair({
			plugins: [weaviate({ key, base_url: second })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.weaviate.keys.issue_new_dek();
		await app.weaviate.keys.set_base_url('https://other.example.org');
		const fetcher = jest.spyOn(globalThis, 'fetch');
		await expect(app.weaviate.api.meta.get({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(fetcher).not.toHaveBeenCalled();
	} finally {
		cleanup();
	}
});
it('encodes the full tenant list in a single rebuild parameter', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ taskId: 'task' }));
	await api.schema.objectsIndexRebuild({
		className: 'Article',
		propertyName: 'title',
		indexName: 'searchable',
		tenants: ['one', 'two'],
	});
	expect(
		new URL(String(fetcher.mock.calls[0]?.[0])).searchParams.getAll('tenants'),
	).toEqual(['one,two']);
});
