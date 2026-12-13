import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { clerk } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = {
	data: [
		{
			id: 'org_123',
			name: 'Example',
			slug: 'example',
			members_count: 1,
			created_at: 1700000000000,
			updated_at: 1700000000000,
		},
	],
	total_count: 1,
};
const api = createCorsair({ plugins: [clerk({ key })] }).clerk.api;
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
	expect(new Headers(init?.headers).get('Clerk-API-Version')).toBe(
		'2026-08-20',
	);
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'clerk');
			const plugin = clerk({ key: 'configured' });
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
				accounts: { clerk: 'clerk-account' },
				connectLinks: false,
			}).clerk;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.organizations.list({
					limit: 10,
					offset: 0,
					include_members_count: true,
				}),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.organizations.list({
						limit: 10,
						offset: 0,
						include_members_count: true,
					}),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('Authorization')).toBe(
					'Bearer ' + key,
				);
				expect(url.toString()).not.toContain(encodeURIComponent(key));
				expect(new Headers(init?.headers).get('Clerk-API-Version')).toBe(
					'2026-08-20',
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
		const build = clerk({ key }).keyBuilder!;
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
		const api = createCorsair({ plugins: [clerk({ key: secret })] }).clerk.api;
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
		const error = await api.organizations
			.list({ limit: 10, offset: 0, include_members_count: true })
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
		api.organizations.list({
			limit: 10,
			offset: 0,
			include_members_count: true,
		}),
	).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			api.organizations.list({
				limit: 10,
				offset: 0,
				include_members_count: true,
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
		api.organizations.list({
			limit: 10,
			offset: 0,
			include_members_count: true,
		}),
	).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(
		api.organizations.list({
			limit: 10,
			offset: 0,
			include_members_count: true,
		}),
	).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.organizations.get({ organization_id: '..' }),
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
	const error = await api.organizations
		.list({ limit: 10, offset: 0, include_members_count: true })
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
		api.organizations.list({
			limit: 10,
			offset: 0,
			include_members_count: true,
		}),
	).rejects.toMatchObject({ status: 302 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = clerk({ key }).keyBuilder!;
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

it('omits member contact details and metadata from access audits', async () => {
	const entry = {
		id: 'orgmem_123',
		role: 'org:member',
		permissions: ['org:reports:view'],
		public_user_data: { user_id: 'user_123' },
		created_at: 1700000000000,
		updated_at: 1700000000000,
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: [
				{
					...entry,
					private_metadata: { secret: key },
					public_user_data: {
						...entry.public_user_data,
						identifier: 'example@example.com',
					},
				},
			],
			total_count: 1,
		}),
	);
	expect(await api.memberships.list({ organization_id: 'org_123' })).toEqual({
		data: [entry],
		total_count: 1,
	});
});
it('keeps empty pages and rejects invalid pagination', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [], total_count: 8 }));
	expect(await api.organizations.list({ offset: 8 })).toEqual({
		data: [],
		total_count: 8,
	});
	await expect(api.organizations.list({ limit: 501 })).rejects.toThrow(
		/Invalid/,
	);
	expect(wire).toHaveBeenCalledTimes(1);
});
