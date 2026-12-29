import { randomBytes } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { crowdstrike, crowdstrikeEndpointSchemas } from './index';
import { smoke } from './smoke';

const settings = { clientId: 'sample', region: 'us-1' };
const key = 'fixture';
const credentials = 'fixture\nsample\nus-1';
const plugin = crowdstrike({ key, ...settings });
const {
	crowdstrike: { api },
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
it('covers every operation', () =>
	expect(cases.map((x) => x.id).sort()).toEqual(
		Object.keys(crowdstrikeEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = mockApi().mockResolvedValueOnce(reply(test.response));
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(
		fetcher.mock.calls.filter(
			([url]) => !String(url).endsWith('/oauth2/token'),
		),
	).toHaveLength(1);
	const [url, init] = fetcher.mock.calls.at(-1) ?? [];
	expect(url).toBe('https://api.crowdstrike.com' + test.path);
	expect(init).toMatchObject({
		method: test.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(init?.headers).toEqual({
		...{ Authorization: 'Bearer mock-token' },
		...(test.body ? { 'Content-Type': 'application/json' } : {}),
	});
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(test.body);
	expect(
		plugin.endpointMeta?.[test.id as keyof typeof crowdstrikeEndpointSchemas]
			?.riskLevel,
	).toBe(test.risk);
});
it.each(cases)(
	'$id rejects malformed and empty successes without replay',
	async (test) => {
		const fetcher = mockApi()
			.mockResolvedValueOnce(new Response(null))
			.mockResolvedValueOnce(Response.json({ error: 'bad' }));
		await expect(invoke(test)).rejects.toThrow();
		await expect(invoke(test)).rejects.toThrow();
		expect(
			fetcher.mock.calls.filter(
				([url]) => !String(url).endsWith('/oauth2/token'),
			),
		).toHaveLength(2);
	},
);
it('exercises the live smoke through storage', async () => {
	const fetcher = mockApi().mockResolvedValueOnce(reply(cases[0]!.response));
	await smoke('fixture', 'sample', 'us-1');
	expect(fetcher.mock.calls.at(-1)?.[1]?.headers).toEqual({
		Authorization: 'Bearer mock-token',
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
						get_client_id: async () => 'sample',
						get_region: async () => 'us-1',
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
			crowdstrike: { api: client },
		} = createCorsair({ plugins: [crowdstrike({ key: value, ...settings })] });
		const fetcher = mockApi().mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.hosts
			.list({ limit: 2 })
			.catch((e: unknown) => e);
		expect(error).toMatchObject({ status: 429, retryAfter: 7000 });
		expect(JSON.stringify(error) + String(error)).not.toContain(value);
		expect(
			fetcher.mock.calls.filter(
				([url]) => !String(url).endsWith('/oauth2/token'),
			),
		).toHaveLength(1);
	},
);
it.each([302, 503, 0])(
	'never follows redirects or retries ambiguous writes (%i)',
	async (status) => {
		const fetcher = mockApi();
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
		expect(
			fetcher.mock.calls.filter(
				([url]) => !String(url).endsWith('/oauth2/token'),
			),
		).toHaveLength(1);
	},
);
it('rejects unknown inputs without sending them', async () => {
	const fetcher = mockApi();
	await expect(
		invoke({ ...cases[0]!, args: { ...cases[0]!.args, extra: '' } }),
	).rejects.toThrow();
	expect(fetcher.mock.calls).toHaveLength(0);
});
function mockApi() {
	const spy = jest.spyOn(globalThis, 'fetch');
	const enqueueToken = () =>
		spy.mockResolvedValueOnce(
			Response.json({ access_token: 'mock-token', expires_in: 1 }),
		);
	return {
		mock: spy.mock,
		mockResolvedValueOnce(response: Response) {
			enqueueToken().mockResolvedValueOnce(response);
			return this;
		},
		mockRejectedValueOnce(error: Error) {
			enqueueToken().mockRejectedValueOnce(error);
			return this;
		},
	};
}
it('uses the regional OAuth endpoint, caches the token and rejects arbitrary regions', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: 'temporary', expires_in: 600 }),
		)
		.mockImplementation(async () => Response.json({ resources: [] }));
	const regional = createCorsair({
		plugins: [crowdstrike({ key, clientId: 'sample', region: 'eu-1' })],
	}).crowdstrike.api;
	await Promise.all([regional.hosts.list({}), regional.hosts.list({})]);
	await regional.hosts.list({});
	expect(fetcher).toHaveBeenCalledTimes(4);
	expect(fetcher).toHaveBeenNthCalledWith(
		1,
		'https://api.eu-1.crowdstrike.com/oauth2/token',
		expect.objectContaining({
			method: 'POST',
			body: 'client_id=sample&client_secret=fixture',
			redirect: 'manual',
		}),
	);
	expect(fetcher).toHaveBeenNthCalledWith(
		2,
		'https://api.eu-1.crowdstrike.com/devices/queries/devices/v1',
		expect.objectContaining({ headers: { Authorization: 'Bearer temporary' } }),
	);
	await expect(
		createCorsair({
			plugins: [crowdstrike({ key, clientId: 'sample', region: 'invalid' })],
		}).crowdstrike.api.hosts.list({}),
	).rejects.toThrow();
	expect(fetcher).toHaveBeenCalledTimes(4);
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
		await createIntegrationAndAccount(db, 'crowdstrike');
		const { crowdstrike: account } = createCorsair({
			plugins: [crowdstrike({ key: 'unused', ...settings })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		const fetcher = mockApi().mockResolvedValueOnce(reply(cases[0]!.response));
		await account.api.hosts.list({ limit: 2 });
		const [url, init] = fetcher.mock.calls.at(-1)!;
		expect(url).toBe('https://api.crowdstrike.com' + cases[0]!.path);
		expect(init?.headers).toMatchObject({ Authorization: 'Bearer mock-token' });
		expect(fetcher.mock.calls[0]?.[1]?.body).toBe(
			'client_id=sample&client_secret=fixture',
		);
	} finally {
		cleanup();
	}
});
