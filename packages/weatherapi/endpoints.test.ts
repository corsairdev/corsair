import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { weatherapi } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	location: {
		name: 'London',
		lat: 51.52,
		lon: -0.11,
		country: 'United Kingdom',
	},
	current: { temp_c: 12.3, humidity: 76 },
};
const api = createCorsair({ plugins: [weatherapi({ key })] }).weatherapi.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(url.searchParams.getAll('key')).toEqual([key]);
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'weatherapi');
			const plugin = weatherapi({ key: 'configured' });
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
				accounts: { weatherapi: 'weatherapi-account' },
				connectLinks: false,
			}).weatherapi;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.current.get({ q: 'London', aqi: 'no' }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.current.get({ q: 'London', aqi: 'no' }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(url.searchParams.getAll('key')).toEqual([key]);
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
		const build = weatherapi({ key }).keyBuilder!;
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
		const api = createCorsair({ plugins: [weatherapi({ key: secret })] })
			.weatherapi.api;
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
		const error = await api.current
			.get({ q: 'London', aqi: 'no' })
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
				error: {
					code: 1006,
					message: "No location found matching parameter 'q'",
				},
			},
			{ status: 400 },
		),
	);
	await expect(api.current.get({ q: 'London', aqi: 'no' })).rejects.toThrow(
		'1006 No location found',
	);
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.current.get({ q: 'London', aqi: 'no' })).rejects.toThrow(
			/response/,
		);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.current.get({ q: 'London', aqi: 'no' })).rejects.toThrow(
		'connection failed',
	);
	const start = performance.now();
	await expect(api.current.get({ q: 'London', aqi: 'no' })).rejects.toThrow(
		'Invalid request',
	);
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.forecast.get({ q: 'London', days: 15 })).rejects.toThrow(
		/Invalid/,
	);
	expect(wire).not.toHaveBeenCalled();
});

it('protects the actual coordinate query and rejects redirects', async () => {
	const q = '40.71281,-74.00602';
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(q, {
			status: 302,
			headers: { Location: 'https://invalid.test/' + key },
		}),
	);
	const error = await api.current.get({ q }).catch((e: unknown) => e);
	expect(error).toMatchObject({ status: 302 });
	expect(JSON.stringify(error)).not.toMatch(
		/40.71281|74.00602|stored|invalid.test/,
	);
	expect(wire).toHaveBeenCalledTimes(1);
});
it('preserves numeric measurements even when they match the key', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(fixture));
	const client = createCorsair({ plugins: [weatherapi({ key: '76' })] });
	expect(
		(await client.weatherapi.api.current.get({ q: 'London' })).current.humidity,
	).toBe(76);
});

it.each(['zh_cmn', 'zh_hsn', 'zh_wuu', 'zh_yue', 'zh_tw', 'en'])(
	'passes the language code %s to current conditions',
	async (lang) => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(fixture));
		await api.current.get({ q: 'London', lang });
		expect(
			new URL(String(wire.mock.calls[0]?.[0])).searchParams.get('lang'),
		).toBe(lang);
	},
);
