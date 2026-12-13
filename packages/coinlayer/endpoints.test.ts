import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { coinlayer } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	success: true,
	target: 'USD',
	timestamp: 1525132744,
	rates: { BTC: 6903.11 },
};
const api = createCorsair({ plugins: [coinlayer({ key })] }).coinlayer.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'coinlayer');
			const plugin = coinlayer({ key: 'configured' });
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
				accounts: { coinlayer: 'coinlayer-account' },
				connectLinks: false,
			}).coinlayer;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.rates.live({ symbols: 'BTC', target: 'USD' }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.rates.live({ symbols: 'BTC', target: 'USD' }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(url.searchParams.getAll('access_key')).toEqual([key]);
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each([undefined, { get_api_key: async () => '' }])(
	'fails closed on older SDKs and other tenants',
	async (keys) => {
		const build = coinlayer({ key }).keyBuilder!;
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
		).resolves.toBe(key);
	},
);
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({ plugins: [coinlayer({ key: secret })] })
			.coinlayer.api;
		const echo =
			secret + ' ' + encodeURIComponent(secret) + ' 40.71281,-74.00602';
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: { code: 104, info: echo }, message: echo },
					{ status: 429, headers: { 'Retry-After': '17' } },
				),
			);
		const error = await api.rates
			.live({ symbols: 'BTC', target: 'USD' })
			.catch((e: unknown) => e);
		expect(error).toMatchObject({ status: 429, retryAfter: 17000 });
		for (const value of [
			secret,
			encodeURIComponent(secret),
			'40.71281',
			'-74.00602',
		])
			expect(String(error) + JSON.stringify(error)).not.toContain(value);
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
it('preserves a documented reason alongside empty fields', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ key: '', note: '', error: { code: 'invalid_access_key' } },
				{ status: 400 },
			),
		);
	await expect(
		api.rates.live({ symbols: 'BTC', target: 'USD' }),
	).rejects.toThrow('invalid_access_key');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			api.rates.live({ symbols: 'BTC', target: 'USD' }),
		).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(
		api.rates.live({ symbols: 'BTC', target: 'USD' }),
	).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(
		api.rates.live({ symbols: 'BTC', target: 'USD' }),
	).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.rates.historical({ date: '../list' })).rejects.toThrow(
		/Invalid/,
	);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a 200 error envelope even alongside result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...fixture,
			success: false,
			error: { code: 104, type: 'usage_limit_reached', info: key },
		}),
	);
	const error = await api.rates
		.live({ symbols: 'BTC', target: 'USD' })
		.catch((e: unknown) => e);
	expect(String(error)).toContain('usage_limit_reached');
	expect(String(error)).not.toContain(key);
});
it('does not follow a redirect carrying account credentials', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { location: 'https://example.org' },
		}),
	);
	await expect(
		api.rates.live({ symbols: 'BTC', target: 'USD' }),
	).rejects.toMatchObject({ status: 302 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = coinlayer({ key }).keyBuilder!;
	type Context = Parameters<typeof build>[0];
	await expect(
		build(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: { get_api_key: async () => 'stored' },
			} as unknown as Context,
			'endpoint',
		),
	).resolves.toBe('stored');
	expect(wire).not.toHaveBeenCalled();
});

it('supports expanded statistics without losing nulls', async () => {
	const result = {
		...fixture,
		rates: { BTC: { rate: 6903.11, high: 7100, low: 6870, vol: null } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(result));
	expect(await api.rates.live({ expand: 1, compare: '2018-04-29' })).toEqual(
		result,
	);
	expect(
		new URL(String(wire.mock.calls[0]![0])).searchParams.get('expand'),
	).toBe('1');
});
it('rejects invalid date windows before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	for (const end_date of ['2023-12-31', '2025-01-02'])
		await expect(
			api.rates.timeframe({ start_date: '2024-01-01', end_date }),
		).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});

it.each([200, 429])(
	'diagnoses numeric quota errors without retries or vendor text at HTTP %i',
	async (status) => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ success: false, error: { code: 104, info: key } },
					{ status },
				),
			);
		const error = await api.rates.live({}).catch((e: unknown) => e);
		expect(String(error)).toContain('usage_limit_reached');
		expect(String(error) + JSON.stringify(error)).not.toContain(key);
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
it('waits for Retry-After before retrying a transient throttle', async () => {
	jest.useFakeTimers();
	try {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(null, { status: 429, headers: { 'Retry-After': '17' } }),
			)
			.mockResolvedValueOnce(Response.json(fixture));
		const pending = expect(api.rates.live({})).resolves.toEqual(fixture);
		await jest.advanceTimersByTimeAsync(16999);
		expect(wire).toHaveBeenCalledTimes(1);
		await jest.advanceTimersByTimeAsync(1);
		await pending;
		expect(wire).toHaveBeenCalledTimes(2);
	} finally {
		jest.useRealTimers();
	}
});
it('stops after three retries and preserves the final delay', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(
			async () =>
				new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
		);
	await expect(api.rates.live({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 0,
	});
	expect(wire).toHaveBeenCalledTimes(4);
});

it('accepts starred assets on rates and conversion routes', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ ...fixture, rates: { 'ACT*': 2, 'BTM*': 3 } }),
		)
		.mockResolvedValueOnce(
			Response.json({
				success: true,
				query: { from: 'ACT*', to: 'USD', amount: 1 },
				info: { timestamp: 123, rate: 2 },
				result: 2,
			}),
		);
	expect((await api.rates.live({ symbols: 'ACT*,BTM*' })).rates).toEqual({
		'ACT*': 2,
		'BTM*': 3,
	});
	expect(
		(await api.rates.convert({ from: 'ACT*', to: 'USD', amount: 1 })).result,
	).toBe(2);
	expect(
		new URL(String(wire.mock.calls[0]![0])).searchParams.get('symbols'),
	).toBe('ACT*,BTM*');
});
