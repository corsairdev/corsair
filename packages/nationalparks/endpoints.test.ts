import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { nationalparks } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	total: '1',
	start: '0',
	limit: '5',
	data: [
		{
			parkCode: 'acad',
			id: 'example-site',
			fullName: 'Acadia National Park',
			states: 'ME',
			activities: [{ id: 'sample', name: 'Hiking' }],
		},
	],
};
const api = createCorsair({ plugins: [nationalparks({ key })] }).nationalparks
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
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'nationalparks');
			const plugin = nationalparks({ key: 'configured' });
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
				accounts: { nationalparks: 'nationalparks-account' },
				connectLinks: false,
			}).nationalparks;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.parks.list({ stateCode: 'ME', q: 'Acadia', start: 0, limit: 5 }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.parks.list({ stateCode: 'ME', q: 'Acadia', start: 0, limit: 5 }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('X-Api-Key')).toBe('' + key);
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
		const build = nationalparks({ key }).keyBuilder!;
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
		const api = createCorsair({ plugins: [nationalparks({ key: secret })] })
			.nationalparks.api;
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
		const error = await api.parks
			.list({ stateCode: 'ME', q: 'Acadia', start: 0, limit: 5 })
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
		api.parks.list({ stateCode: 'ME', q: 'Acadia', start: 0, limit: 5 }),
	).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			api.parks.list({ stateCode: 'ME', q: 'Acadia', start: 0, limit: 5 }),
		).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(
		api.parks.list({ stateCode: 'ME', q: 'Acadia', start: 0, limit: 5 }),
	).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(
		api.parks.list({ stateCode: 'ME', q: 'Acadia', start: 0, limit: 5 }),
	).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.parks.list({ start: -1 })).rejects.toThrow(/Invalid/);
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
	const error = await api.parks
		.list({ stateCode: 'ME', q: 'Acadia', start: 0, limit: 5 })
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
		api.parks.list({ stateCode: 'ME', q: 'Acadia', start: 0, limit: 5 }),
	).rejects.toMatchObject({ status: 302 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = nationalparks({ key }).keyBuilder!;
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

it('preserves the page offset and comma-separated park filter when there are no alerts', async () => {
	const body = { total: '0', start: '50', limit: '50', data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body));
	expect(
		await api.parks.alerts({ parkCode: 'acad,yell', start: 50, limit: 50 }),
	).toEqual(body);
	const query = new URL(String(wire.mock.calls[0]![0])).searchParams;
	expect(query.get('parkCode')).toBe('acad,yell');
	expect(query.get('start')).toBe('50');
});
it('keeps seasonal exceptions separate from regular opening hours', async () => {
	const hours = {
		standardHours: { monday: 'Open' },
		exceptions: [
			{
				startDate: '2026-01-01',
				endDate: '2026-01-31',
				exceptionHours: { monday: 'Closed' },
			},
		],
	};
	const page = {
		total: 1,
		start: 0,
		limit: 10,
		data: [
			{
				id: 'site',
				parkCode: 'acad',
				fullName: 'Acadia National Park',
				operatingHours: [hours],
			},
		],
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(page));
	expect(await api.parks.list({ parkCode: 'acad', limit: 10 })).toEqual(page);
});
it('rejects incomplete alert records', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ total: '1', start: '0', limit: '1', data: [{}] }),
		);
	await expect(api.parks.alerts({ parkCode: 'acad' })).rejects.toThrow(
		/response/,
	);
});
