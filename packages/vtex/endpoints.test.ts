import { AuthMissingError, createCorsair } from 'corsair/core';
import { vtex, vtexEndpointSchemas } from './index';
import { smoke } from './smoke';

const key = 'fixture';
const plugin = vtex({
	key,
	appKey: 'client',
	accountName: 'merchant',
	environment: 'vtexcommercestable',
});
const {
	vtex: { api },
} = createCorsair({ plugins: [plugin] });
type Case = {
	empty?: number;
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
		Object.keys(vtexEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		test.empty
			? new Response([201, 204].includes(test.empty) ? null : '{}', {
					status: test.empty,
				})
			: reply(test.response),
	);
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe(
		test.path.startsWith('https:')
			? test.path
			: 'https://merchant.vtexcommercestable.com.br' + test.path,
	);
	expect(init).toMatchObject({
		method: test.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(init?.headers).toEqual({
		...{
			'X-VTEX-API-AppKey': 'client',
			'X-VTEX-API-AppToken': 'fixture',
			Accept: 'application/json',
		},
		...(test.body ? { 'Content-Type': 'application/json' } : {}),
	});
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(test.body);
	expect(
		plugin.endpointMeta?.[test.id as keyof typeof vtexEndpointSchemas]
			?.riskLevel,
	).toBe(test.risk);
});
it.each(cases)(
	'$id rejects malformed and empty successes without replay',
	async (test) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(test.empty ? 'invalid' : null))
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
	await smoke(key, 'client', 'merchant', 'vtexcommercestable');
	expect(fetcher.mock.calls[0]?.[1]?.headers).toEqual({
		'X-VTEX-API-AppKey': 'client',
		'X-VTEX-API-AppToken': 'fixture',
		Accept: 'application/json',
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
				await expect(result).resolves.toBe(
					JSON.stringify([
						'fixture',
						'client',
						'merchant',
						'vtexcommercestable',
					]),
				);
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
						get_app_key: async () => 'client',
						get_account_name: async () => 'merchant',
						get_environment: async () => 'vtexcommercestable',
					},
				} as unknown as Parameters<typeof build>[0],
				'endpoint',
			),
		).resolves.toBe(
			JSON.stringify(['stored', 'client', 'merchant', 'vtexcommercestable']),
		);
	},
);
it.each(['7234', '!@!!'])(
	'omits sensitive provider echoes for %s',
	async (value) => {
		const {
			vtex: { api: client },
		} = createCorsair({
			plugins: [
				vtex({
					key: value,
					appKey: 'client',
					accountName: 'merchant',
					environment: 'vtexcommercestable',
				}),
			],
		});
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.catalog
			.getBrandList({})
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
	['bad.example', 'vtexcommercestable'],
	['shop', 'evil.example'],
])('rejects arbitrary hosts', async (accountName, environment) => {
	const build = vtex({ key, appKey: 'client', accountName, environment })
		.keyBuilder!;
	await expect(
		build(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
			} as unknown as Parameters<typeof build>[0],
			'endpoint',
		),
	).rejects.toThrow();
});

import { randomBytes } from 'node:crypto';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

it('uses stored key and configured companion fields only in default scope', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'vtex');
		const { vtex: account } = createCorsair({
			plugins: [
				vtex({
					key: 'ignored',
					appKey: 'client',
					accountName: 'merchant',
					environment: 'vtexcommercestable',
				}),
			],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key('fixture');
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(reply(cases[0]!.response));
		await account.api.catalog.getBrandList({});
		expect(fetcher.mock.calls[0]?.[1]?.headers).toEqual({
			'X-VTEX-API-AppKey': 'client',
			'X-VTEX-API-AppToken': 'fixture',
			Accept: 'application/json',
		});
	} finally {
		cleanup();
	}
});
it('does not fill missing fields on a selected account', async () => {
	const build = plugin.keyBuilder!;
	await expect(
		build(
			{
				tenantId: 'default',
				hasExplicitAccount: true,
				keys: { get_api_key: async () => 'fixture' },
			} as unknown as Parameters<typeof build>[0],
			'endpoint',
		),
	).rejects.toBeInstanceOf(AuthMissingError);
});

it.each([
	[
		'orders.createOrUpdateHookConfiguration',
		{
			Domain: 'order',
			Origin: {
				Account: 'merchant',
				Key: 'private',
				signing_secret: 'private',
				secret: 'private',
				token: 'private',
				signingSecret: 'private',
				headers: { Authorization: 'private' },
				authentication: { token: 'private' },
				custom_headers: [{ name: 'Authorization', value: 'private' }],
			},
			hook: {
				signing_secret: 'private',
				secret: 'private',
				token: 'private',
				signingSecret: 'private',
				headers: { Authorization: 'private' },
				authentication: { token: 'private' },
				custom_headers: [{ name: 'Authorization', value: 'private' }],
			},
			signing_secret: 'private',
			secret: 'private',
			token: 'private',
			signingSecret: 'private',
			headers: { Authorization: 'private' },
			authentication: { token: 'private' },
			custom_headers: [{ name: 'Authorization', value: 'private' }],
		},
		{ Domain: 'order', Origin: { Account: 'merchant' } },
	],
] as const)(
	'%s strips receiver credentials',
	async (id, response, expected) => {
		const test = cases.find((entry) => entry.id === id)!;
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(reply(response));
		await expect(invoke(test)).resolves.toEqual(expected);
	},
);

it.each([
	'logistics.createBatchInventoryJob',
	'logistics.getBatchInventoryErrors',
	'logistics.getBatchInventoryStatus',
	'pickPack.getBinLocation',
	'pickPack.listBinLocations',
	'promotions.getPriceBySKUID',
	'promotions.getPriceBySKUIDAndTradePolicy',
	'pickPack.createBinLocation',
	'pickPack.deleteAllBinLocations',
	'pickPack.deleteBinLocation',
	'pickPack.updateBinLocation',
])('does not expose unsupported route %s', (id) => {
	expect(Object.hasOwn(vtexEndpointSchemas, id)).toBe(false);
});
