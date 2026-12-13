import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { quickbase } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = { id: 'bexample', name: 'Inventory' };
const api = createCorsair({
	plugins: [quickbase({ key, subdomain: 'example' })],
}).quickbase.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key, 'example', 'bexample')).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'QB-USER-TOKEN ' + key,
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('QB-Realm-Hostname')).toBe(
		'example.quickbase.com',
	);
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'quickbase');
			const plugin = quickbase({ key: 'configured', subdomain: 'fallback' });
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
				accounts: { quickbase: 'quickbase-account' },
				connectLinks: false,
			}).quickbase;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(api.apps.get({ appId: 'bexample' })).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.apps.get({ appId: 'bexample' }),
				).rejects.toBeInstanceOf(AuthMissingError);
				await account.keys.set_subdomain('example');
				await expect(
					api.apps.get({ appId: 'bexample' }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('Authorization')).toBe(
					'QB-USER-TOKEN ' + key,
				);
				expect(url.toString()).not.toContain(encodeURIComponent(key));
				expect(new Headers(init?.headers).get('QB-Realm-Hostname')).toBe(
					'example.quickbase.com',
				);
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each([undefined, { get_api_key: async () => '' }])(
	'fails closed on older SDKs and other tenants',
	async (keys) => {
		const build = quickbase({ key, subdomain: 'example' }).keyBuilder!;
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
		).resolves.toBe(JSON.stringify({ key, subdomain: 'example' }));
	},
);
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or request details (%#)',
	async (secret) => {
		const api = createCorsair({
			plugins: [quickbase({ key: secret, subdomain: 'example' })],
		}).quickbase.api;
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
		const error = await api.apps
			.get({ appId: 'bexample' })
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
	await expect(api.apps.get({ appId: 'bexample' })).rejects.toThrow(
		'Invalid request',
	);
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.apps.get({ appId: 'bexample' })).rejects.toThrow(
			/response/,
		);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.apps.get({ appId: 'bexample' })).rejects.toThrow(
		'connection failed',
	);
	const start = performance.now();
	await expect(api.apps.get({ appId: 'bexample' })).rejects.toThrow(
		'Invalid request',
	);
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.apps.get({ appId: '../other' })).rejects.toThrow(/Invalid/);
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
	const error = await api.apps
		.get({ appId: 'bexample' })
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
	await expect(api.apps.get({ appId: 'bexample' })).rejects.toMatchObject({
		status: 302,
	});
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = quickbase({ key, subdomain: 'example' }).keyBuilder!;
	type Context = Parameters<typeof build>[0];
	await expect(
		build(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: {
					get_api_key: async () => 'stored',
					get_subdomain: async () => 'stored-domain',
				},
			} as unknown as Context,
			'endpoint',
		),
	).resolves.toBe(
		JSON.stringify({ key: 'stored', subdomain: 'stored-domain' }),
	);
	expect(wire).not.toHaveBeenCalled();
});

it('rejects partial credentials and unsafe subdomains even with a configured default', async () => {
	const build = quickbase({ key, subdomain: 'default' }).keyBuilder!;
	type Context = Parameters<typeof build>[0];
	for (const [token, domain] of [
		['stored', ''],
		['', 'stored'],
		['stored', 'foo.invalid'],
		['stored', 'user@host'],
		['stored', '../'],
	]) {
		const keys = {
			get_api_key: async () => token,
			get_subdomain: async () => domain,
		};
		await expect(
			build(
				{
					keys,
					tenantId: 'default',
					hasExplicitAccount: false,
				} as unknown as Context,
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	}
});

it('keeps formula and choice settings for field definitions', async () => {
	const field = {
		id: 6,
		properties: {
			formula: '[Quantity]*2',
			choices: ['A', 'B'],
			allowNewChoices: false,
			decimalPlaces: 2,
		},
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(field))
		.mockResolvedValueOnce(Response.json([field]));
	expect(await api.fields.get({ tableId: 'borders', fieldId: 6 })).toEqual(
		field,
	);
	expect(await api.fields.list({ tableId: 'borders' })).toEqual([field]);
});
it('returns filters, formula fields and report-specific settings', async () => {
	const report = {
		id: 1,
		query: {
			tableId: 'borders',
			filter: '{6.GT.0}',
			formulaFields: [
				{
					id: 9,
					label: 'Value',
					fieldType: 'numeric',
					formula: '[Price]*[Quantity]',
					decimalPrecision: 2,
				},
			],
		},
		properties: { columns: [6, 9] },
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(report))
		.mockResolvedValueOnce(Response.json([report]));
	expect(await api.reports.get({ tableId: 'borders', reportId: 1 })).toEqual(
		report,
	);
	expect(await api.reports.list({ tableId: 'borders' })).toEqual([report]);
});
