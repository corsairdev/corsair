import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { noaa } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	results: [
		{
			id: 'GSOY',
			name: 'Global Summary of the Year',
			datacoverage: 1,
			mindate: '1763-01-01',
			maxdate: '2015-01-01',
		},
	],
	metadata: { resultset: { limit: 25, offset: 1, count: 1 } },
};
const api = createCorsair({ plugins: [noaa({ key })] }).noaa.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('token')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'noaa');
			const plugin = noaa({ key: 'configured' });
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
				accounts: { noaa: 'noaa-account' },
				connectLinks: false,
			}).noaa;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.datasets.list({ datatypeid: 'TOBS', limit: 25, offset: 1 }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.datasets.list({ datatypeid: 'TOBS', limit: 25, offset: 1 }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('token')).toBe('' + key);
				expect(url.toString()).not.toContain(encodeURIComponent(key));
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each([undefined, { get_api_key: async () => '' }])(
	'fails closed on older SDKs and other tenants',
	async (keys) => {
		const build = noaa({ key }).keyBuilder!;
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
		const api = createCorsair({ plugins: [noaa({ key: secret })] }).noaa.api;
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
		const error = await api.datasets
			.list({ datatypeid: 'TOBS', limit: 25, offset: 1 })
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
				{ key: '', note: '', error: 'invalid request' },
				{ status: 400 },
			),
		);
	await expect(
		api.datasets.list({ datatypeid: 'TOBS', limit: 25, offset: 1 }),
	).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			api.datasets.list({ datatypeid: 'TOBS', limit: 25, offset: 1 }),
		).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(
		api.datasets.list({ datatypeid: 'TOBS', limit: 25, offset: 1 }),
	).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(
		api.datasets.list({ datatypeid: 'TOBS', limit: 25, offset: 1 }),
	).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.datasets.list({ limit: 1001 })).rejects.toThrow(/Invalid/);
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
	const error = await api.datasets
		.list({ datatypeid: 'TOBS', limit: 25, offset: 1 })
		.catch((e: unknown) => e);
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
	await expect(
		api.datasets.list({ datatypeid: 'TOBS', limit: 25, offset: 1 }),
	).rejects.toMatchObject({ status: 302 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = noaa({ key }).keyBuilder!;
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

it('sends repeated identifiers and preserves zero observations without metadata', async () => {
	const body = {
		results: [
			{
				station: 'GHCND:USC00010008',
				datatype: 'PRCP',
				date: '2010-05-01T00:00:00',
				value: 0,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	const datatypeid = ['PRCP', 'TMAX'];
	expect(
		await api.observations.list({
			datasetid: 'GHCND',
			datatypeid,
			startdate: '2010-05-01',
			enddate: '2010-05-01',
			includemetadata: false,
		}),
	).toEqual(body);
	const params = new URL(String(wire.mock.calls[0]![0])).searchParams;
	expect(params.getAll('datatypeid')).toEqual(datatypeid);
	expect(params.get('includemetadata')).toBe('false');
});
it('serializes a geographic extent as one comma-separated filter', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ results: [] }));
	expect(await api.stations.list({ extent: [47, -123, 48, -122] })).toEqual({
		results: [],
	});
	expect(
		new URL(String(wire.mock.calls[0]![0])).searchParams.getAll('extent'),
	).toEqual(['47,-123,48,-122']);
});
it('rejects invalid date ranges and path segments before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.observations.list({
			datasetid: 'GHCND',
			startdate: '2010-05-02',
			enddate: '2010-05-01',
		}),
	).rejects.toThrow(/Invalid/);
	await expect(api.stations.get({ id: '..' })).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
