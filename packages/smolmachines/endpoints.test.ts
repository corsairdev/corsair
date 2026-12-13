import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { smolmachines } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	tenantId: 'sample',
	from: '2026-01-01T00:00:00Z',
	to: '2026-01-01T00:00:00Z',
	cpuHours: 0,
	diskGbHours: 0,
	egressGb: 0,
	machineCount: 1,
	memoryGbHours: 0,
	totalUptimeSeconds: 0,
};
const api = createCorsair({ plugins: [smolmachines({ key })] }).smolmachines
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
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'smolmachines');
			const plugin = smolmachines({ key: 'configured' });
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
				accounts: { smolmachines: 'smolmachines-account' },
				connectLinks: false,
			}).smolmachines;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(api.account.usage({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(api.account.usage({})).resolves.toMatchObject(fixture);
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
		const build = smolmachines({ key }).keyBuilder!;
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
		const api = createCorsair({ plugins: [smolmachines({ key: secret })] })
			.smolmachines.api;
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
		const error = await api.account.usage({}).catch((e: unknown) => e);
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
	await expect(api.account.usage({})).rejects.toThrow('invalid_access_key');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.account.usage({})).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.account.usage({})).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(api.account.usage({})).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.machines.get({ id: '..' })).rejects.toThrow(/Invalid/);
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
	const error = await api.account.usage({}).catch((e: unknown) => e);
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
	await expect(api.account.usage({})).rejects.toMatchObject({ status: 302 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = smolmachines({ key }).keyBuilder!;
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

it('preserves repeated label filters and excludes environment variables', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json([
			{
				id: 'm_123',
				state: 'running',
				resources: { cpus: 1 },
				ephemeral: true,
				createdAt: '2026-01-01',
				updatedAt: '2026-01-01',
				env: { SECRET: key },
			},
		]),
	);
	const label = ['env=test', 'team=demo'];
	const result = await api.machines.list({ label });
	expect(result[0]).not.toHaveProperty('env');
	expect(
		new URL(String(wire.mock.calls[0]![0])).searchParams.getAll('label'),
	).toEqual(label);
});
it('does not expose signed checkpoint downloads', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 'cp_1',
			machineId: 'm_123',
			status: 'ready',
			sizeBytes: 0,
			arch: 'arm64',
			createdAt: '2026-01-01',
			downloadUrl: key,
		}),
	);
	expect(await api.checkpoints.get({ id: 'cp_1' })).not.toHaveProperty(
		'downloadUrl',
	);
});

it.each(['fetch', 'body'])(
	'keeps the timeout name while redacting %s failures',
	async (stage) => {
		const timeout = new DOMException(key, 'TimeoutError');
		const wire = jest.spyOn(globalThis, 'fetch');
		if (stage === 'fetch') wire.mockRejectedValueOnce(timeout);
		else
			wire.mockResolvedValueOnce(
				new Response(
					new ReadableStream({
						start(c) {
							c.error(timeout);
						},
					}),
				),
			);
		const error = await api.account.usage({}).catch((err: unknown) => err);
		expect(error).toMatchObject({ name: 'TimeoutError' });
		expect(String(error) + JSON.stringify(error)).not.toContain(key);
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
