import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { openexchangerates } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	base: 'USD',
	timestamp: 1449885661,
	rates: { EUR: 0.91, GBP: 0.66 },
};
const api = createCorsair({ plugins: [openexchangerates({ key })] })
	.openexchangerates.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(url.searchParams.getAll('app_id')).toEqual([key]);
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'openexchangerates');
			const plugin = openexchangerates({ key: 'configured' });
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
				accounts: { openexchangerates: 'openexchangerates-account' },
				connectLinks: false,
			}).openexchangerates;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.rates.getLatest({ symbols: 'EUR,GBP' }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.rates.getLatest({ symbols: 'EUR,GBP' }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(url.searchParams.getAll('app_id')).toEqual([key]);
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each([undefined, { get_api_key: async () => '' }])(
	'fails closed on older SDKs and other tenants',
	async (keys) => {
		// These fixtures deliberately omit SDK state to test missing storage and legacy account selection.
		const build = openexchangerates({ key }).keyBuilder!;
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
		const api = createCorsair({ plugins: [openexchangerates({ key: secret })] })
			.openexchangerates.api;
		const echo =
			secret + ' ' + encodeURIComponent(secret) + ' 40.71281,-74.00602';
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: echo, message: echo },
					{ status: 429, headers: { 'Retry-After': '17' } },
				),
			);
		const error = await api.rates
			.getLatest({ symbols: 'EUR,GBP' })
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
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				key: '',
				note: '',
				error: true,
				status: 401,
				message: 'invalid_app_id',
			},
			{ status: 400 },
		),
	);
	await expect(api.rates.getLatest({ symbols: 'EUR,GBP' })).rejects.toThrow(
		'invalid_app_id',
	);
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.rates.getLatest({ symbols: 'EUR,GBP' })).rejects.toThrow(
			/response/,
		);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.rates.getLatest({ symbols: 'EUR,GBP' })).rejects.toThrow(
		'connection failed',
	);
	const start = performance.now();
	await expect(api.rates.getLatest({ symbols: 'EUR,GBP' })).rejects.toThrow(
		'Invalid request',
	);
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.rates.getSeries({ start: '2025-01-01', end: '2025-02-01' }),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});

it('strips the echoed App ID without touching identical usage counts', async () => {
	const client = createCorsair({
		plugins: [openexchangerates({ key: '123' })],
	});
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			status: 200,
			data: {
				app_id: '123',
				status: 'active',
				plan: { name: 'Unlimited' },
				usage: {
					requests: 123,
					requests_quota: null,
					requests_remaining: null,
				},
			},
		}),
	);
	const result = await client.openexchangerates.api.account.getUsage({});
	expect(result.data).not.toHaveProperty('app_id');
	expect(result.data.usage.requests).toBe(123);
});
it('treats metered time-series queries as reads', () => {
	expect(openexchangerates().endpointMeta?.['rates.getSeries']?.riskLevel).toBe(
		'read',
	);
});
it('keeps monetary amounts out of HTTP errors', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ error: true, message: 'invalid_amount', description: '19999.95' },
				{ status: 400 },
			),
		);
	const error = await api.rates
		.convert({ value: 19999.95, from: 'GBP', to: 'EUR' })
		.catch((e: unknown) => e);
	expect(error).toMatchObject({ status: 400 });
	expect(JSON.stringify(error)).not.toContain('19999.95');
});

it('accepts alternative symbols for names, rates and explicit filters', async () => {
	const names = {
		EUR: 'Euro',
		X: 'Single-letter fixture',
		XY: 'Two-letter fixture',
		DOGE: 'Dogecoin',
		VEF_DIPRO: 'Venezuelan bolivar',
	};
	const rates = { EUR: 0.91, X: 1, XY: 2, DOGE: 3.5, VEF_DIPRO: 10 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(names))
		.mockResolvedValueOnce(Response.json({ ...fixture, rates }))
		.mockResolvedValueOnce(Response.json({ ...fixture, rates }));
	await expect(
		api.currencies.list({ show_alternative: true }),
	).resolves.toEqual(names);
	const symbols = 'EUR,X,XY,DOGE,VEF_DIPRO';
	await expect(
		api.rates.getLatest({ show_alternative: true, symbols }),
	).resolves.toMatchObject({ rates });
	expect(
		new URL(String(wire.mock.calls[1]?.[0])).searchParams.get('symbols'),
	).toBe(symbols);
	await expect(
		api.rates.getHistorical({
			date: '2015-12-11',
			show_alternative: true,
			symbols,
		}),
	).resolves.toMatchObject({ rates });
	expect(
		new URL(String(wire.mock.calls[2]?.[0])).searchParams.get('symbols'),
	).toBe(symbols);
});
it.each(['EUR,,USD', 'EUR,', 'eur', 'EUR,../USD', 'USD_'])(
	'rejects malformed filter %s locally',
	async (symbols) => {
		const wire = jest.spyOn(globalThis, 'fetch');
		await expect(api.rates.getLatest({ symbols })).rejects.toThrow(/Invalid/);
		expect(wire).not.toHaveBeenCalled();
	},
);

it('keeps the base currency restricted to three letters', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.rates.getLatest({ base: 'XY', show_alternative: true }),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
