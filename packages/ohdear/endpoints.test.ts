import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { ohdear } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	data: [
		{
			id: 1,
			type: 'http',
			label: 'Demo',
			summarized_check_result: 'succeeded',
			checks: [
				{
					id: 10,
					type: 'uptime',
					enabled: true,
					latest_run_result: 'succeeded',
				},
			],
		},
	],
	meta: { current_page: 1, last_page: 1, per_page: 20, total: 1 },
};
const api = createCorsair({ plugins: [ohdear({ key })] }).ohdear.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'ohdear');
			const plugin = ohdear({ key: 'configured' });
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
				accounts: { ohdear: 'ohdear-account' },
				connectLinks: false,
			}).ohdear;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.monitors.list({ page: 1, pageSize: 20 }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.monitors.list({ page: 1, pageSize: 20 }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('Authorization')).toBe(
					'Bearer ' + key,
				);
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
		const build = ohdear({ key }).keyBuilder!;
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
		const api = createCorsair({ plugins: [ohdear({ key: secret })] }).ohdear
			.api;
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
		const error = await api.monitors
			.list({ page: 1, pageSize: 20 })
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
	await expect(api.monitors.list({ page: 1, pageSize: 20 })).rejects.toThrow(
		'Invalid request',
	);
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.monitors.list({ page: 1, pageSize: 20 })).rejects.toThrow(
			/response/,
		);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.monitors.list({ page: 1, pageSize: 20 })).rejects.toThrow(
		'connection failed',
	);
	const start = performance.now();
	await expect(api.monitors.list({ page: 1, pageSize: 20 })).rejects.toThrow(
		'Invalid request',
	);
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.monitors.get({ monitorId: 0 })).rejects.toThrow(/Invalid/);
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
	const error = await api.monitors
		.list({ page: 1, pageSize: 20 })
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
		api.monitors.list({ page: 1, pageSize: 20 }),
	).rejects.toMatchObject({ status: 302 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = ohdear({ key }).keyBuilder!;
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

it('keeps page secrets, monitor headers and check settings out of results', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ id: 2, title: 'Demo', secret: key, full_url: key }),
		)
		.mockResolvedValueOnce(
			Response.json({
				id: 1,
				type: 'http',
				url: key,
				crawler_headers: [{ value: key }],
				checks: [
					{ id: 2, type: 'uptime', enabled: true, settings: { password: key } },
				],
			}),
		);
	expect(await api.statusPages.get({ statusPageId: 2 })).toEqual({
		id: 2,
		title: 'Demo',
	});
	expect(await api.monitors.get({ monitorId: 1 })).toEqual({
		id: 1,
		type: 'http',
		checks: [{ id: 2, type: 'uptime', enabled: true }],
	});
	expect(wire).toHaveBeenCalledTimes(2);
});
it('rejects impossible dates and reversed intervals before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	for (const startedAt of ['20260230000000', '20260501000000']) {
		await expect(
			api.availability.downtime({
				monitorId: 1,
				startedAt,
				endedAt: '20260301120000',
			}),
		).rejects.toThrow(/Invalid/);
	}
	expect(wire).not.toHaveBeenCalled();
});
it('encodes team and tag filters and preserves empty monitor lists', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [] }));
	expect(
		await api.monitors.list({ teams: '1,2', tag: 'prod & billing' }),
	).toEqual({ data: [] });
	expect(
		Object.fromEntries(new URL(String(wire.mock.calls[0]![0])).searchParams),
	).toEqual({ 'filter[team_id]': '1,2', 'filter[tag]': 'prod & billing' });
});
