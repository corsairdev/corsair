import * as oauth from './oauth';

beforeEach(() => {
	jest.spyOn(oauth, 'resolveAccess').mockResolvedValue('fixture');
});

import { AuthMissingError, createCorsair } from 'corsair/core';
import { shopware, shopwareEndpointSchemas } from './index';
import { smoke } from './smoke';

const key = 'fixture';
const plugin = shopware({
	key,
	clientId: 'client',
	shopUrl: 'https://shop.example.org',
});
const {
	shopware: { api },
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
		Object.keys(shopwareEndpointSchemas).sort(),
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
	expect(url).toBe('https://shop.example.org/api' + test.path);
	expect(init).toMatchObject({
		method: test.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(init?.headers).toEqual({
		...{ Authorization: 'Bearer fixture', Accept: 'application/json' },
		...(test.body ? { 'Content-Type': 'application/json' } : {}),
	});
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(test.body);
	expect(
		plugin.endpointMeta?.[test.id as keyof typeof shopwareEndpointSchemas]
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
	await smoke(key, 'client', 'https://shop.example.org');
	expect(fetcher.mock.calls[0]?.[1]?.headers).toEqual({
		Authorization: 'Bearer fixture',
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
					JSON.stringify(['fixture', 'client', 'https://shop.example.org']),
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
						get_client_id: async () => 'client',
						get_shop_url: async () => 'https://shop.example.org',
					},
				} as unknown as Parameters<typeof build>[0],
				'endpoint',
			),
		).resolves.toBe(
			JSON.stringify(['stored', 'client', 'https://shop.example.org']),
		);
	},
);
it.each(['7234', '!@!!'])(
	'omits sensitive provider echoes for %s',
	async (value) => {
		const {
			shopware: { api: client },
		} = createCorsair({
			plugins: [
				shopware({
					key: value,
					clientId: 'client',
					shopUrl: 'https://shop.example.org',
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
		const error = await client.product
			.list({ limit: 1, page: 1 })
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

import { randomBytes } from 'node:crypto';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

it('uses stored key and configured companion fields only in default scope', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'shopware');
		const { shopware: account } = createCorsair({
			plugins: [
				shopware({
					key: 'ignored',
					clientId: 'client',
					shopUrl: 'https://shop.example.org',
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
		await account.api.product.list({ limit: 1, page: 1 });
		expect(fetcher.mock.calls[0]?.[1]?.headers).toEqual({
			Authorization: 'Bearer fixture',
			Accept: 'application/json',
		});
		expect(oauth.resolveAccess).toHaveBeenCalledWith(
			expect.stringContaining('fixture'),
		);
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
	'webhook.aggregate',
	'webhook.get',
	'webhook.list',
	'webhook.search',
	'webhook.create',
	'webhook.update',
])('%s strips receiver credentials', async (id) => {
	const test = cases.find((entry) => entry.id === id)!;
	function withSecrets(value: unknown): unknown {
		if (Array.isArray(value)) return value.map(withSecrets);
		if (!value || typeof value !== 'object') return value;
		return {
			...Object.fromEntries(
				Object.entries(value).map(([k, v]) => [k, withSecrets(v)]),
			),
			signing_secret: 'private',
			webhook_secret: 'private',
			signingSecret: 'private',
			secret: 'private',
			token: 'private',
			url: 'https://user:private@example.org',
			endpointUrl: 'https://example.org/?token=private',
			headers: { Authorization: 'private' },
			custom_headers: [{ name: 'Authorization', value: 'private' }],
			destination: {
				accessSecret: 'private',
				authentication: { token: 'private' },
			},
		};
	}
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(withSecrets(test.response) as object));
	await expect(invoke(test)).resolves.toEqual(test.response);
});

it.each([
	['default', false, 'https://shop.example.org\nfixture'],
	['default', true, ''],
	['other', false, ''],
	['default', undefined, ''],
] as const)(
	'binds webhook identity for %s explicit=%s',
	async (tenantId, hasExplicitAccount, expected) => {
		const build = plugin.keyBuilder!;
		const ctx = {
			tenantId,
			hasExplicitAccount,
			keys: {
				get_shop_url: async () => null,
				get_webhook_signing_secret: async () => 'fixture',
			},
		};
		await expect(
			build(ctx as unknown as Parameters<typeof build>[0], 'webhook'),
		).resolves.toBe(expected);
	},
);
