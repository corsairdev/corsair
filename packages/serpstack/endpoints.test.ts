import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { serpstack } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = [
	{
		id: 'example',
		google_id: 2840,
		name: 'United States',
		canonical_name: 'United States',
		country_code: 'US',
		target_type: 'Country',
	},
];
const api = createCorsair({ plugins: [serpstack({ key })] }).serpstack.api;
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
			if (db) await createIntegrationAndAccount(db.db, 'serpstack');
			const plugin = serpstack({ key: 'configured' });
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
				accounts: { serpstack: 'serpstack-account' },
				connectLinks: false,
			}).serpstack;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.locations.search({ query: 'United States', limit: 5 }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.locations.search({ query: 'United States', limit: 5 }),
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
		const build = serpstack({ key }).keyBuilder!;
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
		const api = createCorsair({ plugins: [serpstack({ key: secret })] })
			.serpstack.api;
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
		const error = await api.locations
			.search({ query: 'United States', limit: 5 })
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
				{ key: '', note: '', error: { code: 'invalid_access_key' } },
				{ status: 400 },
			),
		);
	await expect(
		api.locations.search({ query: 'United States', limit: 5 }),
	).rejects.toThrow('invalid_access_key');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			api.locations.search({ query: 'United States', limit: 5 }),
		).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(
		api.locations.search({ query: 'United States', limit: 5 }),
	).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(
		api.locations.search({ query: 'United States', limit: 5 }),
	).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.search.web({ query: 'example', period: 'custom' }),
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
	const error = await api.locations
		.search({ query: 'United States', limit: 5 })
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
		api.locations.search({ query: 'United States', limit: 5 }),
	).rejects.toMatchObject({ status: 302 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = serpstack({ key }).keyBuilder!;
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

it('does not forward credential-bearing pagination URLs', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			request: { success: true, search_url: key },
			organic_results: [],
			pagination: {
				current_page: 1,
				next_page_link: key,
				pages: [{ page: 2, link: key }],
			},
		}),
	);
	const page = await api.search.web({
		query: 'expected',
		period: 'custom',
		period_start: '2025-01-01',
		period_end: '2025-01-02',
	});
	expect(page.organic_results).toEqual([]);
	expect(JSON.stringify(page)).not.toContain(key);
	expect(new URL(String(wire.mock.calls[0]![0])).searchParams.get('type')).toBe(
		'web',
	);
});
it('rejects unsuccessful searches and invalid page numbers', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ request: { success: false } }));
	await expect(api.search.web({ query: 'example' })).rejects.toThrow(
		/response/,
	);
	await expect(api.search.news({ query: 'test', page: 0 })).rejects.toThrow(
		/Invalid/,
	);
	expect(wire).toHaveBeenCalledTimes(1);
});

it('retains result destinations without returning search and paging links', async () => {
	const link = 'https://example.org/watch';
	const answer = { link: 'https://example.org/answer', link_title: 'Details' };
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			request: { success: true, search_url: key },
			inline_videos: [{ link }],
			answer_box: { featured_snippets: [answer] },
			pagination: { pages: [{ page: 2, link: key }] },
		}),
	);
	const response = await api.search.web({ query: 'example' });
	expect(response.inline_videos).toEqual([{ link }]);
	expect(response.answer_box?.featured_snippets).toEqual([answer]);
	expect(JSON.stringify(response)).not.toContain(key);
});
