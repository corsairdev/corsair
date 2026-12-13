import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { currencylayer } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	success: true,
	source: 'USD',
	timestamp: 1735689600,
	quotes: { USDEUR: 0.96 },
};
const api = createCorsair({ plugins: [currencylayer({ key })] }).currencylayer
	.api;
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
			if (db) await createIntegrationAndAccount(db.db, 'currencylayer');
			const plugin = currencylayer({ key: 'configured' });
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
				accounts: { currencylayer: 'currencylayer-account' },
				connectLinks: false,
			}).currencylayer;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.rates.live({ currencies: 'EUR' }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.rates.live({ currencies: 'EUR' }),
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
		const build = currencylayer({ key }).keyBuilder!;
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
		const api = createCorsair({ plugins: [currencylayer({ key: secret })] })
			.currencylayer.api;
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
			.live({ currencies: 'EUR' })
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
	await expect(api.rates.live({ currencies: 'EUR' })).rejects.toThrow(
		'invalid_access_key',
	);
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.rates.live({ currencies: 'EUR' })).rejects.toThrow(
			/response/,
		);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.rates.live({ currencies: 'EUR' })).rejects.toThrow(
		'connection failed',
	);
	const start = performance.now();
	await expect(api.rates.live({ currencies: 'EUR' })).rejects.toThrow(
		'Invalid request',
	);
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.rates.timeframe({ start_date: '2024-01-01', end_date: '2024-12-31' }),
	).rejects.toThrow(/Invalid/);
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
		.live({ currencies: 'EUR' })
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
	await expect(api.rates.live({ currencies: 'EUR' })).rejects.toMatchObject({
		status: 302,
	});
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = currencylayer({ key }).keyBuilder!;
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

it('retains spread quotes and numeric fields matching the credential', async () => {
	const result = {
		...fixture,
		quotes: { USDEUR: { rate: 1, bid: 0.99, ask: 1.01, spread: 0.02 } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(result));
	const client = createCorsair({ plugins: [currencylayer({ key: '1' })] });
	expect(await client.currencylayer.api.rates.live({ spread: 1 })).toEqual(
		result,
	);
	expect(
		new URL(String(wire.mock.calls[0]![0])).searchParams.get('spread'),
	).toBe('1');
});
it('rejects incomplete or reversed periods and invalid currency lists', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.rates.change({ start_date: '2024-01-01' })).rejects.toThrow(
		/Invalid/,
	);
	await expect(
		api.rates.change({ start_date: '2024-01-02', end_date: '2024-01-01' }),
	).rejects.toThrow(/Invalid/);
	await expect(api.rates.live({ currencies: 'EUR,' })).rejects.toThrow(
		/Invalid/,
	);
	expect(wire).not.toHaveBeenCalled();
});
it('does not accept an empty quote map as success', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ ...fixture, quotes: {} }));
	await expect(api.rates.live({})).rejects.toThrow(/response/);
});

it('accepts mid-rate-only spread quotes when bid and ask are unavailable', async () => {
	const result = { ...fixture, quotes: { USDEUR: { rate: 0.96 } } };
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(result));
	expect(await api.rates.live({ spread: 1 })).toEqual(result);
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
