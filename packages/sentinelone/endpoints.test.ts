import { randomBytes } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sentinelone, sentineloneEndpointSchemas } from './index';
import { smoke } from './smoke';

const settings = { baseUrl: 'https://us1.sentinelone.net' };
const key = 'fixture';
const credentials = 'fixture\nhttps://us1.sentinelone.net';
const plugin = sentinelone({ key, ...settings });
const {
	sentinelone: { api },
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
	return Response.json(value);
}
it('reuses unquoted 18-digit account and site IDs without rounding', async () => {
	const accountId = '182483948009279264';
	const siteId = '182483948009279265';
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(`{"data":[{"id":${accountId}}]}`))
		.mockResolvedValueOnce(
			new Response(
				`{"data":{"sites":[{"id":${siteId},"accountId":${accountId}}]}}`,
			),
		)
		.mockResolvedValueOnce(reply({ data: [] }));

	const accounts = await api.accounts.list({});
	const sites = await api.sites.list({ accountIds: accounts.data[0]!.id });
	const site = sites.data.sites[0]!;
	await api.agents.list({ accountIds: site.accountId!, siteIds: site.id });

	const query = (index: number) =>
		new URL(String(fetcher.mock.calls[index]![0])).searchParams;
	expect(query(1).get('accountIds')).toBe(accountId);
	expect(query(2).get('accountIds')).toBe(accountId);
	expect(query(2).get('siteIds')).toBe(siteId);
});
it('covers every operation', () =>
	expect(cases.map((x) => x.id).sort()).toEqual(
		Object.keys(sentineloneEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(test.response));
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe('https://us1.sentinelone.net' + test.path);
	expect(init).toMatchObject({
		method: test.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(init?.headers).toEqual({
		...{ Authorization: 'ApiToken fixture' },
		...(test.body ? { 'Content-Type': 'application/json' } : {}),
	});
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(test.body);
	expect(
		plugin.endpointMeta?.[test.id as keyof typeof sentineloneEndpointSchemas]
			?.riskLevel,
	).toBe(test.risk);
});
it.each(cases)(
	'$id rejects malformed and empty successes without replay',
	async (test) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null))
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
	await smoke('fixture', 'https://us1.sentinelone.net');
	expect(fetcher.mock.calls[0]?.[1]?.headers).toEqual({
		Authorization: 'ApiToken fixture',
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
				await expect(result).resolves.toBe(credentials);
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
						get_api_key: async () => 'stored',
						get_base_url: async () => 'https://us1.sentinelone.net',
					},
				} as unknown as Parameters<typeof build>[0],
				'endpoint',
			),
		).resolves.toBe(credentials.replace('fixture', 'stored'));
	},
);
it.each(['7234', '!@!!'])(
	'omits sensitive provider echoes for %s',
	async (value) => {
		const {
			sentinelone: { api: client },
		} = createCorsair({ plugins: [sentinelone({ key: value, ...settings })] });
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.agents
			.list({ limit: 2 })
			.catch((e: unknown) => e);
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
		await expect(invoke(cases.at(-1)!)).rejects.toThrow(
			/failed|resubmitting|302|503/i,
		);
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);
it('rejects unknown inputs without sending them', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	await expect(
		invoke({ ...cases[0]!, args: { ...cases[0]!.args, extra: '' } }),
	).rejects.toThrow();
	expect(fetcher.mock.calls).toHaveLength(0);
});
it.each([
	'https://us1.sentinelone.net.example.com',
	'http://us1.sentinelone.net',
	'https://a@us1.sentinelone.net',
])('rejects %s before authentication', async (baseUrl) => {
	const spy = jest.spyOn(globalThis, 'fetch');
	await expect(
		createCorsair({
			plugins: [sentinelone({ key, baseUrl })],
		}).sentinelone.api.agents.list({}),
	).rejects.toThrow();
	expect(spy).not.toHaveBeenCalled();
});
it('omits sensitive enrollment fields', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ data: [{ id: '1', licenseKey: 'hidden' }] }),
		);
	await expect(api.agents.list({})).resolves.toEqual({ data: [{ id: '1' }] });
});
it('never fills missing fields for an explicitly selected account', async () => {
	const build = plugin.keyBuilder!;
	await expect(
		build(
			{
				tenantId: 'default',
				hasExplicitAccount: true,
				keys: { get_api_key: async () => 'saved' },
			} as unknown as Parameters<typeof build>[0],
			'endpoint',
		),
	).rejects.toThrow(AuthMissingError);
});

it('uses the stored API key and fills missing fields from default account options', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'sentinelone');
		const { sentinelone: account } = createCorsair({
			plugins: [sentinelone({ key: 'unused', ...settings })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(reply(cases[0]!.response));
		await account.api.agents.list({ limit: 2 });
		const [url, init] = fetcher.mock.calls.at(-1)!;
		expect(url).toBe('https://us1.sentinelone.net' + cases[0]!.path);
		expect(init?.headers).toMatchObject({ Authorization: 'ApiToken fixture' });
	} finally {
		cleanup();
	}
});
