import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { hlrlookup } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = { Status: 'OK', Credits: 1234.5 };
const api = createCorsair({ plugins: [hlrlookup({ key, secret: 'paired' })] })
	.hlrlookup.api;
const openApi = createCorsair({
	plugins: [
		hlrlookup({ permissions: { mode: 'open' }, key, secret: 'paired' }),
	],
}).hlrlookup.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key, 'paired')).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(JSON.parse(String(init?.body))).toMatchObject({
		api_key: key,
		api_secret: 'paired',
	});
	expect(url.search).toBe('');
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'hlrlookup');
			const plugin = hlrlookup({
				key: 'configured',
				secret: 'configured-secret',
			});
			const client = createCorsair({
				plugins: [plugin],
				multiTenancy: true,
				multiAccount: true,
				...(db
					? { database: db.db, kek: Buffer.alloc(32, 7).toString('base64') }
					: {}),
			});
			const wire = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(Response.json(fixture));
			const account = client.withTenant('default', {
				accounts: { hlrlookup: 'hlrlookup-account' },
				connectLinks: false,
			}).hlrlookup;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(api.account.balance({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await account.keys.set_api_secret('paired');
				await expect(api.account.balance({})).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(JSON.parse(String(init?.body))).toMatchObject({
					api_key: key,
					api_secret: 'paired',
				});
				expect(url.search).toBe('');
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each([undefined, { get_api_key: async () => '' }])(
	'fails closed on older SDKs and other tenants',
	async (keys) => {
		const build = hlrlookup({ key, secret: 'paired' }).keyBuilder!;
		type Context = Parameters<typeof build>[0];
		const scope = { tenantId: 'default', keys };
		for (const ctx of [
			scope,
			{ ...scope, hasExplicitAccount: true },
			{ ...scope, hasExplicitAccount: false, tenantId: 'other' },
		]) {
			await expect(
				build(ctx as unknown as Context, 'endpoint'),
			).rejects.toBeInstanceOf(AuthMissingError);
		}
		await expect(
			build(
				{ ...scope, hasExplicitAccount: false } as unknown as Context,
				'endpoint',
			),
		).resolves.toBe(JSON.stringify({ api_key: key, api_secret: 'paired' }));
	},
);
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or request data (%#)',
	async (secret) => {
		const api = createCorsair({
			plugins: [hlrlookup({ key: secret, secret: 'paired' })],
		}).hlrlookup.api;
		const echo =
			secret + ' ' + encodeURIComponent(secret) + ' private@example.org';
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: echo, message: echo },
					{ status: 429, headers: { 'Retry-After': '17' } },
				),
			);
		const error = await api.account.balance({}).catch((e: unknown) => e);
		expect(error).toMatchObject({ status: 429, retryAfter: 17000 });
		for (const value of [
			secret,
			encodeURIComponent(secret),
			'private@example.org',
		])
			expect(String(error) + JSON.stringify(error)).not.toContain(value);
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
it('reports a bad request even with empty fields', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ key: '', note: '', error: 'invalid request' },
				{ status: 400 },
			),
		);
	await expect(api.account.balance({})).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.account.balance({})).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.account.balance({})).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(api.account.balance({})).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.numbers.validate({ telephone_number: '+12' }),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a 200 error envelope even alongside result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...fixture,
			success: false,
			error: { code: 400, type: 'request_failed', info: key },
		}),
	);
	const error = await api.account.balance({}).catch((e: unknown) => e);
	expect(String(error)).toContain('API response');
	expect(String(error)).not.toContain(key);
});
it('does not follow a redirect carrying account credentials', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { location: 'https://example.org' },
		}),
	);
	await expect(api.account.balance({})).rejects.toMatchObject({ status: 302 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = hlrlookup({ key, secret: 'paired' }).keyBuilder!;
	type Context = Parameters<typeof build>[0];
	await expect(
		build(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: {
					get_api_key: async () => 'stored',
					get_api_secret: async () => 'saved-secret',
				},
			} as unknown as Context,
			'endpoint',
		),
	).resolves.toBe(
		JSON.stringify({ api_key: 'stored', api_secret: 'saved-secret' }),
	);
	expect(wire).not.toHaveBeenCalled();
});

it('never completes a partial stored pair with options', async () => {
	const build = hlrlookup({ key: 'fallback', secret: 'fallback-secret' })
		.keyBuilder!;
	type Context = Parameters<typeof build>[0];
	for (const keys of [
		{ get_api_key: async () => 'one' },
		{ get_api_secret: async () => 'two' },
	]) {
		await expect(
			build(
				{
					tenantId: 'default',
					hasExplicitAccount: false,
					keys,
				} as unknown as Context,
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	}
});
it('limits bulk charges before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		openApi.numbers.hlrBatch({
			requests: Array(81).fill({ telephone_number: '12025550123' }),
		}),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});

it('rejects partial batch envelopes', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ results: [{ error: 'NULL_RESULT' }] }),
		);
	await expect(
		openApi.numbers.hlrBatch({
			requests: [
				{ telephone_number: '12025550123' },
				{ telephone_number: '12025550124' },
			],
		}),
	).rejects.toThrow(/response count/);
});

it('requires approval for numbers.validateBatch by default before HTTP', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.numbers.validateBatch({
			requests: [
				{ telephone_number: '12025550123' },
				{ telephone_number: '12025550124' },
			],
		}),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});

it('requires approval for numbers.mnpBatch by default before HTTP', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.numbers.mnpBatch({
			requests: [
				{ telephone_number: '12025550123' },
				{ telephone_number: '12025550124' },
			],
		}),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});

it('requires approval for numbers.hlrBatch by default before HTTP', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.numbers.hlrBatch({
			requests: [
				{ telephone_number: '12025550123' },
				{ telephone_number: '12025550124' },
			],
		}),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});

it('preserves explicit permission settings', () => {
	const permissions = {
		mode: 'readonly',
		overrides: { 'numbers.validateBatch': 'deny' },
		accounts: { restricted: 'strict' },
	} as const;
	expect(hlrlookup({ permissions }).options?.permissions).toEqual(permissions);
});
