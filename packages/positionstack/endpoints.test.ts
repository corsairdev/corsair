import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createKeyBuilder } from './auth';
import { positionstack } from './index';
import { smoke } from './smoke';

// Promise rejection values can be arbitrary. Assert the public error shape
// in each test before relying on its fields.
function rejection(reason: unknown) {
	return reason;
}
const key = 'stored+/?&';
const fixture = {
	data: {
		results: [
			{
				latitude: 51.5,
				longitude: -0.12,
				name: 'London',
				region: null,
				timezone_module: { name: 'Europe/London', offset_sec: 0 },
			},
		],
	},
};
const api = createCorsair({ plugins: [positionstack({ key })] }).positionstack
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
			if (db) await createIntegrationAndAccount(db.db, 'positionstack');
			const plugin = positionstack({ key: 'configured' });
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
				accounts: { positionstack: 'positionstack-account' },
				connectLinks: false,
			}).positionstack;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.geocoding.forward({
					query: 'London',
					country: 'GB',
					limit: 1,
					timezone_module: 1,
				}),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.geocoding.forward({
						query: 'London',
						country: 'GB',
						limit: 1,
						timezone_module: 1,
					}),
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
		const build = createKeyBuilder(key);
		const scope = { tenantId: 'default', keys };
		for (const ctx of [
			scope,
			{ ...scope, hasExplicitAccount: true },
			{ ...scope, hasExplicitAccount: false, tenantId: 'other' },
		]) {
			await expect(build(ctx, 'endpoint')).rejects.toBeInstanceOf(
				AuthMissingError,
			);
		}
		await expect(
			build({ ...scope, hasExplicitAccount: false }, 'endpoint'),
		).resolves.toBe(key);
	},
);
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({ plugins: [positionstack({ key: secret })] })
			.positionstack.api;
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
		const error = await api.geocoding
			.forward({ query: 'London', country: 'GB', limit: 1, timezone_module: 1 })
			.catch(rejection);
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
		api.geocoding.forward({
			query: 'London',
			country: 'GB',
			limit: 1,
			timezone_module: 1,
		}),
	).rejects.toThrow('invalid_access_key');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			api.geocoding.forward({
				query: 'London',
				country: 'GB',
				limit: 1,
				timezone_module: 1,
			}),
		).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(
		api.geocoding.forward({
			query: 'London',
			country: 'GB',
			limit: 1,
			timezone_module: 1,
		}),
	).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(
		api.geocoding.forward({
			query: 'London',
			country: 'GB',
			limit: 1,
			timezone_module: 1,
		}),
	).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.geocoding.reverse({ query: '91,-190' })).rejects.toThrow(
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
	const error = await api.geocoding
		.forward({ query: 'London', country: 'GB', limit: 1, timezone_module: 1 })
		.catch(rejection);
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
		api.geocoding.forward({
			query: 'London',
			country: 'GB',
			limit: 1,
			timezone_module: 1,
		}),
	).rejects.toMatchObject({ status: 302 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = createKeyBuilder(key);
	await expect(
		build(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: { get_api_key: async () => 'stored' },
			},
			'endpoint',
		),
	).resolves.toBe('stored');
	expect(wire).not.toHaveBeenCalled();
});

it('accepts an empty flat result and strips echoed request data', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ request: { access_key: key }, data: [] }),
		);
	expect(await api.geocoding.reverse({ query: '192.0.2.1' })).toEqual({
		data: [],
	});
});
it('marks both quota-consuming batches destructive and never replays a failed POST', async () => {
	for (const id of [
		'geocoding.forwardBatch',
		'geocoding.reverseBatch',
	] as const)
		expect(positionstack().endpointMeta?.[id]?.riskLevel).toBe('destructive');
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(
		api.geocoding.forwardBatch({ batch: [{ query: 'London' }] }),
	).rejects.toMatchObject({ status: 503 });
	expect(wire).toHaveBeenCalledTimes(1);
	expect(new Headers(wire.mock.calls[0]![1]?.headers).get('content-type')).toBe(
		'application/json',
	);
});
it('refuses empty batches, invalid coordinates and excessive result limits', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.geocoding.forwardBatch({ batch: [] })).rejects.toThrow(
		/Invalid/,
	);
	await expect(
		api.geocoding.reverseBatch({ batch: [{ query: '1,181' }] }),
	).rejects.toThrow(/Invalid/);
	await expect(
		api.geocoding.forward({ query: 'London', limit: 81 }),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
