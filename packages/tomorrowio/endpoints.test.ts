import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { tomorrowio } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	data: {
		time: '2023-01-25T10:00:00Z',
		values: { cloudBase: null, temperature: 5.13, humidity: 85 },
	},
	location: { lat: 30.2711, lon: -97.7437, name: 'Austin' },
};
const api = createCorsair({ plugins: [tomorrowio({ key })] }).tomorrowio.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('apikey')).toBe(key);
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'tomorrowio');
			const plugin = tomorrowio({ key: 'configured' });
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
				accounts: { tomorrowio: 'tomorrowio-account' },
				connectLinks: false,
			}).tomorrowio;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.weather.get({ location: 'Austin', units: 'metric' }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.weather.get({ location: 'Austin', units: 'metric' }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('apikey')).toBe(key);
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
		const build = tomorrowio({ key }).keyBuilder!;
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
		const api = createCorsair({ plugins: [tomorrowio({ key: secret })] })
			.tomorrowio.api;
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
		const error = await api.weather
			.get({ location: 'Austin', units: 'metric' })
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
				{ key: '', note: '', code: 400002, type: 'Invalid Query Parameters' },
				{ status: 400 },
			),
		);
	await expect(
		api.weather.get({ location: 'Austin', units: 'metric' }),
	).rejects.toThrow('400002 Invalid Query Parameters');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			api.weather.get({ location: 'Austin', units: 'metric' }),
		).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(
		api.weather.get({ location: 'Austin', units: 'metric' }),
	).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(
		api.weather.get({ location: 'Austin', units: 'metric' }),
	).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.timelines.retrieve({ location: 'Austin', fields: [] }),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});

it('does not expose coordinates on a failed timeline or replay it', async () => {
	const location = '42.3478,-71.0466';
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ message: location }, { status: 503 }),
		);
	const error = await api.timelines
		.retrieve({ location, fields: ['temperature'] })
		.catch((e: unknown) => e);
	expect(error).toMatchObject({ status: 503 });
	expect(JSON.stringify(error)).not.toMatch(/42.3478|71.0466/);
	expect(wire).toHaveBeenCalledTimes(1);
});
it('preserves numeric readings and documented nulls', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(fixture));
	const client = createCorsair({ plugins: [tomorrowio({ key: '85' })] });
	expect(
		(await client.tomorrowio.api.weather.get({ location: 'Austin' })).data
			.values,
	).toMatchObject({ humidity: 85, cloudBase: null });
});
