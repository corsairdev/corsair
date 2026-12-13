import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { fred, fredEndpointInputSchemas } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	seriess: [{ id: 'GNPCA', title: 'Real Gross National Product' }],
};
const api = createCorsair({ plugins: [fred({ key })] }).fred.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(url.searchParams.getAll('api_key')).toEqual([key]);
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'fred');
			const plugin = fred({ key: 'configured' });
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
				accounts: { fred: 'fred-account' },
				connectLinks: false,
			}).fred;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.series.get({ series_id: 'GNPCA' }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.series.get({ series_id: 'GNPCA' }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(url.searchParams.getAll('api_key')).toEqual([key]);
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each([undefined, { get_api_key: async () => '' }])(
	'fails closed on older SDKs and other tenants',
	async (keys) => {
		const build = fred({ key }).keyBuilder!;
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
		const api = createCorsair({ plugins: [fred({ key: secret })] }).fred.api;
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
		const error = await api.series
			.get({ series_id: 'GNPCA' })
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
	await expect(api.series.get({ series_id: 'GNPCA' })).rejects.toThrow(
		'Invalid request',
	);
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.series.get({ series_id: 'GNPCA' })).rejects.toThrow(
			/response/,
		);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.series.get({ series_id: 'GNPCA' })).rejects.toThrow(
		'connection failed',
	);

	await expect(api.series.get({ series_id: 'GNPCA' })).rejects.toThrow(
		'Invalid request',
	);
	expect(wire).toHaveBeenCalledTimes(2);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.series.observations({ series_id: 'GNPCA', limit: 100001 }),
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
	const error = await api.series
		.get({ series_id: 'GNPCA' })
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
	await expect(api.series.get({ series_id: 'GNPCA' })).rejects.toMatchObject({
		status: 302,
	});
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = fred({ key }).keyBuilder!;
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
it('retains missing observations and paging metadata', async () => {
	const page = {
		offset: 10,
		count: 20,
		limit: 10,
		observations: [{ date: '2021-01-01', value: '.' }],
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(page));
	expect(
		await api.series.observations({
			series_id: 'GNPCA',
			offset: 10,
			limit: 10,
		}),
	).toEqual(page);
});
it('rejects inverted observation and vintage windows locally', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.series.observations({
			series_id: 'GNPCA',
			observation_start: '2020-01-01',
			observation_end: '2019-01-01',
		}),
	).rejects.toThrow(/Invalid/);
	await expect(
		api.series.get({
			series_id: 'GNPCA',
			realtime_start: '2020-01-01',
			realtime_end: '2019-01-01',
		}),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('keeps the provider spelling for a search page and handles no matches', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ count: 0, seriess: [] }));
	const page = await api.series.search({ search_text: 'sample', limit: 1 });
	expect(page.seriess).toEqual([]);
	expect(page.count).toBe(0);
});

it('requires category IDs only on the routes without a root default', () => {
	for (const op of [
		'categories.related',
		'categories.series',
		'categories.tags',
		'categories.relatedTags',
	] as const) {
		const schema = fredEndpointInputSchemas[op];
		const query =
			op === 'categories.relatedTags' ? { tag_names: 'annual' } : {};
		expect(schema.safeParse(query).success).toBe(false);
		expect(schema.safeParse({ ...query, category_id: 0 }).success).toBe(true);
	}
	for (const op of ['categories.get', 'categories.children'] as const)
		expect(fredEndpointInputSchemas[op].safeParse({}).success).toBe(true);
});
it('requires included tags alongside exclusions', () => {
	for (const [name, params] of [
		['series.search', { search_text: 'GDP' }],
		['categories.series', { category_id: 125 }],
		['releases.series', { release_id: 53 }],
	] as const) {
		const query = { ...params, exclude_tag_names: 'discontinued' };
		expect(fredEndpointInputSchemas[name].safeParse(query).success).toBe(false);
		expect(
			fredEndpointInputSchemas[name].safeParse({
				...query,
				tag_names: 'annual',
			}).success,
		).toBe(true);
	}
});
it('checks both window boundaries and returns the applied geography filters', async () => {
	const start_time = '202612081420',
		end_time = '202612081430';
	for (const query of [
		{ start_time },
		{ end_time },
		{ start_time: 'short', end_time },
	])
		expect(
			fredEndpointInputSchemas['series.updates'].safeParse(query).success,
		).toBe(false);
	const response = {
		filter_variable: 'geography',
		filter_value: 'all',
		seriess: [],
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	expect(await api.series.updates({ start_time, end_time })).toEqual(response);
});
it('cancels error bodies without waiting for bytes or cancellation', async () => {
	const cancel = jest.fn(() => new Promise<void>(() => {}));
	const body = new ReadableStream({ cancel });
	const read = jest.spyOn(body, 'getReader');
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(body, { status: 429, headers: { 'Retry-After': '61' } }),
		);
	const pending = expect(
		api.series.get({ series_id: 'GNPCA' }),
	).rejects.toMatchObject({ status: 429, retryAfter: 61000 });
	// If the implementation starts reading the stream, fail promptly.
	await new Promise<void>((resolve) => setImmediate(resolve));
	expect(read).not.toHaveBeenCalled();
	expect(cancel).toHaveBeenCalledTimes(1);
	await pending;
});
